# ADR-0009: Sign in from Home Assistant with a single-use ticket

- **Status:** Proposed
- **Date:** 2026-12-10
- **Deciders:** owner (sign in to Radiate with the Home Assistant login, no second password; Home Assistant admins become Radiate admins and everyone else household, configurable); details proposed by Claude
- **Evidence:** [ADR-0006](0006-user-login.md), [ADR-0008](0008-security-audit-log.md), [ADR-0003](0003-separate-home-assistant-integration.md), RFC 7519 (JWT), RFC 8725 (JWT best current practice), RFC 2104 (HMAC), the HTML standard's `postMessage` and CSP Level 3 `frame-ancestors`, OWASP's session management cheat sheet

## Context

Radiate's web UI can sit in Home Assistant's sidebar as a framed panel. With login on (ADR-0006), the frame shows Radiate's own sign-in page, so a household signs in twice: once to Home Assistant, once to Radiate. The owner wants the Home Assistant login to be enough.

Facts that shape the decision:

- Many households sign in to Home Assistant through an OIDC provider (for example UniFi Identity through `hass-oidc-auth`). Home Assistant swaps the provider's tokens for its own at login and keeps none of them, so Radiate can't reuse an OIDC token.
- Radiate's own OIDC sign-in can't finish inside the frame. Providers commonly send `X-Frame-Options: DENY` on their sign-in page, and the Home Assistant companion app has no other window to sign in from.
- The radiate-ha integration runs inside Home Assistant and already holds Radiate's API token. Home Assistant tells it which user opened a websocket connection, and whether that user is an admin. The browser can't change either.
- The frame and Home Assistant are on different origins. Anything that passes between them goes through the browser.
- Radiate's session cookie is `SameSite=Lax`. A browser sends it in a frame only when the frame and its parent page are on the same site (the same registrable domain, such as `radiate.example.org` inside `hass.example.org`).
- Home Assistant can be down while Radiate keeps heating the house. Nobody may be locked out of Radiate when that happens.

## Options

### A. Trust a header set by Home Assistant or a proxy

- **Pros:** almost nothing to build.
- **Cons:** the browser talks to Radiate directly, not through Home Assistant, so there is nothing to set the header. Anyone who can reach Radiate could forge it.

### B. Radiate asks Home Assistant who the browser is

The panel hands Radiate the browser's Home Assistant access token, and Radiate calls Home Assistant's API with it.

- **Pros:** no shared secret beyond what exists.
- **Cons:** a Home Assistant access token can do anything that user can do in Home Assistant, including unlock doors, and it would pass through Radiate's frame and server. Radiate would need to reach Home Assistant, which today it never does.

### C. radiate-ha issues a short-lived signed ticket that Radiate exchanges for a session

radiate-ha signs a statement, "this Home Assistant user, admin or not, for this Radiate, valid for 60 seconds", with a key it shares with Radiate. The panel passes it to the frame, which posts it to Radiate once.

- **Pros:** the ticket proves only who the user is, to one Radiate, for one minute, once. Radiate never needs to reach Home Assistant. The identity comes from Home Assistant's connection, not from anything the browser says.
- **Cons:** security-sensitive code on both sides, and a contract between two repositories.

## Decision

C. A new sign-in method, `home_assistant`, exchanges a ticket from radiate-ha for Radiate's normal session. This ADR is the contract radiate-ha follows. Local users, OIDC and SAML are unchanged, and local users stay on by default as the way in when Home Assistant is down.

### The ticket

A JSON Web Token (RFC 7519) in compact form, signed with HMAC-SHA256 (`alg: HS256`). JWT is what Home Assistant already uses for its own tokens (PyJWT ships with Home Assistant core), and Radiate already checks JWTs with joserfc for OIDC. Radiate accepts `HS256` and nothing else: no `none`, no other algorithm, whatever the header says (RFC 8725 section 3.1).

| Claim | Value |
|---|---|
| `iss` | `radiate-ha` |
| `aud` | Radiate's `auth.public_url`, exactly as configured, without a trailing slash |
| `sub` | The Home Assistant user's ID |
| `name` | The Home Assistant user's display name |
| `admin` | `true` if the user is a Home Assistant admin, else `false` (a JSON boolean) |
| `iat` | When issued, in whole seconds since the epoch |
| `exp` | `iat + 60` |
| `jti` | At least 128 random bits, base64url, from a cryptographic random source |

All are required. Radiate refuses a ticket that:

- is longer than 4096 characters, isn't a compact JWS, or names another algorithm;
- has a signature that doesn't check out;
- has an `iss` other than `radiate-ha`, or an `aud` other than its own `auth.public_url`;
- has expired, has `iat` in the future, or lives longer than 60 seconds (`exp - iat`). It allows 15 seconds of clock difference between the two machines;
- has a `jti` it has accepted before, or was issued before this Radiate process started;
- has a `sub` or `name` that is empty or not a string, or an `admin` that is not a boolean.

radiate-ha issues a ticket only for the user on the websocket connection that asks, never for a user named in the request, and refuses system users (`user.system_generated`) and connections with no user.

### The key

The signing key is derived from the API token both sides already hold:

```
key = HMAC-SHA256(key = API token as UTF-8, message = "radiate home-assistant sign-in ticket v1")
```

The 32-byte result is the HS256 key. Both sides compute it; neither stores it.

Why not a new dedicated secret: it would be one more thing for the owner to create and copy into two places, and it would protect nothing the token doesn't already guard. Whoever has the API token is already an admin through the API, so a key they could derive from it gives them no more than they have. Deriving rather than using the token itself means a ticket's MAC can't be mistaken for anything else signed with the token, and the token never becomes a JWT key directly. Changing the token changes the key, so tickets already issued stop working; sessions already started keep going.

The one difference: with the token, someone could mint a ticket that starts a session under any display name, so the security log would show that name. We accept this. The same person could already make any change through the API, and their real address is in the log either way.

So the `home_assistant` method needs `RADIATE_TOKEN` to be set. Radiate refuses to start with the method on and no token, and says why.

### Replay protection

Each accepted `jti` is kept in memory until its ticket's expiry plus the 15 seconds' leeway, then forgotten. A ticket seen again in that time is refused as `replayed`. A restart empties that memory, so Radiate also refuses any ticket issued before the process started; a ticket captured before a restart can't be used after it. If the clocks differ, a ticket issued in the first few seconds after a restart may be refused; the panel asks for a new one.

At most 10,000 tickets are remembered. When that is full, a new ticket is refused and logged as `rate_limited` rather than remembered less, so the cap can only make sign-in fail, never let a replay through. A home makes a few a day.

Comparison of signatures is constant-time (joserfc uses `hmac.compare_digest`).

### Handing the ticket to the frame

The ticket never appears in a URL or a cookie set by Home Assistant, and neither Radiate nor radiate-ha logs it. It goes from radiate-ha to the panel over Home Assistant's websocket, then from the panel to the frame with `postMessage`, then from the frame to Radiate in a POST body. One exception: Home Assistant's own websocket debug logger (`homeassistant.components.websocket_api`, off by default) records every message it sends, the ticket reply included, so leave it off on a shared system. A ticket found there is single-use and expires within 60 seconds.

1. The panel frames Radiate's address (`auth.public_url`). Radiate's page finds no session and goes to its login page.
2. The login page, inside a frame and with the `home_assistant` method on, posts `{"type": "radiate-ticket-request", "v": 1}` to `window.parent`, with the target origin set to `auth.home_assistant.url`. A page on any other origin framing Radiate gets nothing.
3. The panel accepts the request only if `event.source` is its own frame's window and `event.origin` is Radiate's origin. It asks radiate-ha for a ticket over the websocket and posts `{"type": "radiate-ticket", "v": 1, "ticket": "<ticket>"}` back to the frame, with the target origin set to Radiate's origin. The panel asks for a fresh ticket for every request and never stores one.
4. The login page accepts the reply only if `event.source` is `window.parent` and `event.origin` is exactly `auth.home_assistant.url`. It sends `POST /api/v1/auth/home-assistant` with `Content-Type: application/json` and the body `{"ticket": "<ticket>"}`.
5. Radiate checks the ticket, starts a session (the `radiate_session` cookie, as for any other sign-in), and answers `{"user": "<name>", "role": "<role>"}`. The page goes to the house.

If no ticket arrives within 5 seconds, or Radiate refuses it, the login page shows its usual methods, so a local admin can still sign in inside the frame.

`POST /api/v1/auth/home-assistant`, like the password login, takes JSON only and refuses an `Origin` header that isn't Radiate's own, so a cross-site page can't submit one. Every refusal answers 401 `{"error": "invalid"}`, whatever the reason; the reason goes to the security log only. The route is 404 when the method is off.

### Framing

With `auth.home_assistant` set, Radiate sends `Content-Security-Policy: frame-ancestors 'self' <auth.home_assistant.url>` on every response, so only Home Assistant (and Radiate itself) may frame it. It sends no `X-Frame-Options`: that header can't name an allowed origin, and browsers that understand `frame-ancestors` ignore it. Without `auth.home_assistant`, Radiate sends neither header, as before, so an existing framed set-up keeps working.

The session cookie stays `SameSite=Lax`. It is sent in the frame only when Radiate and Home Assistant are on the same site, as in the owner's set-up. A Radiate on another site would need `SameSite=None` and partitioned cookies, which this ADR doesn't add (see "Revisit if").

### Roles

`auth.home_assistant.admin_role` (default `admin`) is the role for a Home Assistant admin; `auth.home_assistant.user_role` (default `household`) is the role for everyone else. Either can be `admin`, `household`, `viewer` or `none`; `none` refuses that group, logged as `not_permitted`. Home Assistant decides who is an admin, so a provider's groups that make someone a Home Assistant admin now also make them a Radiate admin.

The role is set at each sign-in from the ticket. A change in Home Assistant takes effect at the next sign-in.

### Sessions

A session started from a ticket is a normal session with method `home_assistant`, the display name as its username, and a shorter life: `auth.home_assistant.session_hours`, 12 by default (1 to 720). The panel gets a new ticket whenever the session has ended, so a short session costs the user nothing, and someone removed or demoted in Home Assistant loses Radiate access within that time. `idle_days` still applies. Sessions are kept per method, so a local user with the same name as a Home Assistant user is a different person: `radiate users` changes end only local sessions.

### Security log

The same events as every other sign-in (ADR-0008), with `radiate.auth.method: home_assistant`:

- `radiate.security.login`: `Signed in: <name> (<role>, home_assistant)`, with `user.name` (the display name), `user.id` (the Home Assistant user ID), `user.roles`, `client.address` and `user_agent.original`.
- `radiate.security.login.failed`, with `error.type`: `bad_request` (not JSON, no ticket, another origin), `bad_signature` (malformed, wrong algorithm or wrong signature), `wrong_issuer`, `wrong_audience`, `expired`, `bad_claims` (a claim missing or of the wrong type, `iat` in the future, or a lifetime over 60 seconds), `replayed` (a `jti` seen before, or issued before this start), `no_user` (no `sub` or `name`), `not_permitted` (the role is `none`) or `rate_limited` (10,000 unexpired tickets already remembered). Only once the signature has checked out does the record name the user; a forged ticket's claims are never recorded.
- `radiate.security.login.config` lists `home_assistant` among the methods at each start.

The ticket, the token and the derived key are never recorded, in the security log, the process log or an exception's text. Tests sign in and fail with tickets, then search the table, the export queue and the process log for each ticket.

### When Home Assistant is unreachable

Radiate never calls Home Assistant, so nothing in Radiate waits on it or fails because of it. With Home Assistant down there is no panel and no new ticket, and:

- sessions already started keep working until they end;
- Radiate's own address still shows the login page with its other methods. Local users are on by default (`auth.local`), and `radiate users add` can add an admin at any time. The owner keeps at least one local admin as the way in;
- the API token is unaffected.

### Configuration

```yaml
auth:
  enabled: true
  public_url: https://radiate.example.org   # required: the ticket's audience
  local: true                               # keep: the way in without Home Assistant
  home_assistant:
    url: https://hass.example.org           # Home Assistant's address; may frame Radiate
    admin_role: admin                       # admin, household, viewer or none
    user_role: household                    # admin, household, viewer or none
    session_hours: 12
```

`url` must be an https origin (http only for localhost), with no path, query or fragment.

## Consequences

- New `src/radiate/server/auth/ticket.py` (checking tickets and remembering used ones) and a route in `routes.py`; `radiate.config.auth` gains `HomeAssistantConfig`; `create_auth` takes the API token.
- The web UI's login page gains the frame handshake. The main app is unchanged: it already sends an unsigned-in visitor to the login page.
- The telemetry schema gains `home_assistant` as a `radiate.auth.method` and `user.id` on sign-in events.
- radiate-ha gains a websocket command that issues tickets and a panel that frames Radiate and hands tickets on (its own repository, following this ADR). Changing any part of the ticket's format or the message types needs a change on both sides; `v: 1` in the messages and `v1` in the key's label let a later version run alongside.
- The spec (8.1), configuration, deployment, glossary and implementation status describe the method.
- Radiate's security now also rests on Home Assistant's: anyone who can sign in to Home Assistant gets the Radiate role `user_role` says. Set it to `none` or `viewer` if that is too much.

## Revisit if

- Radiate and Home Assistant need to be on different sites, which would need `SameSite=None; Secure; Partitioned` cookies for sessions started in a frame.
- Someone needs roles finer than admin or not, such as from Home Assistant groups, which radiate-ha would then put in the ticket.
- Revoking one Home Assistant user's Radiate session at once, rather than within `session_hours`, matters.
- The API token is replaced by per-client credentials, which would give radiate-ha a key of its own.
