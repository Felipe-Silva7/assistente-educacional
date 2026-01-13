from fastapi.testclient import TestClient


def test_register_user_and_login(client: TestClient):
    response = client.post(
        "/api/v1/users/",
        json={
            "email": "teacher@example.com",
            "password": "secret-password",
            "full_name": "Teacher",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert data["email"] == "teacher@example.com"
    assert "hashed_password" not in data
    assert "id" in data

    response = client.post(
        "/api/v1/login/access-token",
        data={
            "username": "teacher@example.com",
            "password": "secret-password",
        },
    )
    assert response.status_code == 200
    token = response.json()
    assert "access_token" in token
    assert token["token_type"] == "bearer"


def test_register_user_fails_if_already_exists(client: TestClient):
    response = client.post(
        "/api/v1/users/",
        json={
            "email": "teacher2@example.com",
            "password": "secret-password",
            "full_name": "Teacher 2",
        },
    )
    assert response.status_code == 201

    response = client.post(
        "/api/v1/users/",
        json={
            "email": "teacher2@example.com",
            "password": "secret-password",
            "full_name": "Teacher 2",
        },
    )
    assert response.status_code == 400
