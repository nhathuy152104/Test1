from fastapi import APIRouter, Request, Depends
from fastapi.responses import JSONResponse
from fastapi import status
from server.controllers.Book_controller import (
    get_all_books,
    get_book_by_id,
    add_book,
)

router = APIRouter(prefix="/book", tags=["Book"])



@router.get("/")
def all_books():
    books_from_db = get_all_books()
    books = [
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
        for b in books_from_db
    ]
    return {"books": books}

@router.get("/{book_id}")
def book_detail(book_id: int):
    try:
        book = get_book_by_id(book_id)
        return book
    except Exception as e:
        return JSONResponse(content={"error": str(e.detail)}, status_code=e.status_code)






