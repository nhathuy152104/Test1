from fastapi import APIRouter, HTTPException
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from server.controllers.User_controller import login_user, signup_user

router = APIRouter(prefix="/user", tags=["User"])

class LoginRequest(BaseModel):
    username: str
    password: str

class SignupRequest(BaseModel):
    username: str
    email: str
    password: str
    education: str
    role: str

@router.post("/login")
def login_api(req: LoginRequest):
    id, role = login_user(req.username, req.password)
    if not id:
        return JSONResponse(
            content={"success": False, "message": "Tên đăng nhập hoặc mật khẩu không đúng"},
            status_code=401
        )
    response = JSONResponse(
        content={"success": True, "id": id, "role": role}
    )
    response.set_cookie(key="UserID", value=str(id), httponly=True, secure=False, samesite="lax")
    response.set_cookie(key="Role", value=role, httponly=True, secure=False, samesite="lax")
    return response

@router.post("/signup")
def signup_api(req: SignupRequest):
    result = signup_user(req.username, req.email, req.password, req.education, req.role)
    if result.get("success"):
        return {"success": True}
    raise HTTPException(status_code=400, detail=result.get("error", "Signup failed"))
