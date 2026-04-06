# tests/test_proposals.py
from datetime import datetime, timezone, timedelta


def _auth(token):
    return {"Authorization": f"Bearer {token}"}


def _future_deadline(days=7):
    dt = datetime.now(timezone.utc) + timedelta(days=days)
    return dt.isoformat()


def test_governor_can_create_proposal(client, governor_token):
    resp = client.post("/api/v1/proposals", json={
        "title": "Increase quorum",
        "description": "Raise minimum quorum from 3 to 5",
        "quorum_threshold": 3,
        "voting_deadline": _future_deadline(),
    }, headers=_auth(governor_token))
    assert resp.status_code == 201
    data = resp.json()
    assert data["title"] == "Increase quorum"
    assert data["status"] == "open"


def test_observer_cannot_create_proposal(client, observer_token):
    resp = client.post("/api/v1/proposals", json={
        "title": "Observer proposal",
        "quorum_threshold": 1,
        "voting_deadline": _future_deadline(),
    }, headers=_auth(observer_token))
    assert resp.status_code == 403


def test_vote_on_proposal(client, governor_token, admin_token):
    # Create proposal as governor
    resp = client.post("/api/v1/proposals", json={
        "title": "Vote test",
        "quorum_threshold": 2,
        "voting_deadline": _future_deadline(),
    }, headers=_auth(governor_token))
    proposal_id = resp.json()["id"]

    # Governor votes for
    resp = client.post(f"/api/v1/proposals/{proposal_id}/vote",
                       json={"choice": "for"}, headers=_auth(governor_token))
    assert resp.status_code == 201

    # Admin votes for
    resp = client.post(f"/api/v1/proposals/{proposal_id}/vote",
                       json={"choice": "for"}, headers=_auth(admin_token))
    assert resp.status_code == 201

    # Check tally
    resp = client.get(f"/api/v1/proposals/{proposal_id}", headers=_auth(governor_token))
    data = resp.json()
    assert data["votes_for"] == 2


def test_double_vote_rejected(client, governor_token):
    resp = client.post("/api/v1/proposals", json={
        "title": "Double vote test",
        "quorum_threshold": 1,
        "voting_deadline": _future_deadline(),
    }, headers=_auth(governor_token))
    proposal_id = resp.json()["id"]

    client.post(f"/api/v1/proposals/{proposal_id}/vote",
                json={"choice": "for"}, headers=_auth(governor_token))
    resp = client.post(f"/api/v1/proposals/{proposal_id}/vote",
                       json={"choice": "against"}, headers=_auth(governor_token))
    assert resp.status_code == 409


def test_list_proposals(client, governor_token):
    resp = client.get("/api/v1/proposals", headers=_auth(governor_token))
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)
