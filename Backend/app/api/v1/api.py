from fastapi import APIRouter

from app.api.v1.endpoints import (
    activities,
    activity_grades,
    classes,
    dashboard,
    disciplines,
    enrollments,
    health,
    lessons,
    login,
    materials,
    reports,
    school_profiles,
    students,
    unit_materials,
    units,
    users,
)

api_router = APIRouter()
api_router.include_router(login.router, tags=["Login"])
api_router.include_router(health.router, tags=["Health"])
api_router.include_router(dashboard.router, prefix="/dashboard", tags=["Dashboard"])
api_router.include_router(materials.router, prefix="/materials", tags=["Materials"])
api_router.include_router(users.router, prefix="/users", tags=["Users"])
api_router.include_router(lessons.router, tags=["Lessons"])

# Entities decomposed
api_router.include_router(
    disciplines.router, prefix="/disciplines", tags=["Disciplines"]
)
api_router.include_router(units.router, prefix="/units", tags=["Units"])
api_router.include_router(
    unit_materials.router, prefix="/unit-materials", tags=["Unit Materials"]
)
api_router.include_router(classes.router, prefix="/classes", tags=["Classes"])
api_router.include_router(students.router, prefix="/students", tags=["Students"])
api_router.include_router(
    enrollments.router, prefix="/enrollments", tags=["Enrollments"]
)
api_router.include_router(reports.router, prefix="/reports", tags=["Reports"])
api_router.include_router(
    activities.router, prefix="/activities", tags=["Activities"]
)
api_router.include_router(
    activity_grades.router, prefix="/activity-grades", tags=["Activity Grades"]
)
api_router.include_router(
    school_profiles.router, prefix="/school-profiles", tags=["School Profiles"]
)
