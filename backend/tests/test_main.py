from fastapi.testclient import TestClient

from app.main import app


client = TestClient(app)


def test_home():
    response = client.get("/")

    assert response.status_code == 200
    assert response.json()["message"] == "Hinglish Video Generator is running"


def test_health():
    response = client.get("/health")

    assert response.status_code == 200
    assert response.json() == {"status": "healthy"}


def test_generate_script():
    response = client.post(
        "/api/scripts/generate",
        json={
            "topic": "How artificial intelligence works",
            "duration_seconds": 45,
        },
    )

    assert response.status_code == 200

    data = response.json()

    assert data["topic"] == "How artificial intelligence works"
    assert data["language"] == "Hinglish"
    assert data["duration_seconds"] == 45
    assert len(data["scenes"]) == 3

    assert "narration" in data["scenes"][0]
    assert "visual_prompt" in data["scenes"][0]
    assert "caption" in data["scenes"][0]


def test_generate_script_rejects_short_topic():
    response = client.post(
        "/api/scripts/generate",
        json={
            "topic": "AI",
            "duration_seconds": 45,
        },
    )

    assert response.status_code == 422