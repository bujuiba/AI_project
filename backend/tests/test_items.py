def test_create_item_success(client, auth_token):
    resp = client.post(
        "/api/items",
        json={
            "type": "lost",
            "title": "丢失黑色钱包",
            "description": "黑色皮质钱包，内有身份证",
            "location": "图书馆三楼",
            "date": "2026-05-05",
            "contact": "13800138000",
        },
        headers={"Authorization": f"Bearer {auth_token}"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["code"] == "success"
    assert data["data"]["title"] == "丢失黑色钱包"


def test_create_item_without_auth(client):
    resp = client.post(
        "/api/items",
        json={
            "type": "lost",
            "title": "丢失黑色钱包",
            "description": "黑色皮质钱包",
            "location": "图书馆",
            "date": "2026-05-05",
            "contact": "13800138000",
        },
    )
    assert resp.status_code == 401


def test_get_items_list(client, auth_token):
    client.post(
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
    resp = client.get("/api/items")
    assert resp.status_code == 200
    data = resp.json()
    assert data["code"] == "success"
    assert len(data["data"]["items"]) > 0


def test_update_item_success(client, auth_token):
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

    resp = client.put(
        f"/api/items/{item_id}",
        json={"title": "更新后的标题"},
        headers={"Authorization": f"Bearer {auth_token}"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["code"] == "success"
    assert data["data"]["title"] == "更新后的标题"


def test_delete_item_success(client, auth_token):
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

    resp = client.delete(f"/api/items/{item_id}", headers={"Authorization": f"Bearer {auth_token}"})
    assert resp.status_code == 200
    data = resp.json()
    assert data["code"] == "success"
