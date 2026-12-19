"""`${NAME}` in the house file, filled in from the environment.

Only text read from the house file (or the `--auth-config` file) is filled in, so secrets
can stay out of it. A setting from the web UI or the API is taken as written: it is
wrapped in `AsWritten` when it is laid over the house file. A value that was filled in
never appears in a message: `Hider` puts the variable's name in its place.
"""

from __future__ import annotations

import logging
import re
from collections.abc import Callable, Iterator, Mapping
from dataclasses import dataclass
from typing import Any

NAME = re.compile(r"\$\{([A-Z0-9_]+)\}")

# Values shorter than this are left in free text such as a log line, where hiding every
# "1" would garble it. A problem at the setting itself hides a value of any length.
HIDE_FROM_LENGTH = 4

# Problems that say what a setting takes and repeat nothing it holds.
_REPEATS_NOTHING = re.compile(
    r"(must |required|expected |unknown key|environment variable |[a-z0-9_]+: actuate is true)"
)


@dataclass(frozen=True)
class AsWritten:
    """A value that does not come from the house file, so nothing in it is filled in."""

    value: Any


def names(value: Any) -> list[str]:
    """The environment variables a house-file value takes, such as `${MQTT_PASSWORD}`."""
    return NAME.findall(value) if isinstance(value, str) else []


def fill_in(
    value: Any, env: Mapping[str, str], err: Callable[[str, str], None], path: str = ""
) -> Any:
    """`value` with each `${NAME}` filled in. `err(path, message)` takes the problems."""
    if isinstance(value, AsWritten):
        return value.value
    if isinstance(value, dict):
        return {
            k: fill_in(v, env, err, f"{path}.{k}" if path else str(k)) for k, v in value.items()
        }
    if isinstance(value, list):
        return [fill_in(v, env, err, f"{path}[{i}]") for i, v in enumerate(value)]
    if isinstance(value, str):

        def one(m: re.Match) -> str:
            if m.group(1) not in env:
                err(path, f"environment variable {m.group(1)} is not set")
                return ""
            return env[m.group(1)]

        return NAME.sub(one, value)
    return value


def _texts(value: Any, path: str = "") -> Iterator[tuple[str, str]]:
    """Each text in a house file that takes a variable, with its path."""
    if isinstance(value, dict):
        for k, v in value.items():
            yield from _texts(v, f"{path}.{k}" if path else str(k))
    elif isinstance(value, list):
        for i, v in enumerate(value):
            yield from _texts(v, f"{path}[{i}]")
    elif names(value):
        yield path, value


def _within(path: str, parent: str) -> bool:
    return path == parent or path.startswith((f"{parent}.", f"{parent}["))


class Hider:
    """Keeps the values a house file took from the environment out of text."""

    def __init__(self, taken: list[tuple[str, list[str]]], values: dict[str, str]) -> None:
        self.taken = taken  # (path, variable names)
        forms = {
            form: name
            for name, value in values.items()
            for form in (value, value.strip(), value.strip().rstrip("/"), repr(value)[1:-1])
            if len(form) >= HIDE_FROM_LENGTH
        }
        self._forms = {form.lower(): name for form, name in forms.items()}
        # The longest first, so one value inside another leaves nothing behind.
        longest = sorted(self._forms, key=len, reverse=True)
        self._any = re.compile("|".join(map(re.escape, longest)), re.IGNORECASE)

    @classmethod
    def of(cls, raw: Any, env: Mapping[str, str]) -> Hider:
        """For the house file `raw`, as read."""
        taken = [(path, names(text)) for path, text in _texts(raw)]
        return cls(taken, {n: env[n] for _, found in taken for n in found if n in env})

    def text(self, text: str) -> str:
        """`text` with each value replaced by its variable's name."""
        if not self._forms:
            return text
        return self._any.sub(lambda m: f"${{{self._forms[m.group().lower()]}}}", text)

    def problem(self, text: str) -> str:
        """A parser's problem, "path: message". One about a setting that takes a variable
        can repeat a part of its value, so it keeps only a message that repeats nothing."""
        path, sep, message = text.partition(": ")
        about = [
            n for p, found in self.taken if _within(p, path) or _within(path, p) for n in found
        ]
        if sep and about and not _REPEATS_NOTHING.match(message):
            used = ", ".join(f"${{{n}}}" for n in dict.fromkeys(about))
            text = f"{path}: not valid with the value of {used}"
        return self.text(text)


class HidingFormatter(logging.Formatter):
    """Another formatter's log lines, tracebacks included, without the values."""

    def __init__(self, inner: logging.Formatter, hider: Hider) -> None:
        super().__init__()
        self.inner, self.hider = inner, hider

    def format(self, record: logging.LogRecord) -> str:
        return self.hider.text(self.inner.format(record))
