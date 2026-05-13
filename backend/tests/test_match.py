def test_match_items(client, auth_token):
    client.post(
        "/api/items",
        json={
            "type": "lost",
            "title": "丢失黑色钱包",
            "description": "黑色皮质钱包，内有身份证和银行卡",
            "location": "图书馆三楼",
            "date": "2026-05-05",
            "contact": "13800138000",
        },
        headers={"Authorization": f"Bearer {auth_token}"},
    )

    found_resp = client.post(
        "/api/items",
        json={
            "type": "found",
            "title": "捡到黑色钱包",
            "description": "在图书馆捡到黑色钱包，内有证件",
            "location": "图书馆三楼阅览室",
            "date": "2026-05-05",
            "contact": "13800138001",
        },
        headers={"Authorization": f"Bearer {auth_token}"},
    )
    lost_item_id = 1

    resp = client.get(f"/api/items/{lost_item_id}/match")
    assert resp.status_code == 200
    data = resp.json()
    assert data["code"] == "success"
    assert len(data["data"]["matches"]) > 0
    assert data["data"]["matches"][0]["similarity"] > 0


def test_match_no_candidates(client, auth_token):
    create_resp = client.post(
        "/api/items",
        json={
            "type": "lost",
            "title": "丢失钱包",
            "description": "黑色钱包",
            "location": "图书馆",
            "date": "2026-05-05",
            "contact": "13800138000",
        },
        headers={"Authorization": f"Bearer {auth_token}"},
    )
    item_id = create_resp.json()["data"]["id"]

    resp = client.get(f"/api/items/{item_id}/match")
    assert resp.status_code == 200
    data = resp.json()
    assert data["code"] == "success"
    assert data["data"]["matches"] == []
