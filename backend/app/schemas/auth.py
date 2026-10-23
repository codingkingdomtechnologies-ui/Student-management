from pydantic import BaseModel, ConfigDict, EmailStr, Field


class UserRegisterRequest(BaseModel):
    full_name: str = Field(min_length=2, max_length=120)
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)
    country_id: int = Field(gt=0)
    state_id: int = Field(gt=0)
    city_id: int = Field(gt=0)


class UserResponse(BaseModel):
    id: int
    full_name: str
    email: EmailStr
    country_id: int
    state_id: int
    city_id: int
    is_active: bool

    model_config = ConfigDict(from_attributes=True)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"


class LocationOption(BaseModel):
    id: int
    name: str

    model_config = ConfigDict(from_attributes=True)
