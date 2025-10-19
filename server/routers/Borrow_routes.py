from fastapi import APIRouter, Request, status
from fastapi.responses import JSONResponse
from server.controllers.Borrow_controller import get_user_borrowed_book, add_borrowed_book, remove_borrowed_book

router = APIRouter(prefix="/borrow", tags=["Borrow"])

@router.get("/")
def my_borrowed_books(request: Request):
    user_id = 6
    if not user_id:
        return JSONResponse(content={"error": "Unauthorized"}, status_code=status.HTTP_401_UNAUTHORIZED)
    
    books = get_user_borrowed_book(int(user_id))
    books_formatted = [
        {
            "id": b["id"],
            "title": b["title"],
            "author": b["author"],
            "borrowedDate": b["borrowed_at"],
            "dueDate": b["returned_at"],
            "status": "borrowed" if b["returned_at"] is None else "returned"
        }
        for b in books
    ]
    return books_formatted

@router.post("/add/{book_id}")
def borrow(request: Request, book_id: int):
    user_id = 2
    if not user_id:
        return JSONResponse(content={"error": "Unauthorized"}, status_code=status.HTTP_401_UNAUTHORIZED)
    
    try:
        add_borrowed_book(int(user_id), book_id)
        return {"message": f"Book {book_id} borrowed successfully"}
    except Exception as e:
        return JSONResponse(content={"error": str(e)}, status_code=status.HTTP_400_BAD_REQUEST)

@router.delete("/return/{book_id}")
def return_borrowed_book(request: Request, book_id: int):
    user_id = 2
    if not user_id:
        return JSONResponse(content={"error": "Unauthorized"}, status_code=status.HTTP_401_UNAUTHORIZED)
    
    try:
        remove_borrowed_book(int(user_id), book_id)
        return {"message": f"Book {book_id} returned successfully"}
    except Exception as e:
        return JSONResponse(content={"error": str(e)}, status_code=status.HTTP_400_BAD_REQUEST)
