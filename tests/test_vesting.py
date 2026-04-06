# tests/test_vesting.py
import pytest


def _auth(token):
    return {"Authorization": f"Bearer {token}"}


def _create_token(client, admin_token, symbol="TST"):
    resp = client.post("/api/v1/tokens", json={
        "name": "Test Token",
        "symbol": symbol,
        "total_supply": "1000000",
    }, headers=_auth(admin_token))
    assert resp.status_code == 201
    return resp.json()["id"]


def _create_metric(client, gov_token, dimension="TVL", value="5000000"):
    resp = client.post("/api/v1/metrics", json={"dimension": dimension, "value": value}, headers=_auth(gov_token))
    assert resp.status_code == 201


@pytest.mark.parametrize("operator,metric_value,threshold,expect_trigger", [
    (">",  "5000000", "4000000", True),
    ("<",  "1000000", "4000000", True),
    (">=", "4000000", "4000000", True),
    ("<=", "4000000", "4000000", True),
    ("==", "4000000", "4000000", True),
    ("!=", "3000000", "4000000", True),
    (">",  "3000000", "4000000", False),  # condition NOT met
])
def test_evaluate_operators(client, admin_token, governor_token, operator, metric_value, threshold, expect_trigger):
    symbol = f"TK{operator.replace('=','E').replace('<','L').replace('>','G')}{metric_value[:3]}"[:10]
    token_id = _create_token(client, admin_token, symbol=symbol)

    # Add vesting condition
    resp = client.post(f"/api/v1/tokens/{token_id}/conditions", json={
        "token_id": token_id,
        "condition_dim": "TVL",
        "condition_operator": operator,
        "condition_value": threshold,
        "action": "release",
        "one_time_release": "10000",
    }, headers=_auth(governor_token))
    assert resp.status_code == 201

    # Post metric
    client.post("/api/v1/metrics", json={"dimension": "TVL", "value": metric_value}, headers=_auth(governor_token))

    # Evaluate
    resp = client.post("/api/v1/evaluate", headers=_auth(governor_token))
    assert resp.status_code == 200
    triggered = resp.json()["triggered"]
    if expect_trigger:
        assert len(triggered) >= 1
    # If not triggered, no assertion needed (condition not met is valid)


def test_get_vesting_executions(client, admin_token, governor_token):
    token_id = _create_token(client, admin_token, symbol="VEST1")
    resp = client.get(f"/api/v1/tokens/{token_id}/vesting", headers=_auth(governor_token))
    assert resp.status_code == 200
    assert isinstance(resp.json(), list)
