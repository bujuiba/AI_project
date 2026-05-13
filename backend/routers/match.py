from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from database import get_db
from matcher import find_matches
from models import Item
from response import error_response, success_response

router = APIRouter(prefix="/api/items", tags=["match"])


@router.get("/{item_id}/match")
def match_item(item_id: int, db: Session = Depends(get_db)):
    item = db.query(Item).filter(Item.id == item_id).first()
    if not item:
        return error_response("信息不存在")

    opposite_type = "found" if item.type == "lost" else "lost"
    candidates = db.query(Item).filter(Item.type == opposite_type, Item.status == "open").all()

    if not candidates:
        return success_response("匹配成功", {"matches": []})

    matches = find_matches(item, candidates)
    return success_response("匹配成功", {"matches": matches})
