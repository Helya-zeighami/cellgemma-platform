from collections.abc import Generator

from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import Session, sessionmaker
from sqlalchemy.pool import StaticPool

from app.database import Base, get_db
from app.main import app


engine = create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)
TestingSession = sessionmaker(bind=engine, expire_on_commit=False)
Base.metadata.create_all(bind=engine)


def override_get_db() -> Generator[Session, None, None]:
    database = TestingSession()
    try:
        yield database
    finally:
        database.close()


app.dependency_overrides[get_db] = override_get_db
client = TestClient(app)


def experiment_payload() -> dict[str, object]:
    return {
        "name": "Panobinostat response analysis",
        "dataset": "Tahoe-100M",
        "perturbation_type": "Drug treatment",
        "compound": "Panobinostat",
        "concentration": 0.5,
        "unit": "µM",
        "cell_type": "A549",
        "model_id": "google/cellgemma-e4b",
        "expression_decoder": "Tahoe ExpressionDecoder",
    }


def test_create_and_read_experiment() -> None:
    create_response = client.post("/api/experiments", json=experiment_payload())

    assert create_response.status_code == 201
    created = create_response.json()
    assert created["name"] == "Panobinostat response analysis"
    assert created["status"] == "draft"

    get_response = client.get(f"/api/experiments/{created['id']}")
    assert get_response.status_code == 200
    assert get_response.json()["id"] == created["id"]


def test_list_experiments() -> None:
    create_response = client.post("/api/experiments", json=experiment_payload())
    assert create_response.status_code == 201

    response = client.get("/api/experiments")

    assert response.status_code == 200
    assert response.json()["total"] >= 1
    assert response.json()["items"]


def test_rejects_unsupported_cell_type() -> None:
    payload = experiment_payload()
    payload["cell_type"] = "Unsupported"

    response = client.post("/api/experiments", json=payload)

    assert response.status_code == 422


def test_missing_experiment_returns_404() -> None:
    response = client.get("/api/experiments/00000000-0000-0000-0000-000000000000")

    assert response.status_code == 404
