from __future__ import annotations

from dataclasses import dataclass

import httpx


@dataclass(frozen=True)
class RepositoryCheck:
    available: bool
    detail: str


async def check_huggingface_repository(
    model_id: str,
    token: str | None = None,
) -> RepositoryCheck:
    """Check model metadata without downloading the model weights."""
    headers = {"Authorization": f"Bearer {token}"} if token else {}
    url = f"https://huggingface.co/api/models/{model_id}"

    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(url, headers=headers)
            response.raise_for_status()
    except ImportError:
        return RepositoryCheck(
            available=False,
            detail="Install the backend dependencies again to enable the model check.",
        )
    except httpx.HTTPStatusError as error:
        return RepositoryCheck(
            available=False,
            detail=f"Hugging Face returned HTTP {error.response.status_code}.",
        )
    except httpx.HTTPError:
        return RepositoryCheck(
            available=False,
            detail="The backend could not reach Hugging Face.",
        )

    return RepositoryCheck(
        available=True,
        detail="Official CellGemma repository metadata is reachable.",
    )
