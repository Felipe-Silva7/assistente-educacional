from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, Field


class ActivityBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=200)
    description: Optional[str] = None
    type: str = Field(..., min_length=2, max_length=50)  # homework, exam, project, review
    subject: Optional[str] = Field(None, min_length=2, max_length=120)
    due_date: Optional[datetime] = None
    status: str = Field("active", min_length=2, max_length=20)  # active, completed, pending
    class_id: UUID
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class ActivityCreate(ActivityBase):
    ...


class ActivityUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    description: Optional[str] = None
    type: Optional[str] = Field(None, min_length=2, max_length=50)
    subject: Optional[str] = Field(None, min_length=2, max_length=120)
    due_date: Optional[datetime] = None
    status: Optional[str] = Field(None, min_length=2, max_length=20)
    class_id: Optional[UUID] = None
    user_id: Optional[UUID] = None


class Activity(ActivityBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
