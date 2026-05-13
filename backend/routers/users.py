from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from auth import create_access_token, hash_password, verify_password
from database import get_db
from models import User
from response import error_response, success_response
from schemas import UserLogin, UserOut, UserRegister

router = APIRouter(prefix="/api/users", tags=["users"])


@router.post("/register")
def register(data: UserRegister, db: Session = Depends(get_db)):
    existing = db.query(User).filter(User.phone == data.phone).first()
    if existing:
        return error_response("该手机号已被注册")

    user = User(
        phone=data.phone,
        password_hash=hash_password(data.password),
        nickname=data.nickname,
    )
    db.add(user)
    db.commit()
    db.refresh(user)

    token = create_access_token(user.id)
    return success_response(
        "注册成功",
        {
            "token": token,
            "user": UserOut.model_validate(user).model_dump(),
        },
    )


@router.post("/login")
def login(data: UserLogin, db: Session = Depends(get_db)):
    user = db.query(User).filter(User.phone == data.phone).first()
    if not user or not verify_password(data.password, user.password_hash):
        return error_response("手机号或密码错误")

    token = create_access_token(user.id)
    return success_response(
        "登录成功",
        {
            "token": token,
            "user": UserOut.model_validate(user).model_dump(),
        },
    )
