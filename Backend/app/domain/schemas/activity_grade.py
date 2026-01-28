from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, Field


class ActivityGradeBase(BaseModel):
    activity_id: UUID
    student_id: UUID
    score: Optional[float] = Field(None, ge=0, le=10)
    feedback: Optional[str] = None
    status: str = Field("pending", min_length=2, max_length=20)  # pending, submitted, graded
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class ActivityGradeCreate(ActivityGradeBase):
    ...


class ActivityGradeUpdate(BaseModel):
    score: Optional[float] = Field(None, ge=0, le=10)
    feedback: Optional[str] = None
    status: Optional[str] = Field(None, min_length=2, max_length=20)
    user_id: Optional[UUID] = None


class ActivityGrade(ActivityGradeBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
