from server.models.Favourite import Favourite

def get_user_favourites(user_id: int):
    return Favourite.get_favourites(user_id)

def add_user_favourite(user_id: int, book_id: int):
    return Favourite.add_favourite(user_id, book_id)

def remove_user_favourite(user_id: int, book_id: int):
    return Favourite.remove_favourite(user_id, book_id)
