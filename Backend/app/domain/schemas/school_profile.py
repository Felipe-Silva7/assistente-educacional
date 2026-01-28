from __future__ import annotations

from datetime import datetime, timezone
from typing import Optional
from uuid import UUID, uuid4

from pydantic import BaseModel, ConfigDict, Field, field_validator


class SchoolProfileBase(BaseModel):
    name: str = Field(..., min_length=2, max_length=120)
    institution: Optional[str] = Field(None, max_length=200)
    city: Optional[str] = Field(None, max_length=120)
    is_default: bool = False
    color: Optional[str] = Field(None, min_length=4, max_length=9)
    user_id: Optional[UUID] = None

    @field_validator('institution', 'city', mode='before')
    def empty_string_to_none(cls, v):
        if v == "":
            return None
        return v
    
    @field_validator('institution', 'city')
    def validate_min_length_if_provided(cls, v):
        if v is not None and len(v) < 2:
            raise ValueError('must have at least 2 characters')
        return v


class SchoolProfileCreate(SchoolProfileBase):
    ...


class SchoolProfileUpdate(BaseModel):
    name: Optional[str] = Field(None, min_length=2, max_length=120)
    institution: Optional[str] = Field(None, max_length=200)
    city: Optional[str] = Field(None, max_length=120)
    is_default: Optional[bool] = None
    color: Optional[str] = Field(None, min_length=4, max_length=9)
    user_id: Optional[UUID] = None

    @field_validator('institution', 'city', mode='before')
    def empty_string_to_none(cls, v):
        if v == "":
            return None
        return v
    
    @field_validator('institution', 'city')
    def validate_min_length_if_provided(cls, v):
        if v is not None and len(v) < 2:
            raise ValueError('must have at least 2 characters')
        return v


class SchoolProfile(SchoolProfileBase):
    id: UUID = Field(default_factory=uuid4)
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))
    updated_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

    model_config = ConfigDict(from_attributes=True)
