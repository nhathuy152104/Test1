from fastapi import APIRouter, Request, status
from fastapi.responses import JSONResponse
from server.controllers.Favourite_controller import get_user_favourites, add_user_favourite, remove_user_favourite

router = APIRouter(prefix="/favourite", tags=["Favourite"])

@router.get("/")
def my_favourites(request: Request):
    print(request.cookies)  # see what cookies are actually received
    print(request.cookies.get("UserID"))  # see what cookies are actually received

    user_id = request.cookies.get("UserID")
    if not user_id:
        return JSONResponse(content={"error": "Unauthorized"}, status_code=status.HTTP_401_UNAUTHORIZED)
    books = get_user_favourites(int(user_id))
    books_formatted = [
        {
            "id": b["id"],
            "title": b["title"],
            "author": b["author"],
            "year": b["year"],
            "genre": b["genre"],
            "total": b["quantity"],
            "remaining": b["remaining"],
            "rating": b["rating"],
            "coverUrl": b["coverurl"]
        }
        for b in books
    ]
    return {"favourites": books_formatted}

@router.post("/add/{book_id}")
def add(request: Request, book_id: int):
    user_id = request.cookies.get("UserID")
    if not user_id:
        return JSONResponse(content={"error": "Unauthorized"}, status_code=status.HTTP_401_UNAUTHORIZED)
    add_user_favourite(int(user_id), book_id)
    return {"message": "Book added to favourites"}

@router.delete("/remove/{book_id}")
def remove(request: Request, book_id: int):
    user_id = request.cookies.get("UserID")
    if not user_id:
        return JSONResponse(content={"error": "Unauthorized"}, status_code=status.HTTP_401_UNAUTHORIZED)
    remove_user_favourite(int(user_id), book_id)
    return {"message": "Book removed from favourites"}
