from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, EmailStr, Field


class StudentBase(BaseModel):
    full_name: str = Field(..., min_length=2, max_length=160)
    email: Optional[EmailStr] = None
    registration_code: Optional[str] = Field(None, min_length=1, max_length=64)
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class StudentCreate(StudentBase):
    ...


class StudentUpdate(BaseModel):
    full_name: Optional[str] = Field(None, min_length=2, max_length=160)
    email: Optional[EmailStr] = None
    registration_code: Optional[str] = Field(None, min_length=1, max_length=64)
    user_id: Optional[UUID] = None


class Student(StudentBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
