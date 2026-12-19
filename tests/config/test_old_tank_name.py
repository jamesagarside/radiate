"""`tank.other_consumer`, which named the other appliance on the tank before
`tank.appliances` did: a house that has it keeps its settings."""

from pathlib import Path

import pytest
import yaml

from radiate.config.saved import write_settings
from radiate.config.settings import flatten
from radiate.config.site import ConfigError, apply_saved_settings, parse_site

EXAMPLE = Path(__file__).resolve().parents[2] / "examples" / "reference-house.yaml"
ENV = {"RADIATE_MQTT_PASSWORD": "x", "RADIATE_SHELLY_PASSWORD": "x"}


def house(tank: dict | None = None) -> dict:
    data = yaml.safe_load(EXAMPLE.read_text())
    data.pop("tank", None)
    return data if tank is None else {**data, "tank": tank}


def named(site) -> list[tuple[str, str]]:
    return [(a.id, a.name) for a in site.house.tank.appliances]


def test_a_house_file_that_has_it():
    site = parse_site(house({"other_consumer": " Range cooker ", "capacity_l": 2000}), ENV)
    assert named(site) == [("range_cooker", "Range cooker")]
    assert site.house.tank.capacity_l == 2000


def test_saved_settings_that_have_it_are_all_kept(tmp_path):
    from dataclasses import replace

    data = house()
    saved = {"tank": {"other_consumer": "Range cooker"}, "boiler": {"min_burn_min": 11}}
    write_settings(tmp_path, saved)
    site = apply_saved_settings(data, replace(parse_site(data, ENV), data_dir=str(tmp_path)), ENV)
    assert site.settings_problems == ()
    assert site.house.boiler.min_burn_s == 11 * 60
    assert named(site) == [("range_cooker", "Range cooker")]


@pytest.mark.parametrize("name", ["", "  ", None])
def test_an_empty_one_names_nothing(name):
    assert named(parse_site(house({"other_consumer": name}), ENV)) == []
    flat, problems = flatten({"tank": {"other_consumer": name}})
    assert not flat.get("tank.appliances") and problems == []


def test_a_name_with_no_letters_an_id_can_use():
    assert named(parse_site(house({"other_consumer": "Печь"}), ENV)) == [("appliance", "Печь")]


def test_the_appliances_win_when_both_are_there():
    both = {"other_consumer": "Range cooker", "appliances": [{"name": "Workshop stove"}]}
    assert named(parse_site(house(both), ENV)) == [("workshop_stove", "Workshop stove")]
    flat, problems = flatten({"tank": both})
    assert flat["tank.appliances"] == [{"name": "Workshop stove"}] and problems == []


def test_the_appliance_list_can_still_be_wrong():
    with pytest.raises(ConfigError):
        parse_site(house({"other_consumer": 7}), ENV)
