"""Names and ids of the oil appliances in `tank.appliances` (radiate.config.site)."""

from __future__ import annotations

import pytest
from test_old_tank_name import ENV, house

from radiate.config.site import ConfigError, parse_site


def appliances(*items, **tank):
    items = [{"rated_l_per_day": 5, **i} for i in items]
    site = parse_site(house({"appliances": items, **tank}), ENV)
    return [(a.id, a.name) for a in site.house.tank.appliances]


@pytest.mark.parametrize(
    ("name", "aid"),
    [
        ("Range cooker", "range_cooker"),
        ("Печь", "appliance"),
        ("かまど", "appliance"),
        ("Öfen", "ofen"),
        ("Poêle à mazout", "poele_a_mazout"),
        ("!!!", "appliance"),
        ("x" * 40, "x" * 40),
    ],
)
def test_any_name_works(name, aid):
    assert appliances({"name": name}) == [(aid, name)]


def test_ids_made_from_names_differ():
    found = appliances({"name": "Печь"}, {"name": "Котёл"}, {"name": "Stove"}, {"name": "Stove!"})
    assert [a for a, _ in found] == ["appliance", "appliance_2", "stove", "stove_2"]
    # A given id is never taken by a name.
    found = appliances({"name": "Печь"}, {"name": "Other", "id": "appliance"})
    assert [a for a, _ in found] == ["appliance_2", "appliance"]


def test_two_with_one_name_is_a_problem_with_the_name():
    with pytest.raises(ConfigError) as err:
        appliances({"name": "Stove"}, {"name": "stove"})
    assert err.value.problems == ["tank.appliances[1].name: another appliance has this name"]


def test_two_with_one_id_is_a_problem_with_the_id():
    with pytest.raises(ConfigError) as err:
        appliances({"name": "Stove", "id": "a"}, {"name": "Cooker", "id": "a"})
    assert err.value.problems == ["tank.appliances[1].id: another appliance has this id"]
