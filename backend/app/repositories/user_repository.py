from sqlalchemy.orm import Session
from app.interfaces.user_repository import UserRepository as UserRepositoryContract
from app.models.user import User
from app.schemas.auth import UserRegisterRequest


class SQLAlchemyUserRepository(UserRepositoryContract):
    def __init__(self, db: Session):
        self.db = db

    def get_by_email(self, email: str) -> User | None:
        return self.db.query(User).filter(User.email == email.lower()).first()

    def get_by_id(self, user_id: int) -> User | None:
        return self.db.get(User, user_id)

    def create(self, data: UserRegisterRequest, password_hash: str) -> User:
        user = User(
            full_name=data.full_name.strip(),
            email=str(data.email).lower(),
            password_hash=password_hash,
            country_id=data.country_id,
            state_id=data.state_id,
            city_id=data.city_id,
        )
        self.db.add(user)
        self.db.commit()
        self.db.refresh(user)
        return user
