"""Sign-in from Home Assistant with a ticket from radiate-ha (ADR-0009)."""

import json
import logging
import secrets
import time

import pytest
from aiohttp.test_utils import TestClient, TestServer
from joserfc import jwt
from joserfc.jwk import OctKey

from radiate.config.auth import AuthConfig, HomeAssistantConfig, parse_auth
from radiate.config.export import parse_export
from radiate.config.site import _Ctx
from radiate.export import telemetry
from radiate.export.otlp import OtlpExporter
from radiate.server.app import create_app
from radiate.server.auth import Accounts, AuthService, AuthSetupError, create_auth
from radiate.server.auth.service import SESSION_COOKIE
from radiate.server.auth.ticket import (
    MAX_REMEMBERED,
    TicketChecker,
    TicketError,
    ticket_key,
)
from radiate.server.demo import DemoDriver
from radiate.server.runtime import Runtime
from radiate.server.store import Store
from radiate.sim.reference import house_config

TOKEN = "tok-4b1e9a7f20c35d86"
PUBLIC = "https://radiate.example.org"
HASS = "https://hass.example.org"
PATH = "/api/v1/auth/home-assistant"
ADMIN_PW = "correct horse battery"


def make_ticket(
    *,
    token: str = TOKEN,
    alg: str = "HS256",
    now: float | None = None,
    lifetime: int = 60,
    drop: tuple[str, ...] = (),
    **claims,
) -> str:
    """A ticket as radiate-ha signs one, with any claim replaced or dropped."""
    iat = int(time.time() if now is None else now)
    body = {
        "iss": "radiate-ha",
        "aud": PUBLIC,
        "sub": "8d2c4f1e0a9b4e7f",
        "name": "Jo Bloggs",
        "admin": True,
        "iat": iat,
        "exp": iat + lifetime,
        "jti": secrets.token_urlsafe(16),
    }
    body.update(claims)
    for key in drop:
        body.pop(key)
    return jwt.encode({"alg": alg}, body, OctKey.import_key(ticket_key(token)), algorithms=[alg])


def ha_config(**kw) -> AuthConfig:
    return AuthConfig(
        enabled=True,
        public_url=PUBLIC,
        home_assistant=HomeAssistantConfig(url=HASS, **kw),
    )


async def service(cfg: AuthConfig | None = None) -> AuthService:
    accounts = Accounts(Store(":memory:").db)
    accounts.add_user("alex", ADMIN_PW, "admin")
    return await create_auth(cfg or ha_config(), accounts, token=TOKEN)


@pytest.fixture
async def rt():
    runtime = Runtime(house_config(), DemoDriver())
    await runtime.step()
    return runtime


@pytest.fixture
async def client(rt):
    login = await service()
    # Started a second ago, so a ticket issued "now" is after the start.
    login.ticket.started -= 1
    async with TestClient(TestServer(create_app(rt, token=TOKEN, login=login))) as c:
        c.login = login
        c.security = login.security
        yield c


def events(security, name: str) -> list[dict]:
    out = list(reversed(security.query(limit=500)["events"]))
    return [e for e in out if e["event"] == name]


def refusal(c) -> dict:
    found = events(c.security, telemetry.SECURITY_LOGIN_FAILED)
    assert found, "no refusal recorded"
    return found[-1]


async def exchange(c, ticket, **kw):
    return await c.post(PATH, json={"ticket": ticket}, **kw)


# --- a valid ticket -----------------------------------------------------------------------


async def test_a_valid_ticket_starts_a_session(client):
    r = await exchange(client, make_ticket())
    assert r.status == 200, await r.text()
    assert await r.json() == {"user": "Jo Bloggs", "role": "admin"}
    cookie = r.cookies[SESSION_COOKIE]
    assert cookie["httponly"] and cookie["samesite"] == "Lax"
    assert int(cookie["max-age"]) == 12 * 3600  # session_hours, not session_days
    me = await (await client.get("/api/v1/auth/me")).json()
    assert me["user"] == "Jo Bloggs" and me["role"] == "admin" and me["method"] == "home_assistant"
    assert me["expires"] - time.time() == pytest.approx(12 * 3600, abs=60)
    # A normal session: reads work, and writes need the CSRF token.
    assert (await client.get("/api/v1/state")).status == 200
    assert (await client.post("/api/v1/mode", json={"mode": "auto"})).status == 403


async def test_a_sign_in_is_logged_with_the_home_assistant_user(client):
    await exchange(client, make_ticket())
    e = events(client.security, telemetry.SECURITY_LOGIN)[-1]
    a = e["attributes"]
    assert e["outcome"] == "success" and e["user"] == "Jo Bloggs"
    assert a["radiate.auth.method"] == "home_assistant"
    assert a["user.name"] == "Jo Bloggs" and a["user.id"] == "8d2c4f1e0a9b4e7f"
    assert a["user.roles"] == ["admin"] and a["client.address"] == "127.0.0.1"
    assert e["message"] == "Signed in: Jo Bloggs (admin, home_assistant)"


# --- role mapping ---------------------------------------------------------------------------


@pytest.mark.parametrize(
    ("admin", "roles", "expected"),
    [
        (True, {}, "admin"),
        (False, {}, "household"),
        (True, {"admin_role": "household"}, "household"),
        (False, {"user_role": "viewer"}, "viewer"),
        (False, {"user_role": "admin"}, "admin"),
    ],
)
async def test_roles_follow_the_home_assistant_admin_flag(rt, admin, roles, expected):
    login = await service(ha_config(**roles))
    login.ticket.started -= 1
    async with TestClient(TestServer(create_app(rt, token=TOKEN, login=login))) as c:
        r = await exchange(c, make_ticket(admin=admin))
        assert r.status == 200
        assert (await r.json())["role"] == expected


async def test_a_role_of_none_refuses_that_group(rt):
    login = await service(ha_config(user_role="none"))
    login.ticket.started -= 1
    async with TestClient(TestServer(create_app(rt, token=TOKEN, login=login))) as c:
        c.security = login.security
        assert (await exchange(c, make_ticket(admin=True))).status == 200
        r = await exchange(c, make_ticket(admin=False, name="Guest", sub="guest-1"))
        assert r.status == 401
        e = refusal(c)
        assert e["attributes"]["error.type"] == "not_permitted"
        # A ticket that checked out names its user in the refusal.
        assert e["attributes"]["user.name"] == "Guest"
        assert e["attributes"]["user.id"] == "guest-1"


# --- refusals ---------------------------------------------------------------------------------


@pytest.mark.parametrize(
    ("ticket", "code"),
    [
        (lambda: make_ticket(now=time.time() - 120), "expired"),
        (lambda: make_ticket(aud="https://other.example.org"), "wrong_audience"),
        (lambda: make_ticket(iss="someone-else"), "wrong_issuer"),
        (lambda: make_ticket(token="not-the-token"), "bad_signature"),
        (lambda: make_ticket(alg="HS512"), "bad_signature"),
        (lambda: make_ticket() + "x", "bad_signature"),
        (lambda: "not.a.ticket", "bad_signature"),
        (lambda: "x" * 5000, "bad_signature"),
        (lambda: make_ticket(lifetime=3600), "bad_claims"),
        (lambda: make_ticket(now=time.time() + 300), "bad_claims"),
        (lambda: make_ticket(admin="yes"), "bad_claims"),
        (lambda: make_ticket(drop=("jti",)), "bad_claims"),
        (lambda: make_ticket(drop=("exp",)), "bad_claims"),
        (lambda: make_ticket(drop=("sub",)), "no_user"),
        (lambda: make_ticket(name="  "), "no_user"),
        (lambda: None, "bad_request"),
    ],
)
async def test_a_bad_ticket_is_refused_and_logged(client, ticket, code):
    r = await exchange(client, ticket())
    assert r.status == 401
    assert await r.json() == {"error": "invalid"}  # the same answer for every reason
    assert SESSION_COOKIE not in r.cookies
    e = refusal(client)
    assert e["severity"] == "WARN" and e["outcome"] == "failure"
    assert e["attributes"]["error.type"] == code
    assert e["attributes"]["radiate.auth.method"] == "home_assistant"
    if code in ("bad_signature", "bad_request"):
        # A forged ticket's claims are never believed or recorded.
        assert "user.name" not in e["attributes"] and "user.id" not in e["attributes"]


async def test_an_unsigned_ticket_is_refused(client):
    header = "eyJhbGciOiJub25lIn0"  # {"alg":"none"}
    body = make_ticket().split(".")[1]
    r = await exchange(client, f"{header}.{body}.")
    assert r.status == 401
    assert refusal(client)["attributes"]["error.type"] == "bad_signature"


async def test_a_ticket_works_once(client):
    ticket = make_ticket()
    assert (await exchange(client, ticket)).status == 200
    r = await exchange(client, ticket)
    assert r.status == 401
    e = refusal(client)
    assert e["attributes"]["error.type"] == "replayed"
    assert e["attributes"]["user.name"] == "Jo Bloggs"


async def test_a_ticket_issued_before_a_restart_is_refused(client):
    client.login.ticket.started = time.time() + 5  # as if Radiate started just now
    r = await exchange(client, make_ticket())
    assert r.status == 401
    assert refusal(client)["attributes"]["error.type"] == "replayed"


def test_used_tickets_are_forgotten_once_they_expire():
    now = [1_000_000.0]
    checker = TicketChecker(TOKEN, PUBLIC, lambda admin: "admin", clock=lambda: now[0])
    checker.started -= 1
    first = make_ticket(now=now[0])
    checker.check(first)
    assert len(checker._used) == 1
    now[0] += 120
    checker.check(make_ticket(now=now[0]))
    assert len(checker._used) == 1  # the first was forgotten
    with pytest.raises(TicketError) as err:
        checker.check(first)  # and, now expired, still can't be used
    assert err.value.code == "expired"


def test_a_full_memory_refuses_rather_than_forgets():
    checker = TicketChecker(TOKEN, PUBLIC, lambda admin: "admin")
    checker.started -= 1
    checker._used = {f"jti-{i:012d}": time.time() + 60 for i in range(MAX_REMEMBERED)}
    with pytest.raises(TicketError) as err:
        checker.check(make_ticket())
    assert err.value.code == "rate_limited"


def test_clocks_a_few_seconds_apart_are_allowed():
    checker = TicketChecker(TOKEN, PUBLIC, lambda admin: "admin")
    checker.started -= 300
    assert checker.check(make_ticket(now=time.time() + 10)).role == "admin"
    assert checker.check(make_ticket(now=time.time() - 70)).role == "admin"


def test_the_display_name_is_cleaned_and_cut_short():
    checker = TicketChecker(TOKEN, PUBLIC, lambda admin: "admin")
    checker.started -= 1
    ident = checker.check(make_ticket(name="Jo\x1b[31m\n" + "x" * 100))
    assert ident.username == "Jo[31m" + "x" * 58
    assert "TOKEN" not in repr(checker) and TOKEN not in repr(checker)


async def test_only_json_from_radiates_own_page(client):
    r = await client.post(PATH, data={"ticket": make_ticket()})
    assert r.status == 401
    assert refusal(client)["attributes"]["error.type"] == "bad_request"
    r = await exchange(client, make_ticket(), headers={"Origin": "https://evil.example.com"})
    assert r.status == 401
    assert refusal(client)["attributes"]["error.type"] == "bad_request"
    r = await exchange(client, make_ticket(), headers={"Origin": PUBLIC})
    assert r.status == 200


# --- secrets never logged ------------------------------------------------------------------


async def test_no_ticket_or_token_is_ever_recorded(rt, caplog):
    caplog.set_level(logging.DEBUG)
    cfg, _ = parse_export({"otlp": {"endpoint": "http://collector.invalid"}})
    rt.otlp = OtlpExporter(cfg.otlp, rt.house_id, {})
    login = await service()
    login.ticket.started -= 1
    good = make_ticket()
    tickets = [good, make_ticket(token="wrong"), make_ticket(now=time.time() - 300)]
    async with TestClient(TestServer(create_app(rt, token=TOKEN, login=login))) as c:
        for t in [*tickets, good]:  # the good one twice: a replay
            await c.post(PATH, json={"ticket": t})
    login.security._flush(0.0, force=True)
    await rt.step()
    stored = json.dumps(login.security.query(limit=500))
    queued = json.dumps(list(rt.otlp.queues["logs"]))
    key = ticket_key(TOKEN).hex()
    for where in (stored, queued, caplog.text):
        assert TOKEN not in where and key not in where
        for t in tickets:
            # The signature alone would be enough to spot a leak.
            assert t not in where and t.split(".")[2] not in where


# --- set-up, framing and the login page's view --------------------------------------------


async def test_the_method_needs_the_api_token():
    with pytest.raises(AuthSetupError, match="RADIATE_TOKEN"):
        await create_auth(ha_config(), Accounts(Store(":memory:").db), token="")


async def test_off_without_the_section(rt):
    login = AuthService(AuthConfig(enabled=True), Accounts(Store(":memory:").db))
    async with TestClient(TestServer(create_app(rt, token=TOKEN, login=login))) as c:
        assert (await exchange(c, make_ticket())).status == 404
        r = await c.get("/api/v1/auth/config")
        assert "Content-Security-Policy" not in r.headers  # framing unchanged
        assert [m["id"] for m in (await r.json())["methods"]] == ["local"]


async def test_only_home_assistant_may_frame_radiate(client):
    for path in ("/api/v1/auth/config", "/api/v1/state", PATH):
        r = await client.get(path)
        assert r.headers["Content-Security-Policy"] == f"frame-ancestors 'self' {HASS}"
    assert "X-Frame-Options" not in r.headers


async def test_the_login_page_learns_home_assistants_origin(client):
    cfg = await (await client.get("/api/v1/auth/config")).json()
    assert {"id": "home_assistant", "origin": HASS} in cfg["methods"]
    assert {"id": "local"} in cfg["methods"]  # local users stay as the way in


async def test_a_local_user_with_the_same_name_is_someone_else(client):
    """`radiate users` changes end only local sessions, never Home Assistant ones."""
    r = await exchange(client, make_ticket(name="alex"))
    assert r.status == 200
    assert client.login.accounts.end_user_sessions("local", "alex", "user_removed") == 0
    assert (await client.get("/api/v1/state")).status == 200


# --- configuration ------------------------------------------------------------------------


def parse(raw: dict) -> tuple[AuthConfig, list[str]]:
    ctx = _Ctx()
    cfg = parse_auth(ctx, raw)
    return cfg, ctx.problems


def test_the_section_parses_with_defaults():
    cfg, problems = parse(
        {"enabled": True, "public_url": PUBLIC, "home_assistant": {"url": HASS + "/"}}
    )
    assert problems == []
    ha = cfg.home_assistant
    assert ha.url == HASS and ha.admin_role == "admin" and ha.user_role == "household"
    assert ha.session_hours == 12 and ha.role_for(True) == "admin"


def test_the_section_parses_roles_and_none():
    cfg, problems = parse(
        {
            "public_url": PUBLIC,
            "home_assistant": {
                "url": "HTTPS://Hass.Example.org",
                "admin_role": "household",
                "user_role": "None",
                "session_hours": 2,
            },
        }
    )
    assert problems == []
    ha = cfg.home_assistant
    assert ha.url == HASS and ha.role_for(True) == "household" and ha.role_for(False) is None
    assert ha.session_s == 7200


@pytest.mark.parametrize(
    ("raw", "problem"),
    [
        ({"home_assistant": {"url": HASS}}, "auth.public_url"),
        ({"public_url": PUBLIC, "home_assistant": {}}, "auth.home_assistant.url"),
        ({"public_url": PUBLIC, "home_assistant": {"url": "http://hass.lan"}}, "https"),
        ({"public_url": PUBLIC, "home_assistant": {"url": HASS + "/lovelace"}}, "query"),
        (
            {"public_url": PUBLIC, "home_assistant": {"url": HASS, "user_role": "guest"}},
            "auth.home_assistant.user_role",
        ),
        (
            {"public_url": PUBLIC, "home_assistant": {"url": HASS, "session_hours": 0}},
            "auth.home_assistant.session_hours",
        ),
        ({"public_url": PUBLIC, "home_assistant": {"url": HASS, "x": 1}}, "auth.home_assistant.x"),
    ],
)
def test_the_section_refuses_bad_values(raw, problem):
    _, problems = parse(raw)
    assert any(problem in p for p in problems), problems


def test_home_assistant_alone_counts_as_a_sign_in_method():
    _, problems = parse(
        {"enabled": True, "local": False, "public_url": PUBLIC, "home_assistant": {"url": HASS}}
    )
    assert problems == []
