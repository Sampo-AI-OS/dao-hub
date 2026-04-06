# tests/test_metrics.py


def _auth(token):
    return {"Authorization": f"Bearer {token}"}


def test_create_metric(client, governor_token):
    resp = client.post("/api/v1/metrics", json={
        "dimension": "TVL",
        "value": "1000000.50",
    }, headers=_auth(governor_token))
    assert resp.status_code == 201
    data = resp.json()
    assert data["dimension"] == "TVL"
    assert "id" in data


def test_create_metric_invalid_dimension(client, governor_token):
    resp = client.post("/api/v1/metrics", json={
        "dimension": "InvalidDim",
        "value": "100",
    }, headers=_auth(governor_token))
    assert resp.status_code == 422


def test_list_metrics(client, governor_token, observer_token):
    # Create a metric first
    client.post("/api/v1/metrics", json={"dimension": "Staking", "value": "500"}, headers=_auth(governor_token))
    resp = client.get("/api/v1/metrics", headers=_auth(observer_token))
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)
    assert len(resp.json()) >= 1


def test_observer_cannot_create_metric(client, observer_token):
    resp = client.post("/api/v1/metrics", json={
        "dimension": "TVL",
        "value": "999",
    }, headers=_auth(observer_token))
    assert resp.status_code == 403
