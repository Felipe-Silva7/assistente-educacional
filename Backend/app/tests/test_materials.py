from fastapi.testclient import TestClient


def test_create_material(client: TestClient):
    response = client.post(
        "/api/v1/materials/",
        json={
            "title": "Test Plan",
            "content": "This is a test content",
            "type": "plan",
        },
    )
    assert response.status_code == 201
    data = response.json()
    assert data["title"] == "Test Plan"
    assert "id" in data


def test_read_materials(client: TestClient):
    response = client.get("/api/v1/materials/")
    assert response.status_code == 200
    data = response.json()
    assert isinstance(data, list)
    assert len(data) >= 1
