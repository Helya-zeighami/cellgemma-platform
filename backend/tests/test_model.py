from unittest.mock import AsyncMock, patch

from fastapi.testclient import TestClient

from app.main import app
from app.services.model_registry import RepositoryCheck


client = TestClient(app)


def test_model_status_does_not_claim_model_is_loaded() -> None:
    repository_check = AsyncMock(
        return_value=RepositoryCheck(
            available=True,
            detail="Official CellGemma repository metadata is reachable.",
        )
    )

    with patch(
        "app.api.routes.model.check_huggingface_repository",
        repository_check,
    ):
        response = client.get("/api/model/status")

    assert response.status_code == 200
    assert response.json() == {
        "model_id": "google/cellgemma-e4b",
        "repository_access": "available",
        "model_loaded": False,
        "execution_environment": "google_colab",
        "detail": "Official CellGemma repository metadata is reachable.",
        "next_action": "Run the official Panobinostat example in Google Colab.",
    }
