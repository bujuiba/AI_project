from datetime import datetime
from typing import Optional

from pydantic import BaseModel, Field


class UserRegister(BaseModel):
    phone: str = Field(..., pattern=r"^1\d{10}$")
    password: str = Field(..., min_length=6)
    nickname: str = Field(..., min_length=1, max_length=50)


class UserLogin(BaseModel):
    phone: str
    password: str


class UserOut(BaseModel):
    id: int
    phone: str
    nickname: str

    model_config = {"from_attributes": True}


class ItemCreate(BaseModel):
    type: str = Field(..., pattern=r"^(lost|found)$")
    title: str = Field(..., min_length=1, max_length=100)
    description: str = Field(..., min_length=1)
    location: str = Field(..., min_length=1, max_length=200)
    date: str
    contact: str = Field(..., min_length=1, max_length=100)
    image_url: Optional[str] = None


class ItemUpdate(BaseModel):
    title: Optional[str] = Field(None, min_length=1, max_length=100)
    description: Optional[str] = Field(None, min_length=1)
    location: Optional[str] = Field(None, min_length=1, max_length=200)
    date: Optional[str] = None
    contact: Optional[str] = Field(None, min_length=1, max_length=100)
    image_url: Optional[str] = None
    status: Optional[str] = Field(None, pattern=r"^(open|closed)$")


class ItemOut(BaseModel):
    id: int
    user_id: int
    type: str
    title: str
    description: str
    location: str
    date: str
    contact: str
    image_url: Optional[str]
    status: str
    created_at: datetime
    user: Optional[UserOut] = None

    model_config = {"from_attributes": True}


class ItemListOut(BaseModel):
    id: int
    type: str
    title: str
    location: str
    date: str
    image_url: Optional[str]
    created_at: datetime

    model_config = {"from_attributes": True}


class MatchResult(BaseModel):
    id: int
    type: str
    title: str
    location: str
    date: str
    similarity: float
