"""`${NAME}` is filled in from the environment only in the house file. Settings from the
web UI and the API are taken as written, and a value that was filled in stays out of
error messages, log lines and API responses."""

import json
import logging

import pytest
import yaml
from test_settings_api import ENV, EXAMPLE, field, put, runtime, write_house

from radiate.config import ConfigError, load_site
from radiate.config.auth import load_auth_file
from radiate.config.environment import Hider, HidingFormatter
from radiate.config.saved import read_settings, write_settings
from radiate.config.settings import SECTIONS
from radiate.config.site import parse_site, parse_with_settings, read_house_file
from radiate.export.otlp import OtlpExporter
from radiate.server.bridge import RequestError, handle
from radiate.server.settings import SettingsEditor, SettingsFile

TEXT = "${SOME_SECRET}"
# Also a value most text settings would accept, so a test can't pass by being refused.
VALUES = ("hunter2-from-the-environment", "kitchen")

EDITABLE = [
    (f"rooms.lounge.{s.path}" if sec.per_room else s.path, s)
    for sec in SECTIONS
    for s in sec.settings
    if s.editable
]


# Sections the example leaves out, so a setting in them isn't refused for its neighbours.
WHOLE = {
    "auth": {
        "public_url": "https://radiate.example.org",
        "oidc": {"issuer": "https://id.example.org", "client_id": "r", "admins": ["sam"]},
        "saml": {"idp_metadata_url": "https://id.example.org/saml", "admins": ["sam"]},
    },
    "export": {"otlp": {"endpoint": "https://otel.example.org"}},
}


# The settings that take any text; the rest refuse `TEXT`.
TAKEN = {
    "auth.oidc.label",
    "auth.saml.label",
    "export.otlp.api_key",
    "export.otlp.api_key_file",
    "house.outdoor_sensor",
    "mqtt.base_topic",
    "mqtt.client_id",
    "mqtt.host",
    "mqtt.password",
    "mqtt.username",
    "rooms.lounge.name",
    "rooms.lounge.sensor",
    "rooms.lounge.trv",
    "rooms.lounge.window",
    "shelly.host",
    "shelly.password",
    "tank.appliances",
}


@pytest.fixture
def whole(tmp_path):
    """An example house with every section the web UI can edit."""
    path = tmp_path / "whole.yaml"
    path.write_text(yaml.safe_dump({**example(), **WHOLE}))
    return path


def posted(s):
    """`TEXT` in the shape the setting takes."""
    if s.kind == "list":
        return [TEXT]
    if s.kind == "items":
        return [{"name": TEXT}]
    if s.kind == "use":
        return {"weekdays": TEXT, "weekend": TEXT}
    return TEXT


def site_in(tmp_path, env):
    return load_site(tmp_path / "house.yaml", env=env)


@pytest.mark.parametrize("secret", VALUES)
@pytest.mark.parametrize(("path", "setting"), EDITABLE, ids=[p for p, _ in EDITABLE])
def test_every_setting_is_taken_as_written(tmp_path, whole, caplog, path, setting, secret):
    caplog.set_level(logging.DEBUG)
    env = {**ENV, "SOME_SECRET": secret}
    rt = runtime(tmp_path, whole)
    rt.settings_editor.env = env
    before = json.dumps(handle(rt, "GET", "settings/config"))
    value = posted(setting)
    replies = []
    try:
        replies.append(put(rt, {path: value}, confirm=True))
    except RequestError as err:
        assert err.status == 400
        assert err.body["errors"][0]["path"].startswith(path)
        replies.append(err.body)
        assert read_settings(tmp_path / "data") is None  # nothing saved
    else:
        assert setting.kind not in ("number", "integer", "bool")
        node = read_settings(tmp_path / "data")
        for part in path.split("."):
            node = node[part]
        shown = field(replies[0], path)
        if setting.kind == "items":
            assert node[0]["name"] == shown["value"][0]["name"] == TEXT
        else:
            assert node == value
            assert shown.get("value", value) == value
        assert shown["source"] == "app" and shown["env"] == []
        assert setting.secret == ("value" not in shown)
        # And after a restart.
        site = site_in(tmp_path, env)
        assert site.settings_problems == ()
        assert TEXT in repr(site)
        if secret not in before:
            assert secret not in repr(site)
    replies += [handle(rt, "GET", "settings/config"), rt.describe(), rt.house()]
    if secret not in before:
        assert secret not in json.dumps(replies, default=str)
        assert secret not in caplog.text


def test_the_text_settings_are_accepted():
    """The test above checks nothing about storing for a setting that refuses the text."""
    data = {**example(), **WHOLE}
    taken = []
    for path, setting in EDITABLE:
        try:
            parse_with_settings(data, {path: posted(setting)}, {**ENV, "SOME_SECRET": "x"})
        except ConfigError:
            continue
        taken.append(path)
    assert set(taken) == TAKEN


def test_the_house_file_still_takes_the_environment_beside_a_saved_setting():
    data = read_house_file(EXAMPLE)
    site, _ = parse_with_settings(data, {"mqtt.username": TEXT}, {**ENV, "SOME_SECRET": "x"})
    assert site.mqtt.username == TEXT
    assert site.mqtt.password == ENV["RADIATE_MQTT_PASSWORD"]


def test_a_saved_setting_that_names_a_variable_is_pointed_out(tmp_path):
    """One saved before this was literal: its password would otherwise just stop working."""
    write_house(tmp_path)
    write_settings(tmp_path / "data", {"mqtt": {"password": TEXT, "username": "radiate"}})
    site = site_in(tmp_path, {**ENV, "SOME_SECRET": VALUES[0]})
    assert site.mqtt.password == TEXT
    notes = [n for n in site.notes if "mqtt.password" in n]
    assert len(notes) == 1 and "as written" in notes[0]
    assert not any("mqtt.username" in n for n in site.notes)


# --- a value the house file took from the environment --------------------------------

SECRET = "hunter2-from-the-environment"


def example() -> dict:
    return read_house_file(EXAMPLE)


def problems(data: dict, secret: str = SECRET) -> str:
    with pytest.raises(ConfigError) as err:
        parse_site(data, {**ENV, "SOME_SECRET": secret})
    return "\n".join(err.value.problems)


@pytest.mark.parametrize("secret", [SECRET, "zz", "Zz 25:71/99, zz"])
@pytest.mark.parametrize(
    ("section", "key", "value"),
    [
        ("house", "timezone", TEXT),
        ("house", "timezone", f"Europe/{TEXT}"),
        ("house", "quiet_hours", TEXT),
        ("house", "heat_sinks", {"quiet_hours": [TEXT]}),
        ("store", "windows", [TEXT]),
        ("store", "windows", [f"{TEXT}-07:00"]),
        ("boiler", "min_burn_min", TEXT),
        ("schedules", "day", TEXT),
        ("schedules", "day", {"mon-sun": f"06:00/19 {TEXT}"}),
        ("auth", "trusted_proxies", [TEXT]),
        ("household", "people", {"sam": {"ha_person": TEXT}}),
    ],
)
def test_a_bad_value_from_the_environment_is_named_but_not_shown(section, key, value, secret):
    data = example()
    data.setdefault(section, {})[key] = value
    text = problems(data, secret)
    assert f"{section}.{key}" in text
    for part in {secret, *secret.replace(",", " ").replace("/", " ").split()}:
        assert f"'{part}" not in text and f"{part}'" not in text
    assert secret not in text


@pytest.mark.parametrize("key", ["schedule", "sensor", "role", "quiet_hours"])
def test_a_room_that_takes_one_is_not_shown_either(key):
    data = example()
    for room in data["rooms"][:2]:  # two, as no two rooms can share a sensor
        room[key] = TEXT
    text = problems(data)
    assert SECRET not in text and f"rooms[1].{key}" in text


def test_a_helpful_message_is_kept():
    data = example()
    data["boiler"]["min_burn_min"] = TEXT
    assert "boiler.min_burn_min: must be 4 to 20" in problems(data, "99")
    data = example()
    data["house"]["timezone"] = TEXT
    assert "SOME_SECRET" in problems(data)
    data["house"]["timezone"] = "Nowhere/Here"  # the file's own text is still shown
    assert "unknown time zone 'Nowhere/Here'" in problems(data)


def test_a_settings_error_does_not_show_the_house_files_value(tmp_path):
    path = write_house(tmp_path)
    data = yaml.safe_load(path.read_text())
    data["rooms"][0]["sensor"] = TEXT
    path.write_text(yaml.safe_dump(data))
    env = {**ENV, "SOME_SECRET": SECRET}
    (tmp_path / "other").mkdir()
    rt = runtime(tmp_path / "other")
    rt.settings_editor = SettingsEditor.start(
        read_house_file(path), SettingsFile(str(tmp_path / "data")), None, env=env
    )
    other = data["rooms"][1]["id"]
    with pytest.raises(RequestError) as err:
        put(rt, {f"rooms.{other}.schedule": "nope", "tank.reserve_l": 1}, confirm=True)
    assert SECRET not in json.dumps(err.value.body)
    assert SECRET not in json.dumps(handle(rt, "GET", "settings/config"))


def test_an_auth_file_does_not_show_it_either(tmp_path):
    path = tmp_path / "auth.yaml"
    path.write_text(yaml.safe_dump({"auth": {"trusted_proxies": [TEXT]}}))
    with pytest.raises(ConfigError) as err:
        load_auth_file(str(path), {"SOME_SECRET": SECRET})
    assert SECRET not in str(err.value) and "SOME_SECRET" in str(err.value)


# --- log lines and the export's status -------------------------------------------------


def test_log_lines_hide_it_tracebacks_included():
    hider = Hider.of({"shelly": {"host": TEXT}}, {"SOME_SECRET": SECRET, "OTHER": "not-used"})
    formatter = HidingFormatter(logging.Formatter("%(levelname)s %(message)s"), hider)
    try:
        raise OSError(f"cannot connect to {SECRET.upper()}:80")
    except OSError as err:
        record = logging.LogRecord(
            "x", logging.WARNING, "", 1, "%s failed, not-used", (SECRET,), (OSError, err, None)
        )
    text = formatter.format(record)
    assert SECRET not in text.lower()
    assert text.startswith("WARNING ${SOME_SECRET} failed, not-used")


def test_short_values_do_not_garble_the_log():
    assert Hider.of({"a": TEXT}, {"SOME_SECRET": "1"}).text("11 of 12") == "11 of 12"


SHORT = {"MQTT_USER": "radiate", "MQTT_HOST": "mqtt", "MQTT_PORT": "1883"}
BROKER = {
    "mqtt": {"host": "${MQTT_HOST}", "port": "${MQTT_PORT}", "username": "${MQTT_USER}"},
    "url": "mqtt://${MQTT_USER}x:${MQTT_PORT}",
}


def test_ordinary_values_do_not_garble_the_log():
    """A short value that is a word stays in prose. One with a digit is hidden on its own."""
    formatter = HidingFormatter(
        logging.Formatter("%(levelname)s %(name)s: %(message)s"), Hider.of(BROKER, SHORT)
    )

    def line(message: str, error: BaseException | None = None) -> str:
        info = (type(error), error, error.__traceback__) if error else None
        args = ("radiate.server.runtime", logging.INFO, "", 1, message, (), info)
        return formatter.format(logging.LogRecord(*args))

    assert line("connected to mqtt:1883 as radiate") == (
        "INFO radiate.server.runtime: connected to mqtt:${MQTT_PORT} as radiate"
    )
    for text in (
        "Radiate's radiators, zigbee2mqtt and mqtt_host",
        "118830 readings",
        "radiate.server started, and radiate uses mqtt",
    ):
        assert line(text) == f"INFO radiate.server.runtime: {text}"
    try:
        raise OSError("cannot reach mqtt")
    except OSError as err:
        text = line("failed", err)
    assert text.endswith("OSError: cannot reach mqtt")
    assert f'File "{__file__}"' in text


@pytest.mark.parametrize("text", ["abc{0}", "{0}xyz", "key_{0}_2", "n1{0}9", "Bearer{0}"])
def test_a_long_value_is_hidden_inside_a_longer_word(text):
    """In a message, an exception, a traceback's own lines and the logger's name."""
    hider = Hider.of({"a": TEXT, **BROKER}, {"SOME_SECRET": SECRET, **SHORT})
    said = text.format(SECRET)
    assert hider.text(said) == text.format(TEXT)
    assert hider.text(said.upper()) == text.upper().format(TEXT)
    assert SECRET not in hider.problem(f"rooms.{said}.name: {said} is not valid")
    formatter = HidingFormatter(logging.Formatter("%(name)s: %(message)s"), hider)
    try:
        exec(compile(f"raise OSError({said!r})", f"/srv/{said}.py", "exec"))
    except OSError as err:
        info = (type(err), err, err.__traceback__)
    record = logging.LogRecord(f"radiate.{said}", logging.INFO, "", 1, "got %s", (said,), info)
    line = formatter.format(record)
    assert SECRET not in line and line.count(TEXT) == 4


def test_where_a_value_is_long_enough_to_hide_inside_a_word():
    hider = Hider.of(["${SEVEN}", "${EIGHT}"], {"SEVEN": "abcde7g", "EIGHT": "stuvwxyz"})
    assert hider.text("1abcde7g1 1stuvwxyz1") == "1abcde7g1 1${EIGHT}1"
    assert hider.text("abcde7g stuvwxyz") == "${SEVEN} ${EIGHT}"


@pytest.mark.parametrize(
    "text",
    ["'{0}'", '"{0}"', "user={0}", "user={0}&x=1", "mqtt://{0}@host", "mqtt://{0}:1883",
     "mqtt://a:{0}@host", "//{0}/x"],
)  # fmt: skip
def test_a_short_word_is_hidden_where_text_shows_a_value(text):
    hider = Hider.of(["${SHORT_WORD}"], {"SHORT_WORD": "hunter"})
    assert hider.text(text.format("hunter")) == text.format("${SHORT_WORD}")
    assert hider.text("the hunter's hunter. hunter.x, hunter: no") == (
        "the hunter's hunter. hunter.x, hunter: no"
    )


@pytest.mark.parametrize("value", ["pa/ss wörd&1=2", "a b&c"])
def test_a_value_is_hidden_in_its_percent_encoded_form(value):
    from urllib.parse import quote, quote_plus

    hider = Hider.of(["${CODED}"], {"CODED": value})
    coded = {quote(value), quote(value, safe=""), quote(value, safe="&="), quote_plus(value)}
    for said in {value, *coded, *(c.replace("%2F", "%2f") for c in coded)}:
        assert hider.text(f"GET /x?key={said}&y=2") == "GET /x?key=${CODED}&y=2", said


def test_overlapping_values_leave_nothing_of_either():
    values = {"ONE": "abcdefgh", "TWO": "efghijkl", "THREE": "cdefghij"}
    hider = Hider.of([f"${{{n}}}" for n in values], values)
    assert hider.text("x abcdefghijkl y") == "x ${ONE}${THREE}${TWO} y"
    assert hider.text("abcdefghij") == "${ONE}${THREE}"
    both = Hider.of(["${INNER}", "${OUTER}"], {"INNER": "cdefghij", "OUTER": "abcdefghijkl"})
    assert both.text("abcdefghijkl cdefghij") == "${OUTER} ${INNER}"
    twice = Hider.of(["${SAME}"], {"SAME": "abababab"})
    assert twice.text("ababababab.") == "${SAME}."


def test_a_replacement_is_not_looked_through_again():
    values = {"A_NAME": "B_NAME", "B_NAME": "A_NAME", "C_NAME": "NAME"}
    hider = Hider.of([f"${{{n}}}" for n in values], values)
    once = hider.text("A_NAME then B_NAME, ${C_NAME}")
    assert once == "${B_NAME} then ${A_NAME}, ${C_NAME}"
    assert Hider.of(BROKER, SHORT).text("${MQTT_PORT} 1883") == "${MQTT_PORT} ${MQTT_PORT}"


def test_a_problem_names_the_setting_and_the_variable():
    hider = Hider.of(BROKER, SHORT)
    said = hider.problem("mqtt.host: unknown host 'mqtt'")
    assert said == "mqtt.host: not valid with the value of ${MQTT_HOST}"
    assert hider.text(said) == said
    assert hider.problem("mqtt.port: must be a whole number") == (
        "mqtt.port: must be a whole number"
    )


@pytest.mark.parametrize(
    "text",
    [
        "https://user:{0}@host", "a/{0}/b", "x-{0}-y", "'{0}'", "{0}.example", "url%3D{0}%26",
        "line\\n{0}\\n", "prefix{0}suffix",
    ],
)  # fmt: skip
def test_a_secret_is_hidden_wherever_it_is_a_token_or_the_file_put_it(text):
    raw = {"a": TEXT, "b": "prefix${SOME_SECRET}suffix"}
    assert SECRET not in Hider.of(raw, {"SOME_SECRET": SECRET}).text(text.format(SECRET))


def test_the_exports_status_hides_it():
    from radiate.config.export import parse_export

    cfg, _ = parse_export({"otlp": {"endpoint": f"https://{SECRET}.example:4318"}})
    hider = Hider.of({"endpoint": TEXT}, {"SOME_SECRET": SECRET})
    exp = OtlpExporter(cfg.otlp, "house", {}, hide=hider.text)
    exp._fail(f"cannot connect to {SECRET}.example")
    assert SECRET not in json.dumps(exp.health())
    assert exp.health()["last_error"] == "cannot connect to ${SOME_SECRET}.example"
