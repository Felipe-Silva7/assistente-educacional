from __future__ import annotations

from typing import List, Optional
from uuid import UUID
from pydantic import BaseModel, Field


class PerformanceTrend(BaseModel):
    label: str
    score: float
    participation: float


class SubjectPerformance(BaseModel):
    subject: str
    score: float
    trend: str
    color: str


class StudentRanking(BaseModel):
    student_id: UUID
    name: str
    class_name: str
    score: float
    participation: float
    activities_completed: int


class OverallStats(BaseModel):
    average_score: float
    completion_rate: float
    total_students: int
    total_activities: int
    performance_trend_direction: str  # "up", "down", "stable"


class AnalyticsReport(BaseModel):
    overall: OverallStats
    performance_trends: List[PerformanceTrend]
    subjects: List[SubjectPerformance]
    rankings: dict[str, List[StudentRanking]]  # e.g., "top_students", "attention_needed"
    insights: List[str]
    recommendations: List[str]
