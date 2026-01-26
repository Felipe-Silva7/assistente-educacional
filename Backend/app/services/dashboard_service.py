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
        
        # 1. Fetch counts and data in parallel
        # We need ALL activities to calculate correct global completion rate
        students_count, classes_count, activities_count, enrollments_count, submissions_count, classes, all_activities = await asyncio.gather(
            self.student_repo.count(user_id, school_profile_id),
            self.class_repo.count(user_id, school_profile_id),
            self.activity_repo.count(user_id, school_profile_id),
            self.enrollment_repo.count(user_id, school_profile_id),
            self.grades_repo.count_submissions(user_id, school_profile_id),
            self.class_repo.get_all_owned(user_id, limit=100, school_profile_id=school_profile_id),
            self.activity_repo.get_all_owned(user_id, limit=1000, school_profile_id=school_profile_id),
        )
        
        # 2. Fetch enrollment counts for all classes in parallel
        class_ids = list(set([c.id for c in classes] + [a.class_id for a in all_activities]))
        enrollment_counts = await self.enrollment_repo.get_enrollment_counts_by_class(user_id, class_ids, school_profile_id)
        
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
        # Use all_activities to find recent ones
        recent_activities_data = sorted(
            all_activities, 
            key=lambda x: x.due_date.timestamp() if x.due_date else 0, 
            reverse=True
        )[:5]
        
        class_map = {c.id: c.name for c in classes}
        
        # 5. Batch fetch grades for all recent activities
        activity_ids = [a.id for a in recent_activities_data]
        grades_by_activity = await self.grades_repo.get_by_activities_batch(activity_ids, user_id)
        
        # Calculate completion rate correctly: Sum of (students in class) for each activity
        expected_submissions = sum(enrollment_counts.get(a.class_id, 0) for a in all_activities)
        completion_rate = int((submissions_count / expected_submissions) * 100) if expected_submissions > 0 else 0

        recent_activities_list = []
        for a in recent_activities_data:
            # Get grades from batch result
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
                completion_rate=completion_rate,
                total_enrollments=enrollments_count,
                total_submissions=submissions_count,
                # New: providing the calculated expected submissions to avoid frontend calculation errors
                expected_submissions=expected_submissions 
            ),
            recent_activities=recent_activities_list,
            top_classes=top_classes_data
        )
        
        # Cache the result
        await dashboard_cache.set(cache_key, result)
        
        return result

