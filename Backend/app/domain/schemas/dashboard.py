from __future__ import annotations

from datetime import datetime
from typing import List, Optional
from uuid import UUID

from pydantic import BaseModel


class DashboardStats(BaseModel):
    students: int
    classes: int
    activities: int
    completion_rate: int
    total_enrollments: int
    total_submissions: int
    expected_submissions: int


class RecentActivity(BaseModel):
    id: UUID
    title: str
    class_name: str
    due_date: Optional[datetime]
    status: str
    submissions: int
    total_students: int


class TopClass(BaseModel):
    id: UUID
    name: str
    subject: Optional[str]
    students_count: int
    color: Optional[str]


class DashboardOverview(BaseModel):
    stats: DashboardStats
    recent_activities: List[RecentActivity]
    top_classes: List[TopClass]
