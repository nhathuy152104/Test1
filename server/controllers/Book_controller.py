from server.models.Book import Book
from fastapi import HTTPException, status

def get_all_books():
    return Book.get_all()

def get_book_by_id(book_id: int):
    book = Book.get_by_id(book_id)
    if not book:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Book not found")
    return book


def add_book(data: dict):
    required_fields = ["title", "author", "year", "genre", "quantity", "coverurl"]
    if not data or not all(field in data for field in required_fields):
        return {"success": False, "error": "Missing fields"}

    return Book.add_book(data)
    
def delete_book(book_id: int):
    return Book.delete_book(book_id)
def update_book(book_id, data: dict):
    required_fields = ["title", "author", "year", "genre", "quantity", "coverurl"]
    if not data or not all(field in data for field in required_fields):
        return {"success": False, "error": "Missing fields"}

    return Book.update_book(book_id,data)
