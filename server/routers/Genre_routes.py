from fastapi import APIRouter, status
from fastapi.responses import JSONResponse
import traceback
from server.controllers.Genre_controller import (
    get_all_genres,
)

router = APIRouter(prefix="/genre", tags=["Genre"])

@router.get("/")
def all_genres():
    try:
        genres_from_db = get_all_genres()
        genres = [
            {
                "id": g["id"],
                "name": g["name"],
                "slug": g["slug"],
            }
            for g in genres_from_db
        ]
        return {"genres": genres}
    except Exception as e:
        print("Error fetching genres:", e)
        traceback.print_exc()
        return JSONResponse(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            content={"message": f"Internal server error: {str(e)}"},
        )
