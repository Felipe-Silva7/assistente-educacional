from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, Field


class DisciplineBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    school_level: str = Field(..., min_length=3, max_length=20)
    grade_year: int = Field(..., ge=1)
    description: Optional[str] = None
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class DisciplineCreate(DisciplineBase):
    ...


class DisciplineUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=120)
    school_level: Optional[str] = Field(None, min_length=3, max_length=20)
    grade_year: Optional[int] = Field(None, ge=1)
    description: Optional[str] = None
    user_id: Optional[UUID] = None


class Discipline(DisciplineBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
