"""The Settings view's words (web/settings.js) under Node, fed the demo's own
`GET settings/config`. Skipped where Node is not installed."""

import json
import re
import shutil
import subprocess
from pathlib import Path

import pytest

from radiate.server.bridge import DemoSession

ROOT = Path(__file__).resolve().parents[2]
SETTINGS_JS = ROOT / "web" / "src" / "settings.js"
NODE = shutil.which("node")

pytestmark = pytest.mark.skipif(NODE is None, reason="Node is not installed")

SCRIPT = """
const m = await import(process.argv[1]);
let input = "";
for await (const chunk of process.stdin) input += chunk;
const view = JSON.parse(input);
const fields = view.sections.flatMap((s) => [...(s.fields ?? []), ...(s.rooms ?? []).flatMap((r) => r.fields)]);
const by = Object.fromEntries(fields.map((f) => [f.path, f]));
console.log(JSON.stringify({
  help: Object.fromEntries(fields.map((f) => [f.path, m.helpText(f)])),
  source: Object.fromEntries(fields.map((f) => [f.path, m.sourceText(f)])),
  revert: Object.fromEntries(fields.map((f) => [f.path, m.revertText(f)])),
  restart: m.restartText(view, (p) => by[p].label),
  values: {
    windows: m.valueText(by["store.windows"], by["store.windows"].value),
    frost: m.valueText(by["boiler.frost_c"], 7),
    pct: m.valueText(by["monitoring.low_battery_pct"], 20),
    use: m.valueText(by["rooms.lounge.use"], {weekdays: "in_use", weekend: "unused"}),
    role: m.valueText(by["rooms.toilet.role"], "internal_sensor_only"),
    none: m.valueText(by["boiler.nozzle_lph"], null),
  },
  parsed: {
    num: m.parseInput(by["boiler.frost_c"], " 7,5 "),
    empty: m.parseInput(by["boiler.nozzle_lph"], ""),
    list: m.parseInput(by["store.windows"], "06:00-07:00, 17:00-18:00"),
    secret: m.parseInput(by["mqtt.password"], ""),
  },
  items: {
    text: m.valueText(by["tank.appliances"], [{name: "Range cooker"}, {name: "Workshop heater"}]),
    none: m.itemsValue(by["tank.appliances"], []),
    clean: m.itemsValue(by["tank.appliances"], [
      {room: null, rated_l_per_week: 40, name: "Range cooker", kind: "range_cooker"}]),
    keys: [{}, {rated_l_per_day: 5}].map(
      (item) => m.itemFields(by["tank.appliances"], item).map((k) => k.key)),
    found: [{id: "range_cooker", name: "New name"}, {name: "Range cooker"}, {name: "Other"}].map(
      (item) => m.applianceOf(item, [{id: "range_cooker", name: "Range cooker"}])?.id ?? null),
  },
  price: PRICES.map((p) => m.priceNote(p)),
  saved: [m.savedText(["a"], []), m.savedText([], ["b"]), m.savedText(["a"], ["b"])],
}));
"""

PRICE = {"per_litre": 1.08, "currency": "GBP", "source": "home_assistant", "unlikely": False}
PRICES = [
    None,
    {**PRICE, "source": "config", "at": None, "stale": False},
    {**PRICE, "at": "2026-11-18T06:00+00:00", "stale": False},
    {**PRICE, "source": "config", "at": "2026-11-18T06:00+00:00", "stale": True},
    {**PRICE, "at": "2026-11-18T06:00+00:00", "stale": True},
    {**PRICE, "per_litre": 58.4, "at": "2026-11-18T06:00+00:00", "stale": False, "unlikely": True},
]
SCRIPT = SCRIPT.replace("PRICES", json.dumps(PRICES))

DASHES = re.compile("[\u2013\u2014]")


def run(view: dict, tmp_path: Path) -> dict:
    module = tmp_path / "settings.mjs"
    shutil.copyfile(SETTINGS_JS, module)
    out = subprocess.run(
        [NODE, "--input-type=module", "-e", SCRIPT, module.as_uri()],
        input=json.dumps(view),
        capture_output=True,
        text=True,
        timeout=30,
    )
    assert out.returncode == 0, out.stderr
    return json.loads(out.stdout)


def test_words_for_the_demo(tmp_path):
    s = DemoSession()
    s.request(
        "PUT",
        "settings/config",
        json.dumps({"values": {"boiler.frost_c": 8, "rooms.lounge.name": "Front room"}}),
    )
    view = json.loads(s.request("GET", "settings/config"))["body"]
    out = run(view, tmp_path)
    assert out["help"]["boiler.min_burn_min"] == (
        "Once lit, the burner runs at least this long. 4 to 20 min. Default 8 min."
    )
    assert out["help"]["house.dry_run"].endswith("Default On. Used after a restart.")
    assert out["source"]["boiler.frost_c"] == "Set here"
    assert out["source"]["boiler.nozzle_lph"] == "House file"
    assert out["source"]["boiler.min_off_min"] == "Default"
    assert out["source"]["mqtt.password"] == "Not set"
    assert out["revert"]["boiler.frost_c"] == "Use the default, 7°"
    assert out["revert"]["rooms.lounge.name"] == "Use the house file's, Lounge"
    assert out["restart"] == "Restart Radiate to use 1 changed setting: Name."
    assert out["values"] == {
        "windows": "06:00-07:30, 17:00-21:00",
        "frost": "7°",
        "pct": "20%",
        "use": "Weekdays in use, weekend unused",
        "role": "Valve's own sensor",
        "none": "\u2013",  # the placeholder glyph for a missing value
    }
    assert out["parsed"] == {
        "num": 7.5,
        "empty": None,
        "list": ["06:00-07:00", "17:00-18:00"],
    }  # a secret left empty is undefined: unchanged, so it drops out of JSON
    assert out["saved"] == [
        "Saved. In use now.",
        "Saved. Restart Radiate to use it.",
        "Saved. Some changes are in use now; restart Radiate for the rest.",
    ]
    assert out["items"] == {
        "text": "Range cooker and Workshop heater",
        "none": None,
        "clean": [{"name": "Range cooker", "kind": "range_cooker", "rated_l_per_week": 40}],
        "keys": [
            ["name", "room", "rated_l_per_week", "efficiency"],
            ["name", "room", "rated_l_per_day", "efficiency"],
        ],
        "found": ["range_cooker", "range_cooker", None],
    }
    for text in [*out["help"].values(), *out["source"].values(), *out["revert"].values()]:
        assert not DASHES.search(text)


def test_the_price_in_use_is_said(tmp_path):
    view = json.loads(DemoSession().request("GET", "settings/config"))["body"]
    none, own, sent, fell_back, old, pence = run(view, tmp_path)["price"]
    assert none is None and own is None
    assert sent == {"text": "In use: £1.08 a litre, from Home Assistant.", "warn": False}
    assert fell_back["warn"] and fell_back["text"] == (
        "Home Assistant last sent a price on 18 November, so Radiate is using this one."
    )
    assert old["warn"] and old["text"] == (
        "Home Assistant last sent a price on 18 November. Radiate still uses it, £1.08 a litre, "
        "until you set one here."
    )
    assert pence["warn"] and pence["text"] == (
        "In use: £58.40 a litre, from Home Assistant. That is more than oil costs. Check that "
        "it isn't in pence or cents."
    )
