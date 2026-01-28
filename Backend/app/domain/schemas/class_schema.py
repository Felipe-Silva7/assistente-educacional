from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, Field


class ClassBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    subject: Optional[str] = Field(None, max_length=120)
    school_level: str = Field(..., min_length=3, max_length=20)
    grade_year: int = Field(..., ge=1)
    school_year: int = Field(..., ge=2000)
    description: Optional[str] = None
    color: Optional[str] = Field(None, min_length=4, max_length=9)
    schedule: Optional[str] = Field(None, min_length=2, max_length=100)
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class ClassCreate(ClassBase):
    ...


class ClassUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=120)
    subject: Optional[str] = Field(None, max_length=120)
    school_level: Optional[str] = Field(None, min_length=3, max_length=20)
    grade_year: Optional[int] = Field(None, ge=1)
    school_year: Optional[int] = Field(None, ge=2000)
    description: Optional[str] = None
    color: Optional[str] = Field(None, min_length=4, max_length=9)
    schedule: Optional[str] = Field(None, min_length=2, max_length=100)
    user_id: Optional[UUID] = None


class Class(ClassBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
