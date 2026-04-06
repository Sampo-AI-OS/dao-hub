# tests/test_auth.py
from tests.conftest import _register_and_login


def test_register_success(client):
    resp = client.post("/api/v1/auth/register", json={
        "username": "newuser",
        "email": "newuser@example.com",
        "password": "StrongPass1!",
        "role": "observer",
    })
    assert resp.status_code == 201
    data = resp.json()
    assert data["username"] == "newuser"
    assert "hashed_password" not in data


def test_register_duplicate(client):
    payload = {"username": "dup", "email": "dup@example.com", "password": "P@ss1234", "role": "observer"}
    client.post("/api/v1/auth/register", json=payload)
    resp = client.post("/api/v1/auth/register", json=payload)
    assert resp.status_code == 409


def test_login_success(client):
    _register_and_login(client, "loginuser", "observer")  # side-effect: user exists
    resp = client.post("/api/v1/auth/token", data={"username": "loginuser", "password": "TestPass123!"})
    assert resp.status_code == 200
    assert "access_token" in resp.json()


def test_login_wrong_password(client):
    resp = client.post("/api/v1/auth/token", data={"username": "loginuser", "password": "WrongPass!"})
    assert resp.status_code == 401


def test_protected_endpoint_without_token(client):
    resp = client.get("/api/v1/metrics")
    assert resp.status_code == 401


def test_protected_endpoint_with_token(client, observer_token):
    resp = client.get("/api/v1/metrics", headers={"Authorization": f"Bearer {observer_token}"})
    assert resp.status_code == 200
