from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, Field


class ReportBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=200)
    content: str
    class_id: Optional[UUID] = None
    discipline_id: Optional[UUID] = None
    unit_id: Optional[UUID] = None
    kind: str = Field("general", min_length=2, max_length=50)
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class ReportCreate(ReportBase):
    ...


class ReportUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    content: Optional[str] = None
    class_id: Optional[UUID] = None
    discipline_id: Optional[UUID] = None
    unit_id: Optional[UUID] = None
    kind: Optional[str] = Field(None, min_length=2, max_length=50)
    user_id: Optional[UUID] = None


class Report(ReportBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
