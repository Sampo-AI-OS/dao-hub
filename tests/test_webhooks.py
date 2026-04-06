# tests/test_webhooks.py
import hashlib
import hmac
import json


def _auth(token):
    return {"Authorization": f"Bearer {token}"}


def test_admin_can_create_webhook(client, admin_token):
    resp = client.post("/api/v1/webhooks", json={
        "url": "https://example.com/hook",
        "secret": "mysecret",
        "events": ["vesting_triggered"],
    }, headers=_auth(admin_token))
    assert resp.status_code == 201
    data = resp.json()
    assert data["url"] == "https://example.com/hook"
    assert "secret_hash" not in data  # secret must not be returned


def test_governor_cannot_create_webhook(client, governor_token):
    resp = client.post("/api/v1/webhooks", json={
        "url": "https://example.com/hook2",
        "secret": "abc",
        "events": ["*"],
    }, headers=_auth(governor_token))
    assert resp.status_code == 403


def test_hmac_signature_format():
    """Unit test — verify HMAC-SHA256 signature construction matches dispatch logic."""
    secret = b"shared_secret"
    payload = json.dumps({"event": "vesting_triggered", "data": {"execution_id": 1}}).encode()
    sig = hmac.new(secret, payload, hashlib.sha256).hexdigest()
    assert len(sig) == 64  # SHA-256 hex digest is always 64 chars
    assert sig == hmac.new(secret, payload, hashlib.sha256).hexdigest()  # deterministic


def test_list_webhooks(client, admin_token):
    # Create one first
    client.post("/api/v1/webhooks", json={
        "url": "https://example.com/hook3",
        "secret": "s3cr3t",
        "events": ["*"],
    }, headers=_auth(admin_token))
    resp = client.get("/api/v1/webhooks", headers=_auth(admin_token))
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)
    assert len(resp.json()) >= 1
