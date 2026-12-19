"""`${NAME}` in the house file, filled in from the environment.

Only text read from the house file (or the `--auth-config` file) is filled in, so secrets
can stay out of it. A setting from the web UI or the API is taken as written: it is
wrapped in `AsWritten` when it is laid over the house file. A value that was filled in
never appears in a message: `Hider` puts the variable's name in its place.
"""

from __future__ import annotations

import copy
import logging
import re
from collections.abc import Callable, Iterator, Mapping
from dataclasses import dataclass
from typing import Any

NAME = re.compile(r"\$\{([A-Z0-9_]+)\}")

# Values shorter than this are left in free text such as a log line, where hiding every
# "1" would garble it. A problem at the setting itself hides a value of any length.
HIDE_FROM_LENGTH = 4
# Shorter than this a value is found only as a whole word and in the same case, so that other
# text stays readable. From this length on it is found anywhere, in any case.
ANYWHERE_FROM_LENGTH = 8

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


# Where a short value can start and end in text: not in the middle of a word. An escape such as
# `%3D` or `\\n` ends in a letter or a digit, and isn't part of the word after it.
_BEFORE = r"(?:(?<!\w)|(?<=%[0-9A-Fa-f]{2})|(?<=\\[abfnrtv]))"
_AFTER = r"(?!\w)"
# A short value that is a word, such as a user called `radiate`, is hidden only where the text
# shows it as a value: in quotes, after `=`, or in an address. Elsewhere it is prose, or part
# of a name such as `radiate.server`.
_END = r"(?![\w-]|\.\w)"
_SHOWN = (
    ("(?<=')", "(?=')"),
    ('(?<=")', '(?=")'),
    ("(?:(?<==)|(?<=//)|(?<=@))", _END),
    ("(?<=:)", "(?=@)"),
)


class Hider:
    """Keeps the values a house file took from the environment out of text."""

    def __init__(self, raw: Any, env: Mapping[str, str]) -> None:
        texts = list(_texts(raw))
        self.taken = [(path, names(text)) for path, text in texts]  # (path, variable names)
        self._keys = {str(k).lower() for k in _keys(raw)}
        forms: dict[str, str] = {}  # what to look for -> what to put in its place
        for _, text in texts:
            # A text that is more than one variable is hidden whole as well, as `x${NAME}y`
            # leaves the value in the middle of a word.
            for part in (text, *(f"${{{n}}}" for n in names(text))):
                value = NAME.sub(lambda m: env.get(m.group(1), ""), part)
                for form in (value, value.strip(), value.strip().rstrip("/"), repr(value)[1:-1]):
                    if len(form) >= HIDE_FROM_LENGTH and not NAME.fullmatch(form):
                        forms[form] = part
        # What stays: a `${NAME}` already in the text, and the path of a setting, such as
        # `mqtt.host` when the host is called `mqtt`.
        key = "|".join(map(re.escape, sorted(self._keys, key=len, reverse=True)))
        self._stays = re.compile(
            rf"{NAME.pattern}|(?<![\w.])(?:{key})(?:\[\d+\])*(?:\.(?:{key})(?:\[\d+\])*)+(?![\w.])"
        )
        self._all = [(re.compile(_token(form)), part) for form, part in forms.items()]
        self._long = [
            (pattern, part)
            for (pattern, part), form in zip(self._all, forms, strict=True)
            if len(form) >= ANYWHERE_FROM_LENGTH
        ]

    @classmethod
    def of(cls, raw: Any, env: Mapping[str, str]) -> Hider:
        """For the house file `raw`, as read."""
        return cls(raw, env)

    def text(self, text: str) -> str:
        """`text` with each value replaced by its variable's name. A long value counts
        anywhere, and a short one where it stands as a whole word, so that `1883` doesn't
        change `118830`. A short one of letters only counts where it is shown as a value."""
        return self._hide(self._all, text)

    def long(self, text: str) -> str:
        """`text` with only the long values replaced, for names that are to stay readable."""
        return self._hide(self._long, text)

    def _hide(self, values: list[tuple[re.Pattern, str]], text: str) -> str:
        found = []
        for pattern, part in values:
            m = pattern.search(text)
            while m is not None:
                found.append((m.start(), m.end(), part))
                m = pattern.search(text, m.start() + 1)
        if not found:
            return text
        stays = [m.span() for m in self._stays.finditer(text)]
        out, done, last = [], 0, None
        for start, end, part in sorted(found, key=lambda f: (f[0], -f[1])):
            # One within another that is hidden, or within what stays, needs nothing. Of two
            # that overlap both are named, and nothing of either is left.
            if end <= done or any(a <= start and end <= b for a, b in stays):
                continue
            if start >= done:
                out.append(text[done:start])
                last = None
            if part != last:
                out.append(part)
            done, last = end, part
        return "".join([*out, text[done:]])

    def problem(self, text: str) -> str:
        """A parser's problem, "path: message". One about a setting that takes a variable
        can repeat a part of its value, so it keeps only a message that repeats nothing."""
        path, sep, message = text.partition(": ")
        if not sep:
            return self.text(text)
        about = [
            n for p, found in self.taken if _within(p, path) or _within(path, p) for n in found
        ]
        if about and not _REPEATS_NOTHING.match(message):
            used = ", ".join(f"${{{n}}}" for n in dict.fromkeys(about))
            message = f"not valid with the value of {used}"
        # The names of settings are never values, though an ID in the path can be.
        path = "".join(
            p if p.lower() in self._keys else self.text(p) for p in re.split(r"([.\[\]])", path)
        )
        return f"{self.long(path)}: {self.text(message)}"


def _token(form: str) -> str:
    """A pattern for a value, percent-encoded or not: a long one anywhere, and a short one as a
    whole word. A host name can come back in the other case, so a long one is found in either."""
    pattern = "".join(map(_character, form))
    if len(form) >= ANYWHERE_FROM_LENGTH:
        return f"(?i:{pattern})"
    if form.isalpha():
        return "|".join(f"{before}{pattern}{after}" for before, after in _SHOWN)
    start = _BEFORE if re.match(r"\w", form[0]) else ""
    return start + pattern + (_AFTER if re.match(r"\w", form[-1]) else "")


def _character(c: str) -> str:
    """A pattern for one character, as it is or as it stands in a URL."""
    if c.isascii() and c.isalnum():
        return c
    coded = "".join(f"%{b:02X}" for b in c.encode(errors="surrogateescape"))
    return f"(?:{re.escape(c)}|(?i:{coded}){r'|\+' if c == ' ' else ''})"


def _keys(raw: Any) -> Iterator[Any]:
    """The names of the settings in a house file."""
    for v in raw.values() if isinstance(raw, dict) else raw if isinstance(raw, list) else ():
        yield from _keys(v)
    if isinstance(raw, dict):
        yield from raw


class HidingFormatter(logging.Formatter):
    """Another formatter's log lines without the values. Long ones are hidden in the
    whole line. Short ones are hidden in the message and in an exception's text: the logger's
    name and the files of a traceback stay readable."""

    def __init__(self, inner: logging.Formatter, hider: Hider) -> None:
        super().__init__()
        self.inner, self.hider = inner, hider

    def format(self, record: logging.LogRecord) -> str:
        said = copy.copy(record)
        said.msg, said.args = self.hider.text(record.getMessage()), None
        text = record.exc_text
        if record.exc_info and not text:
            text = self.inner.formatException(record.exc_info)
        if text:
            said.exc_text = "\n".join(
                line if line.lstrip(" |").startswith('File "') else self.hider.text(line)
                for line in text.split("\n")
            )
        if record.stack_info:
            said.stack_info = self.hider.text(record.stack_info)
        return self.hider.long(self.inner.format(said))
