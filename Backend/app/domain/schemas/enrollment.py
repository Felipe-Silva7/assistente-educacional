from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, Field


class EnrollmentBase(BaseModel):
    class_id: UUID
    student_id: UUID
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class EnrollmentCreate(EnrollmentBase):
    ...


class EnrollmentUpdate(BaseModel):
    class_id: Optional[UUID] = None
    student_id: Optional[UUID] = None
    user_id: Optional[UUID] = None


class Enrollment(EnrollmentBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
