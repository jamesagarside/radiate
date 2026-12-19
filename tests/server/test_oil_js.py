"""The Oil view's words, table and chart, and the Boiler card's figures (web/src/oil-words.js)
under Node, fed what the server itself gives in each state (`oil_states`). Skipped where
Node is not installed."""

import copy
import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

from tests.server.oil_states import STATES, build

ROOT = Path(__file__).resolve().parents[2]
WORDS_JS = ROOT / "web" / "src" / "oil-words.js"
NODE = shutil.which("node")

pytestmark = pytest.mark.skipif(NODE is None, reason="Node is not installed")

SCRIPT = """
const m = await import(process.argv[1]);
let input = "";
for await (const chunk of process.stdin) input += chunk;
console.log(JSON.stringify(JSON.parse(input).map(({ state, levels }) => {
  const t = state.oil_tank, oil = state.oil;
  const table = m.useRows(t, oil);
  const list = m.points(levels.days, t);
  const svg = list.length ? m.chartSvg(list, { width: 340, height: 190 }) : "";
  return {
    offered: m.offered(state),
    headline: m.headline(t),
    line: m.houseLine(state),
    level: m.levelText(t),
    use: m.useText(t),
    off: oil?.appliances.length ? m.offText(oil.appliances[0], t, oil) : "",
    boilerOnly: oil ? m.boilerOnly(t, oil) : null,
    table,
    shares: m.shares(table),
    tableNotes: m.tableNotes(t, oil, table),
    notes: m.notes(state),
    refills: m.refillRows(t),
    points: list,
    trend: m.trendText(list),
    words: list.map(m.pointText),
    rows: m.tableRows(list),
    stretches: m.stretches(list).length,
    svg,
    burner: Object.fromEntries(m.burnerStats(state).map((f) => [f.id, f])),
  };
})));
"""


def run(bodies: list[dict], tmp_path: Path) -> list[dict]:
    module = tmp_path / "oil-words.mjs"
    shutil.copyfile(WORDS_JS, module)
    out = subprocess.run(
        [NODE, "--input-type=module", "-e", SCRIPT, module.as_uri()],
        input=json.dumps(bodies),
        capture_output=True,
        text=True,
        timeout=60,
        check=False,
    )
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


@pytest.fixture(scope="module")
def bodies() -> dict[str, dict]:
    return {name: build(name) for name in STATES}


@pytest.fixture(scope="module")
def shown(bodies, tmp_path_factory) -> dict[str, dict]:
    return dict(zip(bodies, run([*bodies.values()], tmp_path_factory.mktemp("js")), strict=True))


def texts(node) -> list[str]:
    if isinstance(node, str):
        return [node]
    if isinstance(node, dict):
        return [t for v in node.values() for t in texts(v)]
    return [t for v in node for t in texts(v)] if isinstance(node, list) else []


@pytest.mark.parametrize("name", STATES)
def test_no_state_shows_a_missing_value_as_words(shown, name):
    for text in texts(shown[name]):
        assert not re.search(r"undefined|NaN|null|Infinity|\[object", text), text
        # A dash is only ever the placeholder for a missing value.
        assert text == "–" or not re.search("[–—]", text), text


def test_days_left_are_a_range_with_where_they_came_from(shown):
    found = shown["measured"]["headline"]
    assert re.fullmatch(r"About \d+ days of oil left, \d+ to \d+\.", found["main"])
    assert "days" in found["detail"]
    assert shown["provisional"]["headline"]["detail"].startswith("Provisional: based on ")
    assert re.fullmatch(r"[\d,]+ L of oil, about \d+ days left", shown["measured"]["line"])


def test_the_first_days_say_at_most(shown):
    found = shown["first_days"]
    assert re.match(r"At most \d+ days of oil left\.", found["headline"]["main"])
    assert found["use"] == "How fast the tank falls isn't measured yet."
    assert "at most" in found["line"]


def test_a_pending_fall_gives_both_figures(bodies, shown):
    t = bodies["step_down"]["state"]["oil_tank"]
    assert t["measured_use"]["step_pending"] and t["measured_use"]["step_direction"] == "down"
    main = shown["step_down"]["headline"]["main"]
    assert main == (
        f"About {t['days_left_low']} days of oil left if the fall carries on, or about "
        f"{t['days_left']} if it was a one-off."
    )
    assert shown["step_down"]["headline"]["detail"].startswith("The oil level fell faster")


def test_a_pending_rise_is_never_worded_as_a_fall(bodies, shown):
    t = bodies["step_up"]["state"]["oil_tank"]
    assert t["measured_use"]["step_pending"] and t["measured_use"]["step_direction"] == "up"
    found = shown["step_up"]["headline"]
    assert "rise was a one-off" in found["main"]
    assert "fell faster" not in found["detail"]


def test_a_pending_step_with_no_direction_takes_no_side(bodies, tmp_path):
    body = copy.deepcopy(bodies["step_down"])
    body["state"]["oil_tank"]["measured_use"]["step_direction"] = None
    (found,) = run([body], tmp_path)
    assert "moved away from its usual fall" in found["headline"]["detail"]


def test_an_old_level_says_how_old(shown):
    found = shown["stale"]
    assert found["headline"]["detail"] == "Counted down from the last level, read 3 days ago."
    assert found["line"].count("at the last reading") == 1
    assert [n["code"] for n in found["notes"]] == ["oil.level_stale"]


def test_a_fault_keeps_the_last_figures_and_says_so(shown):
    found = shown["fault"]
    assert found["headline"]["main"].startswith("About ")
    (note,) = found["notes"]
    assert note["title"] == "Old figures." and "can't work out the oil figures" in note["text"]
    assert found["points"] == []


def test_the_boiler_and_the_cooker_add_up_to_the_tank(bodies, shown):
    for name in ("measured", "appliance_off", "unexplained", "no_price", "mismatch"):
        table = shown[name]["table"]
        for i in range(3):
            parts = [r["cells"][i]["litres"] for r in table["rows"] if r["cells"][i]]
            assert sum(parts) == pytest.approx(table["total"]["cells"][i]["litres"], abs=0.02)
    names = [r["name"] for r in shown["measured"]["table"]["rows"]]
    assert names == ["Boiler", "Range cooker"]
    assert sum(p["share"] for p in shown["measured"]["shares"]) == pytest.approx(1)


def test_every_line_of_the_table_says_what_it_covers_and_how_it_is_known(shown):
    for name in STATES:
        table = shown[name]["table"]
        for row in [*table["rows"], *([table["total"]] if table["total"] else [])]:
            assert row["basis"], (name, row["name"])
        if table["rows"]:
            assert table["rows"][0]["basis"] == "Heating and hot water. Estimate, from burner time"
        # The boiler's estimate is in an appliance's figure, so it isn't a measurement.
        assert not any("Measured" in r["basis"] for r in table["rows"] if r["kind"] == "appliance")


def test_unexplained_oil_gets_its_own_line(shown):
    rows = shown["unexplained"]["table"]["rows"]
    assert [r["name"] for r in rows] == ["Boiler", "Range cooker", "Not explained"]
    assert "oil.unexplained" in [n["code"] for n in shown["unexplained"]["notes"]]
    assert all(r["name"] != "Not explained" for r in shown["measured"]["table"]["rows"])


def test_a_tank_with_something_unnamed_on_it(shown):
    found = shown["mismatch"]
    assert [r["name"] for r in found["table"]["rows"]] == ["Boiler", "Something else"]
    (note,) = found["notes"]
    assert note["code"] == "oil.accounting_mismatch" and note["link"] == "#settings/tank"
    assert found["tableNotes"][0][1] == "#settings/tank"


def test_without_a_price_there_are_litres_and_no_costs(shown):
    table = shown["no_price"]["table"]
    cells = [c for r in [*table["rows"], table["total"]] for c in r["cells"]]
    assert all(c["litres"] is not None and c["cost"] is None for c in cells)
    assert shown["no_price"]["tableNotes"][0][0].startswith("No oil price is set")


def test_without_burner_metering_only_the_whole_tank_is_shown(shown):
    found = shown["no_metering"]
    assert found["table"]["rows"] == []
    assert found["table"]["total"]["cells"][0]["litres"] == pytest.approx(13.3, abs=1)
    assert "needs burner metering" in found["tableNotes"][0][0]
    assert found["off"] == ""
    assert found["burner"]["burner"]["label"] == "Heating relay on today"
    assert found["burner"]["oil"]["sub"].endswith("Estimate from relay time, so at most")
    assert "Heating only" in found["burner"]["burner"]["sub"]


def test_an_appliances_use_is_worked_out_not_measured(shown):
    cooker = shown["measured"]["table"]["rows"][1]
    assert cooker["name"] == "Range cooker"
    assert cooker["basis"] == "Worked out from the tank's fall, less the boiler's use"


def test_a_month_with_unmetered_days_still_adds_up(shown):
    table = shown["mixed_month"]["table"]
    assert [r["name"] for r in table["rows"]] == ["Boiler", "Range cooker", "Not split"]
    month = [r["cells"][2]["litres"] for r in table["rows"]]
    assert month[-1] == pytest.approx(14.0)
    assert sum(month) == pytest.approx(table["total"]["cells"][2]["litres"], abs=0.02)


def test_an_old_or_unlikely_price_says_so(bodies, tmp_path):
    body = copy.deepcopy(bodies["measured"])
    body["state"]["oil"]["price"].update(
        source="home_assistant", at="2026-10-20T09:00:00+00:00", stale=True, unlikely=True
    )
    body["state"]["oil"]["month"]["cost_from"] = "2026-11-02"
    (found,) = run([body], tmp_path)
    price, currency = found["tableNotes"]
    assert price[0] == (
        "Costs use £0.98 a litre, from Home Assistant. It was last sent on 20 October. "
        "That is more than oil costs. Check that it isn't in pence or cents."
    )
    assert currency == ["This month's costs count from 2 November, when the currency changed."]


def test_with_the_cooker_off_days_left_count_the_boiler_only(bodies, shown):
    on, off = shown["measured"], shown["appliance_off"]
    only = bodies["measured"]["state"]["oil_tank"]["days_left_boiler_only"]
    assert on["off"] == f"With it off: about {only} days of oil left, an estimate."
    assert off["off"].startswith("Days left count the boiler only: about ")
    assert on["boilerOnly"] is None  # said once, beside the switch
    assert "Counts the boiler only, as the range cooker is off" in off["headline"]["detail"]
    left = bodies["appliance_off"]["state"]["oil_tank"]["days_left"]
    assert left == pytest.approx(only, rel=0.1)


def test_the_chart_breaks_at_a_delivery_and_a_gap(bodies, shown, tmp_path):
    found = shown["measured"]
    assert len(found["points"]) == 61  # 60 closed days, and now
    assert found["points"][-1]["now"] is True
    assert found["stretches"] == 2
    assert "900 L added on" in found["trend"]
    assert found["svg"].count('class="oil-slot"') == 61
    assert found["svg"].count('tabindex="0"') == 1
    assert found["svg"].count('class="oil-mark"') == 1
    body = copy.deepcopy(bodies["measured"])
    body["levels"]["days"][-3]["litres"] = None
    (gap,) = run([body], tmp_path)
    assert gap["stretches"] == 3
    assert gap["words"][-4].endswith("no level, as there weren't enough readings.")
    assert gap["rows"][-4][1:] == ["–", "Not enough readings"]
    assert "1 day without a level" in gap["trend"]


def test_a_stale_level_is_not_drawn_as_now(shown):
    assert not any(p.get("now") for p in shown["stale"]["points"])


def test_the_boiler_card_tells_burner_starts_from_relay_starts(bodies, shown, tmp_path):
    burner = shown["measured"]["burner"]
    today = bodies["measured"]["state"]["accounting"]["today"]
    assert burner["starts"]["label"] == "Burner starts today"
    assert burner["starts"]["value"] == str(today["burner"]["starts"])
    assert burner["relay"]["label"] == "Relay starts today"
    assert burner["relay"]["value"] == str(today["starts"])
    assert "Heating and hot water" in burner["oil"]["sub"]
    assert burner["burner"]["sub"].startswith("Measured: ")
    assert "gaps" not in burner
    body = copy.deepcopy(bodies["measured"])
    body["state"]["accounting"]["today"].update(relay_unread_s=720, no_heat_s=1800, basis="mixed")
    (found,) = run([body], tmp_path)
    assert found["burner"]["gaps"]["value"] == "42 min"
    assert "12 min when the relay couldn't be read" in found["burner"]["gaps"]["sub"]
    assert "30 min while the no-heat alert was up" in found["burner"]["gaps"]["sub"]
    assert found["burner"]["burner"]["sub"].startswith("Part measured")


def test_nothing_is_offered_without_a_tank_or_on_an_older_server(tmp_path):
    body = build("measured")
    tank = {k: None for k in body["state"]["oil_tank"]}
    none = {"state": {"oil_tank": {**tank, "refills": [], "drops": [], "measured_use": {}}}}
    none["state"]["oil"] = {"appliances": []}
    (found,) = run([{**none, "levels": {"days": []}}], tmp_path)
    assert found["offered"] is False and found["line"] == "" and found["burner"] == {}
