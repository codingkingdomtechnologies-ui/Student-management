from fastapi import HTTPException, status
from sqlalchemy.orm import Session
from app.core.security import create_access_token, hash_password, verify_password
from app.models.location import City, Country, State
from app.repositories.user_repository import SQLAlchemyUserRepository
from app.schemas.auth import UserRegisterRequest


class AuthService:
    def __init__(self, db: Session):
        self.db = db
        self.users = SQLAlchemyUserRepository(db)

    def register(self, data: UserRegisterRequest):
        email = str(data.email).lower()
        if self.users.get_by_email(email):
            raise HTTPException(status_code=409, detail="An account with this email already exists.")

        # Verify that the selected city belongs to the selected state and country.
        country = self.db.get(Country, data.country_id)
        state = self.db.get(State, data.state_id)
        city = self.db.get(City, data.city_id)
        if not country or not state or not city:
            raise HTTPException(status_code=400, detail="Please select valid country, state and city.")
        if state.country_id != country.id or city.state_id != state.id:
            raise HTTPException(status_code=400, detail="The selected country, state and city do not match.")

        return self.users.create(data, hash_password(data.password))

    def login(self, email: str, password: str) -> str:
        user = self.users.get_by_email(email.lower())
        if not user or not verify_password(password, user.password_hash):
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Incorrect email or password.",
                headers={"WWW-Authenticate": "Bearer"},
            )
        if not user.is_active:
            raise HTTPException(status_code=403, detail="This account is inactive.")
        return create_access_token(str(user.id))
