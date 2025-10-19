from server.models.Genre import Genre
from fastapi import HTTPException, status

def get_all_genres():
    return Genre.get_all()