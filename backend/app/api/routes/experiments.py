from __future__ import annotations

import uuid

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.database import get_db
from app.models import Experiment
from app.schemas import ExperimentCreate, ExperimentListResponse, ExperimentResponse


router = APIRouter(prefix="/experiments", tags=["experiments"])


@router.post(
    "",
    response_model=ExperimentResponse,
    status_code=status.HTTP_201_CREATED,
)
def create_experiment(
    payload: ExperimentCreate,
    database: Session = Depends(get_db),
) -> Experiment:
    experiment = Experiment(**payload.model_dump())
    database.add(experiment)
    database.commit()
    database.refresh(experiment)
    return experiment


@router.get("", response_model=ExperimentListResponse)
def list_experiments(
    limit: int = Query(default=20, ge=1, le=100),
    offset: int = Query(default=0, ge=0),
    database: Session = Depends(get_db),
) -> ExperimentListResponse:
    total = database.scalar(select(func.count()).select_from(Experiment)) or 0
    experiments = database.scalars(
        select(Experiment)
        .order_by(Experiment.created_at.desc())
        .offset(offset)
        .limit(limit)
    ).all()
    return ExperimentListResponse(items=list(experiments), total=total)


@router.get("/{experiment_id}", response_model=ExperimentResponse)
def get_experiment(
    experiment_id: uuid.UUID,
    database: Session = Depends(get_db),
) -> Experiment:
    experiment = database.get(Experiment, experiment_id)
    if experiment is None:
        raise HTTPException(status_code=404, detail="Experiment not found.")
    return experiment
