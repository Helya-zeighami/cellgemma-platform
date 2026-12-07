from __future__ import annotations

from functools import lru_cache
from typing import Optional

from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    app_name: str = "CellGemma Platform API"
    app_env: str = "development"
    api_prefix: str = "/api"
    frontend_origin: str = "http://localhost:5173"
    database_url: str = (
        "postgresql+psycopg://cellgemma:cellgemma_dev_password@postgres:5432/cellgemma"
    )
    redis_url: str = "redis://redis:6379/0"
    cellgemma_model_id: str = "google/cellgemma-e4b"
    huggingface_token: Optional[str] = None

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )


@lru_cache
def get_settings() -> Settings:
    return Settings()

