from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from contextlib import asynccontextmanager
import os

from app.database import init_db
from app.routes import auth, translation, history, contact, model, language


@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    await init_db()
    yield
    # Shutdown
    pass


app = FastAPI(
    title="SignBridge AI API",
    description="Real-time sign language to text and speech conversion API",
    version="1.0.0",
    lifespan=lifespan
)

# CORS Configuration
frontend_url = os.getenv("FRONTEND_URL", "http://localhost:5173")
app.add_middleware(
    CORSMiddleware,
    allow_origins=[frontend_url],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(auth.router, prefix="/api/auth", tags=["Authentication"])
app.include_router(translation.router, prefix="/api/translation", tags=["Translation"])
app.include_router(history.router, prefix="/api/history", tags=["History"])
app.include_router(contact.router, prefix="/api/contact", tags=["Contact"])
app.include_router(model.router, prefix="/api/model", tags=["Model"])
app.include_router(language.router, prefix="/api/languages", tags=["Languages"])


@app.get("/")
async def root():
    return {
        "message": "SignBridge AI API",
        "version": "1.0.0",
        "status": "running"
    }


@app.get("/health")
async def health_check():
    return {"status": "healthy"}


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=os.getenv("HOST", "0.0.0.0"),
        port=int(os.getenv("PORT", 8000)),
        reload=True
    )
