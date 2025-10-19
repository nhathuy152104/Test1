from fastapi import APIRouter, HTTPException, Request, status
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from server.controllers.User_controller import signup_user, delete_user, get_all_user_admin,update_user_profile_admi
from server.controllers.Book_controller import add_book, delete_book, update_book
from server.controllers.Borrow_controller import get_borrow_history_by_admin, get_stastic_dashboard

router = APIRouter(prefix="/admin", tags=["Admin"])

class SignupRequest(BaseModel):
    username: str
    email: str
    password: str
    fullname: str
    role: str


class UpdateUserRequest(BaseModel):
    username: str
    email: str
    fullname: str
    password: str | None = None  # optional for editing

class AddBookRequest(BaseModel):
    title: str
    author: str
    genre: str
    year: int
    quantity: int
    coverurl: str

@router.get("/users")
def get_all_user(request:Request):
    role = "admin"

    if role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin authorization required."
        )
    result = get_all_user_admin()
    return JSONResponse(content=result, status_code=status.HTTP_200_OK)


@router.post("/createuser")
def create_new_user(req: SignupRequest, request: Request):
    role = "admin"

    # Check admin privilege
    if role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin authorization required."
        )

    # Create the user
    result = signup_user(req.username, req.email, req.password, req.fullname, req.role)

    if result.get("success"):
        return JSONResponse(
            content={"success": True, "message": "User created successfully"},
            status_code=status.HTTP_201_CREATED
        )

    # If failed, return the error
    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail=result.get("error", "Signup failed")
    )
@router.put("/changeuserprofile/{user_id}")
def change_user_profile(req: SignupRequest, request: Request, user_id: int):
    role = "admin"

    if role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin authorization required."
        )

    result = update_user_profile_admi(req.username, req.password, req.email, req.fullname, user_id)

    if result.get("success"):
        return JSONResponse(
            content={"success": True, "message": "User updated successfully"},
            status_code=status.HTTP_200_OK
        )

    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail=result.get("error", "Update failed")
    )
@router.delete("/deleteuser/{user_id}")
def remove_user(user_id):
    role = 'admin'

    if role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin authorization required."
        )
    result = delete_user(user_id)
    if result.get("success"):
        return JSONResponse(
            content={"success": True, "message": "User removed"},
            status_code=status.HTTP_200_OK
        )

    # If failed, return the error
    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail=result.get("error", "Deletion failed")
    )

@router.post("/addbook")
def add_new_book(req: AddBookRequest, request: Request):
    role = "admin"

    # Check admin privilege
    if role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin authorization required."
        )

    data = {
        "title": req.title,
        "author": req.author,
        "year": req.year,
        "genre": req.genre,
        "quantity": req.quantity,
        "coverurl": req.coverurl
    }

    # ✅ Insert the book and return its new ID
    result = add_book(data)

    if result.get("success"):
        # Fetch the new book from DB, including auto-generated id
        new_book = result.get("book")  # if add_book() already returns it

        return JSONResponse(
            content={
                "success": True,
                "message": "Book added successfully",
                "book": new_book
            },
            status_code=status.HTTP_201_CREATED
        )

    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail=result.get("error", "Add book failed")
    )

@router.delete("/deletebook/{book_id}")
def remove_book(book_id, request: Request):
    role = 'admin'

    if role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin authorization required."
        )
    result = delete_book(book_id)
    if result.get("success"):
        return JSONResponse(
            content={"success": True, "message": "Book removed"},
            status_code=status.HTTP_201_CREATED
        )

    # If failed, return the error
    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail=result.get("error", "Signup failed")
    )

@router.get("/getborrowhistory")
def get_borrow_history(request: Request):
    role = request.cookies.get("Role")

    if role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin authorization required."
        )
    result = get_borrow_history_by_admin()
    if result["success"]:
        return JSONResponse(
            content={
                "success": True,
                "message": "History returned successfully",
                "history": result["history"]
            },
            status_code=status.HTTP_201_CREATED
        )

    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail=result.get("error", "Add book failed")
    )
                  
@router.put("/updatebook/{book_id}")
def update_book_info(book_id: int, req: AddBookRequest, request: Request):
    role = request.cookies.get("Role") or "admin"

    if role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin authorization required."
        )

    data = {
        "title": req.title,
        "author": req.author,
        "year": req.year,
        "genre": req.genre,
        "quantity": req.quantity,
        "coverurl": req.coverurl,
    }

    result = update_book(book_id,data)
    if result.get("success"):
        return JSONResponse(
            content={"success": True, "message": "Book updated successfully"},
            status_code=status.HTTP_200_OK
        )

    raise HTTPException(
        status_code=status.HTTP_400_BAD_REQUEST,
        detail=result.get("error", "Book update failed")
    )

@router.get("/stasticdashboard")
def get_dastboard(request: Request):
    role = request.cookies.get("Role") or "admin"

    if role != "admin":
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Admin authorization required."
        )
    return get_stastic_dashboard()
