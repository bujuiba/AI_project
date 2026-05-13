def test_register_success(client):
    resp = client.post(
        "/api/users/register",
        json={"phone": "13900139000", "password": "123456", "nickname": "张三"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["code"] == "success"
    assert "token" in data["data"]
    assert data["data"]["user"]["phone"] == "13900139000"


def test_register_duplicate_phone(client):
    client.post(
        "/api/users/register",
        json={"phone": "13900139000", "password": "123456", "nickname": "张三"},
    )
    resp = client.post(
        "/api/users/register",
        json={"phone": "13900139000", "password": "654321", "nickname": "李四"},
    )
    assert resp.status_code == 200
    data = resp.json()
    assert data["code"] == "error"
    assert "已被注册" in data["message"]


def test_login_success(client):
    client.post(
        "/api/users/register",
        json={"phone": "13900139000", "password": "123456", "nickname": "张三"},
    )
    resp = client.post("/api/users/login", json={"phone": "13900139000", "password": "123456"})
    assert resp.status_code == 200
    data = resp.json()
    assert data["code"] == "success"
    assert "token" in data["data"]


def test_login_wrong_password(client):
    client.post(
        "/api/users/register",
        json={"phone": "13900139000", "password": "123456", "nickname": "张三"},
    )
    resp = client.post("/api/users/login", json={"phone": "13900139000", "password": "wrong"})
    assert resp.status_code == 200
    data = resp.json()
    assert data["code"] == "error"
    assert "错误" in data["message"]
