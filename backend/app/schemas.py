from __future__ import annotations

import uuid
from datetime import datetime
from decimal import Decimal
from typing import Literal

from pydantic import BaseModel, ConfigDict, Field


ExperimentStatus = Literal["draft", "queued", "running", "completed", "failed"]


class ExperimentCreate(BaseModel):
    name: str = Field(min_length=3, max_length=160)
    dataset: Literal["Tahoe-100M"] = "Tahoe-100M"
    perturbation_type: Literal["Drug treatment"] = "Drug treatment"
    compound: str = Field(min_length=2, max_length=120)
    concentration: Decimal = Field(gt=0, max_digits=12, decimal_places=4)
    unit: Literal["nM", "µM", "mM"] = "µM"
    cell_type: Literal["A549"] = "A549"
    model_id: Literal["google/cellgemma-e4b"] = "google/cellgemma-e4b"
    expression_decoder: Literal["Tahoe ExpressionDecoder"] = (
        "Tahoe ExpressionDecoder"
    )


class ExperimentResponse(ExperimentCreate):
    model_config = ConfigDict(from_attributes=True)

    id: uuid.UUID
    status: ExperimentStatus
    created_at: datetime
    updated_at: datetime


class ExperimentListResponse(BaseModel):
    items: list[ExperimentResponse]
    total: int
