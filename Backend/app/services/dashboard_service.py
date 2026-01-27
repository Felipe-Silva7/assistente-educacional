from __future__ import annotations

import asyncio
from typing import List, Optional
from uuid import UUID
from datetime import datetime

from app.db.repositories import (
    SupabaseClassRepository,
    SupabaseStudentRepository,
    SupabaseActivityRepository,
    SupabaseEnrollmentRepository,
    ActivityGradesRepository,
)
from app.domain.schemas import (
    DashboardOverview,
    DashboardStats,
    RecentActivity,
    TopClass,
)
from app.core.cache import dashboard_cache, cached


class DashboardService:
    def __init__(
        self,
        class_repo: SupabaseClassRepository,
        student_repo: SupabaseStudentRepository,
        activity_repo: SupabaseActivityRepository,
        enrollment_repo: SupabaseEnrollmentRepository,
        grades_repo: ActivityGradesRepository,
    ) -> None:
        self.class_repo = class_repo
        self.student_repo = student_repo
        self.activity_repo = activity_repo
        self.enrollment_repo = enrollment_repo
        self.grades_repo = grades_repo

    async def get_overview(
        self, user_id: UUID, school_profile_id: Optional[UUID] = None
    ) -> DashboardOverview:
        """
        Get dashboard overview with optimized parallel queries and caching.
        """
        # Build cache key - Added v2 prefix to invalidate old schema caches
        cache_key = f"user:{user_id}:dashboard_v2:{school_profile_id or 'default'}"
        
        # Try cache first
        cached_result = await dashboard_cache.get(cache_key)
        if cached_result is not None:
            return cached_result
        
        # 1. Call RPC for all data
        # Any repo works since get_dashboard_rpc is on SupabaseRepository
        data = await self.student_repo.get_dashboard_rpc(user_id, school_profile_id)
        
        if not data:
            # Fallback (should ideally not happen if RPC returns defaults)
            return DashboardOverview(
                 stats=DashboardStats(
                    students=0, classes=0, activities=0, completion_rate=0,
                    total_enrollments=0, total_submissions=0, expected_submissions=0
                 ),
                 recent_activities=[],
                 top_classes=[]
            )

        try:
            stats_data = data.get("stats", {})
            
            # Map Recent Activities
            recent_activities_list = [
                RecentActivity(
                    id=UUID(a["id"]),
                    title=a["title"],
                    class_name=a.get("class_name", "Turma Desconhecida"),
                    due_date=datetime.fromisoformat(a["due_date"]) if a.get("due_date") else None,
                    status=a["status"],
                    submissions=a.get("submissions", 0),
                    total_students=a.get("total_students", 0),
                )
                for a in data.get("recent_activities", [])
            ]

            # Map Top Classes
            top_classes_data = [
                TopClass(
                    id=UUID(c["id"]),
                    name=c["name"],
                    subject=c.get("subject"),
                    students_count=c.get("students_count", 0),
                    color=c.get("color")
                )
                for c in data.get("top_classes", [])
            ]

            result = DashboardOverview(
                stats=DashboardStats(
                    students=stats_data.get("students", 0),
                    classes=stats_data.get("classes", 0),
                    activities=stats_data.get("activities", 0),
                    completion_rate=stats_data.get("completion_rate", 0),
                    total_enrollments=stats_data.get("enrollments", 0),
                    total_submissions=stats_data.get("submissions", 0),
                    expected_submissions=stats_data.get("expected_submissions", 0),
                ),
                recent_activities=recent_activities_list,
                top_classes=top_classes_data
            )
            
            # Cache the result
            await dashboard_cache.set(cache_key, result)
            
            return result
        except Exception as e:
            print(f"Error parsing RPC result: {e}")
            raise

