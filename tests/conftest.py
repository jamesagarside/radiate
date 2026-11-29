"""Close every SQLite connection a test opens.

Tests open stores directly (`Store(...)`), and through code they can't reach: the demo
runtime's history and the in-memory security log. The server and CLI close theirs on
shutdown, so tests are the only place a connection is left for the garbage collector,
which warns about each one (ResourceWarning). Each connection is closed when the test
or module that opened it ends, so a module-scoped fixture keeps its store for the
module's tests.
"""

import sqlite3

import pytest

_owners: list[list[sqlite3.Connection]] = []


@pytest.fixture(scope="session", autouse=True)
def _track_sqlite():
    real = sqlite3.connect

    def connect(*args, **kwargs):
        conn = real(*args, **kwargs)
        if _owners:
            _owners[-1].append(conn)
        return conn

    sqlite3.connect = connect
    yield
    sqlite3.connect = real


def _close_when_done():
    opened: list[sqlite3.Connection] = []
    _owners.append(opened)
    yield
    _owners.remove(opened)
    for conn in opened:
        conn.close()


@pytest.fixture(scope="module", autouse=True)
def _close_module_sqlite():
    yield from _close_when_done()


@pytest.fixture(autouse=True)
def _close_test_sqlite():
    yield from _close_when_done()
