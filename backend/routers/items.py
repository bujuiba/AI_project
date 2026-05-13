import os
import uuid
from datetime import datetime
from typing import Optional

from fastapi import APIRouter, Depends, File, HTTPException, UploadFile
from sqlalchemy.orm import Session

from auth import get_current_user, require_user
from database import get_db
from models import Item, User
from response import error_response, success_response
from schemas import ItemCreate, ItemListOut, ItemOut, ItemUpdate

router = APIRouter(prefix="/api/items", tags=["items"])

UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)


@router.get("")
def get_items(
    type: Optional[str] = None,
    page: int = 1,
    page_size: int = 10,
    db: Session = Depends(get_db),
):
    query = db.query(Item)
    if type in ["lost", "found"]:
        query = query.filter(Item.type == type)

    total = query.count()
    items = (
        query.order_by(Item.created_at.desc())
        .offset((page - 1) * page_size)
        .limit(page_size)
        .all()
    )

    return success_response(
        "获取成功",
        {
            "items": [ItemListOut.model_validate(item).model_dump() for item in items],
            "total": total,
            "page": page,
            "page_size": page_size,
        },
    )


@router.get("/{item_id}")
def get_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        return error_response("信息不存在")

    return success_response("获取成功", ItemOut.model_validate(item).model_dump())


@router.post("")
def create_item(data: ItemCreate, db: Session = Depends(get_db), user: User = Depends(require_user)):
    item = Item(
        user_id=user.id,
        type=data.type,
        title=data.title,
        description=data.description,
        location=data.location,
        date=data.date,
        contact=data.contact,
        image_url=data.image_url,
    )
    db.add(item)
    db.commit()
    db.refresh(item)

    return success_response("发布成功", ItemOut.model_validate(item).model_dump())


@router.put("/{item_id}")
def update_item(
    item_id: int,
    data: ItemUpdate,
    db: Session = Depends(get_db),
    user: User = Depends(require_user),
):
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        return error_response("信息不存在")
    if item.user_id != user.id:
        return error_response("无权编辑此信息")

    update_data = data.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(item, key, value)

    db.commit()
    db.refresh(item)

    return success_response("更新成功", ItemOut.model_validate(item).model_dump())


@router.delete("/{item_id}")
def delete_item(item_id: int, db: Session = Depends(get_db), user: User = Depends(require_user)):
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        return error_response("信息不存在")
    if item.user_id != user.id:
        return error_response("无权删除此信息")

    db.delete(item)
    db.commit()

    return success_response("删除成功", None)


@router.post("/upload")
def upload_image(file: UploadFile = File(...), user: User = Depends(require_user)):
    if not file.content_type or not file.content_type.startswith("image/"):
        return error_response("只能上传图片文件")

    allowed_types = ["image/jpeg", "image/png", "image/gif"]
    if file.content_type not in allowed_types:
        return error_response("只支持 jpg、png、gif 格式")

    ext = file.filename.split(".")[-1] if "." in file.filename else "jpg"
    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
    random_str = uuid.uuid4().hex[:8]
    filename = f"{timestamp}_{random_str}.{ext}"
    filepath = os.path.join(UPLOAD_DIR, filename)

    with open(filepath, "wb") as f:
        f.write(file.file.read())

    return success_response("上传成功", {"url": f"/{UPLOAD_DIR}/{filename}"})
