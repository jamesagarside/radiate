"""Sign-in tickets from radiate-ha (ADR-0009).

radiate-ha signs a short JWT for the Home Assistant user who opened the panel; the
panel hands it to Radiate's login page, which posts it here once. This module checks
one: HS256 only, under a key derived from the API token, for this Radiate, at most 60
seconds old and never seen before. Nothing here logs or keeps a ticket: only its `jti`,
until it would have expired anyway.
"""

from __future__ import annotations

import hashlib
import hmac
import time
from collections.abc import Callable
from dataclasses import dataclass

ISSUER = "radiate-ha"
ALGORITHM = "HS256"
KEY_LABEL = b"radiate home-assistant sign-in ticket v1"
LIFETIME_S = 60
LEEWAY_S = 15
MAX_LENGTH = 4096
MAX_REMEMBERED = 10_000
NAME_LENGTH = 64


def ticket_key(token: str) -> bytes:
    """The HS256 key both sides derive from the API token. Never stored or logged."""
    return hmac.new(token.encode("utf-8"), KEY_LABEL, hashlib.sha256).digest()


class TicketError(Exception):
    """A refused ticket. `code` is the security log's error.type; `user` and
    `subject` are set only once the signature has checked out."""

    def __init__(
        self, message: str, code: str, user: str | None = None, subject: str | None = None
    ):
        super().__init__(message)
        self.code = code
        self.user = user
        self.subject = subject


@dataclass(frozen=True, slots=True)
class TicketIdentity:
    """Who a ticket names: the display name, the Home Assistant user ID, the role."""

    username: str
    subject: str
    role: str


def _display_name(value: str) -> str:
    """The display name, without control characters and cut short, as it goes into
    sessions, the security log and the web UI."""
    cleaned = "".join(ch for ch in value if ch.isprintable()).strip()
    return cleaned[:NAME_LENGTH]


class TicketChecker:
    """Checks tickets and remembers each accepted `jti` until it can no longer be used.

    `audience` is `auth.public_url`; `role_for(admin)` maps the ticket's admin flag to a
    role, or None to refuse. `clock` is wall time, as tickets come from another machine.
    Tickets issued before `started` are refused, so a restart, which forgets what was
    used, can't let one through twice.
    """

    def __init__(
        self,
        token: str,
        audience: str,
        role_for: Callable[[bool], str | None],
        clock: Callable[[], float] = time.time,
    ):
        from joserfc.jwk import OctKey

        self._key = OctKey.import_key(ticket_key(token))
        self.audience = audience
        self.role_for = role_for
        self.clock = clock
        self.started = clock()
        self._used: dict[str, float] = {}  # jti -> forget after

    def __repr__(self) -> str:
        return f"TicketChecker(audience={self.audience!r})"

    def _forget_old(self, now: float) -> None:
        for jti in [j for j, until in self._used.items() if now >= until]:
            del self._used[jti]

    def check(self, ticket: object) -> TicketIdentity:
        """The identity in a valid, unused ticket, which is then used up. Raises
        TicketError with the reason otherwise."""
        from joserfc import jwt
        from joserfc.errors import JoseError

        if not isinstance(ticket, str) or not ticket:
            raise TicketError("no ticket", "bad_request")
        if len(ticket) > MAX_LENGTH or ticket.count(".") != 2:
            raise TicketError("not a compact JWS", "bad_signature")
        try:
            token = jwt.decode(ticket, self._key, algorithms=[ALGORITHM])
        except (JoseError, ValueError, TypeError) as err:
            raise TicketError(f"signature refused: {type(err).__name__}", "bad_signature") from err
        if token.header.get("alg") != ALGORITHM:
            raise TicketError("not HS256", "bad_signature")
        claims = token.claims
        now = self.clock()

        # The signature checked out, so the claims are radiate-ha's: name the user in
        # refusals from here on.
        sub, name = claims.get("sub"), claims.get("name")
        subject = sub if isinstance(sub, str) and sub else None
        user = _display_name(name) if isinstance(name, str) else None

        def refuse(message: str, code: str) -> TicketError:
            return TicketError(message, code, user or None, subject)

        if claims.get("iss") != ISSUER:
            raise refuse("issuer is not radiate-ha", "wrong_issuer")
        if claims.get("aud") != self.audience:
            raise refuse("audience is not this Radiate", "wrong_audience")
        iat, exp, jti = claims.get("iat"), claims.get("exp"), claims.get("jti")
        for label, value in (("iat", iat), ("exp", exp)):
            if not isinstance(value, int) or isinstance(value, bool):
                raise refuse(f"{label} missing or not whole seconds", "bad_claims")
        if not isinstance(jti, str) or not 16 <= len(jti) <= 128:
            raise refuse("jti missing or the wrong length", "bad_claims")
        if not isinstance(claims.get("admin"), bool):
            raise refuse("admin missing or not a boolean", "bad_claims")
        if now >= exp + LEEWAY_S:
            raise refuse("expired", "expired")
        if iat > now + LEEWAY_S:
            raise refuse("issued in the future", "bad_claims")
        if exp - iat > LIFETIME_S or exp < iat:
            raise refuse(f"lives longer than {LIFETIME_S} s", "bad_claims")
        if subject is None or not user:
            raise refuse("no user id or display name", "no_user")
        if iat < int(self.started):
            # Issued before this start: whether it was used then is forgotten.
            raise refuse("issued before Radiate started", "replayed")
        self._forget_old(now)
        if jti in self._used:
            raise refuse("ticket used already", "replayed")
        if len(self._used) >= MAX_REMEMBERED:
            raise refuse("too many unexpired tickets to remember", "rate_limited")
        role = self.role_for(claims["admin"])
        if role is None:
            kind = "Home Assistant admins" if claims["admin"] else "Home Assistant users"
            raise refuse(f"{kind} may not sign in", "not_permitted")
        # Used up even if starting the session fails after this.
        self._used[jti] = exp + LEEWAY_S
        return TicketIdentity(username=user, subject=subject, role=role)
