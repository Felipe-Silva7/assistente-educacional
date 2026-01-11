from __future__ import annotations

from typing import Optional

from app.core import security
from app.db.repositories import SupabaseUserRepository
from app.domain.schemas import UserCreate, UserCreateDB, UserInDB, UserPublic


class UsersService:
    def __init__(self, repository: SupabaseUserRepository) -> None:
        self.repository = repository

    async def create_first_user(self, user_in: UserCreate) -> UserPublic:
        existing = await self.repository.get_all(skip=0, limit=1)
        if existing:
            raise ValueError("User already exists")

        hashed_password = security.get_password_hash(user_in.password)
        create_db = UserCreateDB(
            **user_in.model_dump(exclude={"password"}), hashed_password=hashed_password
        )
        created = await self.repository.create(create_db)
        return UserPublic.model_validate(
            created.model_dump(exclude={"hashed_password"})
        )

    async def authenticate(self, email: str, password: str) -> Optional[UserInDB]:
        user = await self.repository.get_by_email(email)
        if not user:
            return None
        if not security.verify_password(password, user.hashed_password):
            return None
        return user
