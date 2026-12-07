from typing import Literal

from fastapi import APIRouter
from pydantic import BaseModel

from app.config import get_settings
from app.services.model_registry import check_huggingface_repository


router = APIRouter(prefix="/model", tags=["model"])


class ModelStatusResponse(BaseModel):
    model_id: str
    repository_access: Literal["available", "unavailable"]
    model_loaded: bool
    execution_environment: Literal["google_colab"]
    detail: str
    next_action: str


@router.get("/status", response_model=ModelStatusResponse)
async def model_status() -> ModelStatusResponse:
    settings = get_settings()
    repository = await check_huggingface_repository(
        settings.cellgemma_model_id,
        settings.huggingface_token,
    )

    return ModelStatusResponse(
        model_id=settings.cellgemma_model_id,
        repository_access="available" if repository.available else "unavailable",
        model_loaded=False,
        execution_environment="google_colab",
        detail=repository.detail,
        next_action="Run the official Panobinostat example in Google Colab.",
    )
