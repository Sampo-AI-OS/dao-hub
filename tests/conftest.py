# tests/conftest.py
import os

# Must be set BEFORE any project module is imported (Settings() runs at import time)
os.environ.setdefault("JWT_SECRET", "test-secret-for-ci-only-not-real")
# DATABASE_URL and REDIS_URL have safe defaults in config.py — no override needed for import

import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine, StaticPool
from sqlalchemy.orm import sessionmaker

# Use in-memory SQLite for tests — StaticPool keeps a single shared connection
# so all sessions see the same in-memory database that create_tables populated.
TEST_DB_URL = "sqlite:///:memory:"

from database import Base, get_db
import models  # register all ORM models

_engine = create_engine(
    TEST_DB_URL,
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
_TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=_engine)


@pytest.fixture(scope="session", autouse=True)
def create_tables():
    Base.metadata.create_all(bind=_engine)
    yield
    Base.metadata.drop_all(bind=_engine)


@pytest.fixture()
def db():
    session = _TestingSessionLocal()
    try:
        yield session
    finally:
        session.rollback()
        session.close()


def _override_get_db():
    session = _TestingSessionLocal()
    try:
        yield session
    finally:
        session.close()


@pytest.fixture()
def client(monkeypatch):
    # Provide a minimal JWT_SECRET so Settings can load without a real .env
    monkeypatch.setenv("JWT_SECRET", "test-secret-for-ci")

    from main import app
    app.dependency_overrides[get_db] = _override_get_db

    # Patch Base.metadata DDL so lifespan's create_all/drop_all don't connect to PostgreSQL
    import database
    monkeypatch.setattr(database.Base.metadata, "create_all", lambda *a, **kw: None)
    monkeypatch.setattr(database.Base.metadata, "drop_all", lambda *a, **kw: None)

    # Disable scheduler in tests
    import tasks
    monkeypatch.setattr(tasks, "start_scheduler", lambda: None)
    monkeypatch.setattr(tasks, "stop_scheduler", lambda: None)

    # Disable Redis calls
    import database
    monkeypatch.setattr(database.redis_client, "delete", lambda *a, **kw: None)
    monkeypatch.setattr(database.redis_client, "publish", lambda *a, **kw: None)
    monkeypatch.setattr(database.redis_client, "get", lambda *a, **kw: None)
    monkeypatch.setattr(database.redis_client, "setex", lambda *a, **kw: None)
    monkeypatch.setattr(database.redis_client, "ping", lambda: True)

    with TestClient(app, raise_server_exceptions=True) as c:
        yield c
    app.dependency_overrides.clear()


def _register_and_login(client, username: str, role: str = "observer") -> str:
    """Helper: register a user and return a JWT access token."""
    client.post("/api/v1/auth/register", json={
        "username": username,
        "email": f"{username}@example.com",
        "password": "TestPass123!",
        "role": role,
    })
    resp = client.post("/api/v1/auth/token", data={
        "username": username,
        "password": "TestPass123!",
    })
    assert resp.status_code == 200, resp.text
    return resp.json()["access_token"]


@pytest.fixture()
def admin_token(client):
    return _register_and_login(client, "testadmin", "admin")


@pytest.fixture()
def governor_token(client):
    return _register_and_login(client, "testgov", "governor")


@pytest.fixture()
def observer_token(client):
    return _register_and_login(client, "testobs", "observer")
