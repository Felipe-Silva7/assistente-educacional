from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, Field


class MaterialBase(BaseModel):
    title: str = Field(..., min_length=2, max_length=200)
    content: str
    type: str = Field(..., min_length=2, max_length=50)
    unit_id: Optional[UUID] = None
    user_id: Optional[UUID] = None
    school_profile_id: Optional[UUID] = None


class MaterialCreate(MaterialBase):
    ...


class MaterialUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=2, max_length=200)
    content: Optional[str] = None
    type: Optional[str] = Field(None, min_length=2, max_length=50)
    unit_id: Optional[UUID] = None
    user_id: Optional[UUID] = None


class Material(MaterialBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
