from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from database import Base, engine
from routers import items, match, users

Base.metadata.create_all(bind=engine)

app = FastAPI(title="校园失物招领系统")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")

app.include_router(users.router)
app.include_router(items.router)
app.include_router(match.router)


@app.get("/")
def root():
    return {"message": "校园失物招领系统 API"}
