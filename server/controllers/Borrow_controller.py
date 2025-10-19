from server.models.Borrow import Borrow

def get_user_borrowed_book(user_id: int):
    return Borrow.get_borrowed_book(user_id)

def add_borrowed_book(user_id: int, book_id: int):
    return Borrow.borrow_book(user_id, book_id)

def remove_borrowed_book(user_id: int, book_id: int):
    return Borrow.return_book(user_id, book_id)

def get_borrow_history_by_admin():
    return Borrow.get_borrow_history()
def get_stastic_dashboard():
    return Borrow.statistics_dashboard()