from __future__ import annotations

from datetime import datetime, timezone
from typing import Any, Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, Field


class UnitBase(BaseModel):
    discipline_id: UUID
    theme: str = Field(..., min_length=2, max_length=200)
    bncc_refs: list[Any] = Field(default_factory=list)
    notes: Optional[str] = None
    position: int = Field(1, ge=1)
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class UnitCreate(UnitBase):
    ...


class UnitUpdate(BaseModel):
    discipline_id: Optional[UUID] = None
    theme: Optional[str] = Field(None, min_length=2, max_length=200)
    bncc_refs: Optional[list[Any]] = None
    notes: Optional[str] = None
    position: Optional[int] = Field(None, ge=1)
    user_id: Optional[UUID] = None


class Unit(UnitBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
