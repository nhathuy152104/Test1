import os
from dotenv import load_dotenv

from fastapi import FastAPI
from starlette.middleware.sessions import SessionMiddleware
from fastapi.middleware.cors import CORSMiddleware
load_dotenv()

app = FastAPI()

# Serve built frontend (replace path if needed)
app.add_middleware( 
    CORSMiddleware, 
    allow_origins=["http://127.0.0.1:5173"], 
    allow_credentials=True, 
    allow_methods=["*"], 
    allow_headers=["*"], 
)

app.add_middleware(SessionMiddleware, secret_key="your-secret-key")


from server.routers.User_routes import router as user_router
from server.routers.Book_routes import router as book_router
from server.routers.Genre_routes import router as genre_router
from server.routers.Favourite_route import router as favourite_route
from server.routers.Borrow_routes import router as borrow_router
from server.routers.Admin_routes import router as admin_router

# Register routers
app.include_router(user_router, prefix="/api")
app.include_router(book_router, prefix="/api")
app.include_router(genre_router, prefix="/api")
app.include_router(favourite_route, prefix="/api")
app.include_router(admin_router, prefix="/api")
app.include_router(borrow_router, prefix="/api")

# Default route

@app.get("/") 
def home(): 
    return {"message": "Welcome to the Book Library API"}