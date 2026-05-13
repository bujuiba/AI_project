from typing import Any, Optional


def success_response(message: str = "操作成功", data: Any = None) -> dict:
    return {"code": "success", "message": message, "data": data}


def error_response(message: str) -> dict:
    return {"code": "error", "message": message}
