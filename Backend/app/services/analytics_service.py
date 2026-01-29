from __future__ import annotations

from typing import List, Optional, Dict
from uuid import UUID
from datetime import datetime, timedelta
import statistics

from app.db.repositories import (
    SupabaseClassRepository,
    SupabaseStudentRepository,
    SupabaseActivityRepository,
    SupabaseEnrollmentRepository,
    ActivityGradesRepository,
)
from app.domain.schemas import (
    AnalyticsReport,
    OverallStats,
    PerformanceTrend,
    StudentRanking,
    SubjectPerformance,
)


class AnalyticsService:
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

    async def get_analytics_report(
        self,
        user_id: UUID,
        school_profile_id: Optional[UUID] = None,
        class_id: Optional[UUID] = None,
        time_range: str = "month",
        start_date: Optional[str] = None,
        end_date: Optional[str] = None,
        min_score: Optional[float] = None,
        status: Optional[str] = None
    ) -> AnalyticsReport:
        # 1. Fetch all necessary data
        classes = await self.class_repo.get_all_owned(user_id, school_profile_id=school_profile_id)
        if class_id:
            classes = [c for c in classes if str(c.id) == str(class_id)]
        
        class_ids = [c.id for c in classes]
        class_map = {c.id: c for c in classes}
        
        # Activities
        all_activities = await self.activity_repo.get_all_owned(user_id, school_profile_id=school_profile_id)
        activities = all_activities
        
        if class_id:
            activities = [a for a in activities if str(a.class_id) == str(class_id)]
        
        # Apply Date Filters
        if start_date:
            dt_start = datetime.fromisoformat(start_date.replace("Z", "+00:00"))
            activities = [a for a in activities if a.due_date and a.due_date >= dt_start]
        if end_date:
            dt_end = datetime.fromisoformat(end_date.replace("Z", "+00:00"))
            activities = [a for a in activities if a.due_date and a.due_date <= dt_end]
            
        activity_ids = [a.id for a in activities]
        
        # Enrollments & Students
        enrollments = await self.enrollment_repo.get_all_owned(user_id, school_profile_id=school_profile_id)
        if class_id:
            enrollments = [e for e in enrollments if str(e.class_id) == str(class_id)]
        
        # Student Class Mapping for rankings
        student_class_map = {e.student_id: class_map.get(e.class_id).name for e in enrollments if e.class_id in class_map}
        
        student_ids = list(set(e.student_id for e in enrollments))
        students = await self.student_repo.get_all_owned(user_id, school_profile_id=school_profile_id)
        students_map = {s.id: s for s in students if s.id in student_ids}
        
        # Grades
        grades_dict = await self.grades_repo.get_by_activities_batch(activity_ids, user_id)
        all_grades = [g for activity_grades in grades_dict.values() for g in activity_grades]
        
        # Filter grades by status if provided
        if status and status != "Todos":
            status_map = {
                "Aprovados": lambda g: g.score is not None and g.score >= 6.0,
                "Em Recuperação": lambda g: g.score is not None and 4.0 <= g.score < 6.0,
                "Reprovados": lambda g: g.score is not None and g.score < 4.0
            }
            if status in status_map:
                all_grades = [g for g in all_grades if status_map[status](g)]
                # Update grades_dict to reflect filtered grades
                filtered_activity_ids = set(g.activity_id for g in all_grades)
                grades_dict = {aid: [g for g in all_grades if g.activity_id == aid] for aid in filtered_activity_ids}

        # Filter grades by min_score if provided
        if min_score is not None:
            all_grades = [g for g in all_grades if g.score is not None and g.score >= min_score]
            # Update grades_dict
            filtered_activity_ids = set(g.activity_id for g in all_grades)
            grades_dict = {aid: [g for g in all_grades if g.activity_id == aid] for aid in filtered_activity_ids}
        
        # 2. Calculate Overall Stats
        total_activities = len(activities)
        total_students = len(student_ids)
        
        # Completion Rate
        enrollments_by_class = {}
        for e in enrollments:
            enrollments_by_class[e.class_id] = enrollments_by_class.get(e.class_id, 0) + 1
            
        expected_submissions = sum(enrollments_by_class.get(a.class_id, 0) for a in activities)
        actual_submissions = len([g for g in all_grades if g.status in ["submitted", "graded"]])
        completion_rate = (actual_submissions / expected_submissions) if expected_submissions > 0 else 0
        
        # Average Score
        scored_grades = [g.score for g in all_grades if g.score is not None]
        average_score = statistics.mean(scored_grades) if scored_grades else 0
        
        # 3. Performance Trends (Weekly)
        activities_by_week: Dict[str, List[UUID]] = {}
        sorted_activities = sorted(
            [a for a in activities if a.due_date], 
            key=lambda x: x.due_date if x.due_date else datetime.min
        )
        
        for a in sorted_activities:
            if not a.due_date: continue
            week_label = f"Sem {a.due_date.isocalendar()[1]}"
            if week_label not in activities_by_week:
                activities_by_week[week_label] = []
            activities_by_week[week_label].append(a.id)
            
        performance_trends = []
        for week_label, act_ids in activities_by_week.items():
            week_scores = []
            week_submissions = 0
            week_expected = 0
            for aid in act_ids:
                act = next(a for a in activities if a.id == aid)
                week_scores.extend([g.score for g in grades_dict.get(aid, []) if g.score is not None])
                week_submissions += len([g for g in grades_dict.get(aid, []) if g.status in ["submitted", "graded"]])
                week_expected += enrollments_by_class.get(act.class_id, 0)
            
            avg_w = statistics.mean(week_scores) if week_scores else 0
            part_w = (week_submissions / week_expected) if week_expected > 0 else 0
            
            performance_trends.append(PerformanceTrend(
                label=week_label, 
                score=avg_w,
                participation=part_w
            ))
        
        # Limit to last 8 weeks
        performance_trends = performance_trends[-8:]
        
        # Trend Direction
        trend_direction = "stable"
        if len(performance_trends) >= 2:
            last = performance_trends[-1].score
            prev = performance_trends[-2].score
            if last > prev + 0.5: trend_direction = "up"
            elif last < prev - 0.5: trend_direction = "down"

        # 4. Performance by Subject
        subject_scores: Dict[str, List[float]] = {}
        
        for aid, act_grades in grades_dict.items():
            act = next((a for a in activities if a.id == aid), None)
            if not act: continue
            
            subject = act.subject or (class_map.get(act.class_id).subject if act.class_id in class_map else "Geral")
            if subject not in subject_scores:
                subject_scores[subject] = []
            subject_scores[subject].extend([g.score for g in act_grades if g.score is not None])
            
        subjects = []
        colors = ["#1967d2", "#d93025", "#188038", "#f9ab00", "#9334e6", "#ea580c"]
        for i, (subject, scores) in enumerate(subject_scores.items()):
            avg = statistics.mean(scores)
            subjects.append(SubjectPerformance(
                subject=subject,
                score=avg,
                trend="stable",
                color=colors[i % len(colors)]
            ))

        # 5. Rankings
        student_stats: Dict[UUID, Dict] = {}
        for sid in student_ids:
            student_stats[sid] = {"scores": [], "completed": 0}
            
        for g in all_grades:
            if g.student_id in student_stats:
                if g.score is not None:
                    student_stats[g.student_id]["scores"].append(g.score)
                if g.status in ["submitted", "graded"]:
                    student_stats[g.student_id]["completed"] += 1
        
        rankings_data = []
        for sid, stats in student_stats.items():
            student = students_map.get(sid)
            if not student: continue
            
            avg = statistics.mean(stats["scores"]) if stats["scores"] else 0
            participation = (stats["completed"] / total_activities) if total_activities > 0 else 0
            
            rankings_data.append(StudentRanking(
                student_id=sid,
                name=student.full_name,
                class_name=student_class_map.get(sid, "N/A"),
                score=avg,
                participation=participation,
                activities_completed=stats["completed"]
            ))
            
        top_students = sorted(rankings_data, key=lambda x: (x.score, x.participation), reverse=True)[:5]
        attention_needed = sorted(
            [r for r in rankings_data if r.score < 6.0 or r.participation < 0.5],
            key=lambda x: (x.score, x.participation)
        )[:5]

        # 6. Insights & Recommendations
        insights = []
        recommendations = []
        
        if average_score < 7:
            insights.append(f"A média geral da(s) turma(s) ({average_score:.1f}) está abaixo do esperado.")
            recommendations.append("Agendar uma aula de revisão para os tópicos com menor desempenho.")
            
        if completion_rate < 0.8:
            insights.append(f"A taxa de entrega ({completion_rate*100:.0f}%) indica baixa participação.")
            recommendations.append("Enviar lembretes automáticos para atividades pendentes.")
            
        if attention_needed:
            insights.append(f"{len(attention_needed)} alunos estão com desempenho ou participação crítica.")
            recommendations.append("Realizar feedback individual com os alunos em destaque negativo.")

        if not insights:
            insights.append("O desempenho geral da turma está excelente e estável.")
            recommendations.append("Continuar com o plano de ensino atual e introduzir desafios avançados.")

        return AnalyticsReport(
            overall=OverallStats(
                average_score=average_score,
                completion_rate=completion_rate,
                total_students=total_students,
                total_activities=total_activities,
                performance_trend_direction=trend_direction
            ),
            performance_trends=performance_trends,
            subjects=subjects,
            rankings={
                "top_students": top_students,
                "attention_needed": attention_needed
            },
            insights=insights,
            recommendations=recommendations
        )
