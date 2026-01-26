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
        # Build cache key
        cache_key = f"user:{user_id}:dashboard:{school_profile_id or 'default'}"
        
        # Try cache first
        cached_result = await dashboard_cache.get(cache_key)
        if cached_result is not None:
            return cached_result
        
        # 1. Fetch counts and data in parallel (4 concurrent queries instead of sequential)
        students_count, classes_count, activities_count, classes = await asyncio.gather(
            self.student_repo.count(user_id, school_profile_id),
            self.class_repo.count(user_id, school_profile_id),
            self.activity_repo.count(user_id, school_profile_id),
            self.class_repo.get_all_owned(user_id, limit=100, school_profile_id=school_profile_id),
        )
        
        # 2. Fetch activities and enrollment counts in parallel
        class_ids = [c.id for c in classes]
        activities, enrollment_counts = await asyncio.gather(
            self.activity_repo.get_all_owned(user_id, limit=20, school_profile_id=school_profile_id),
            self.enrollment_repo.get_enrollment_counts_by_class(user_id, class_ids, school_profile_id),
        )
        
        # 3. Build top classes data
        top_classes_data = []
        for c in classes:
            top_classes_data.append(TopClass(
                id=c.id,
                name=c.name,
                subject=c.subject,
                students_count=enrollment_counts.get(c.id, 0),
                color=c.color
            ))
            
        # Sort by students count desc and take top 4
        top_classes_data.sort(key=lambda x: x.students_count, reverse=True)
        top_classes_data = top_classes_data[:4]

        # 4. Process recent activities
        # Sort by due_date desc (handling None)
        activities.sort(key=lambda x: x.due_date.timestamp() if x.due_date else 0, reverse=True)
        recent_activities_data = activities[:5]
        
        class_map = {c.id: c.name for c in classes}
        
        # 5. Batch fetch grades for all recent activities (1 query instead of N)
        activity_ids = [a.id for a in recent_activities_data]
        grades_by_activity = await self.grades_repo.get_by_activities_batch(activity_ids, user_id)
        
        # Calculate completion rate based on fetched activities
        completed_count = sum(1 for a in activities if a.status == 'completed')
        completion_rate = int((completed_count / len(activities)) * 100) if activities else 0

        recent_activities_list = []
        for a in recent_activities_data:
            # Get grades from batch result (no additional query!)
            grades = grades_by_activity.get(a.id, [])
            submissions = len([g for g in grades if g.status in ('submitted', 'graded') or g.score is not None])
            
            recent_activities_list.append(RecentActivity(
                id=a.id,
                title=a.title,
                class_name=class_map.get(a.class_id, "Turma Desconhecida"),
                due_date=a.due_date,
                status=a.status,
                submissions=submissions,
                total_students=enrollment_counts.get(a.class_id, 0)
            ))

        result = DashboardOverview(
            stats=DashboardStats(
                students=students_count,
                classes=classes_count,
                activities=activities_count,
                completion_rate=completion_rate
            ),
            recent_activities=recent_activities_list,
            top_classes=top_classes_data
        )
        
        # Cache the result
        await dashboard_cache.set(cache_key, result)
        
        return result

