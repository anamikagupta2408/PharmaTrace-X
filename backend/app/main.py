from fastapi import FastAPI
from sqlalchemy import text

from app.database.connection import engine, Base
from app.models.medicine_batch import MedicineBatch
from app.routes.medicine_routes import router as medicine_router
from fastapi.middleware.cors import CORSMiddleware
from app.models.medicine_batch import MedicineBatch
from app.models.batch_movement import BatchMovement
from app.routes.medicine_routes import router as medicine_router
from app.routes.movement_routes import router as movement_router
from app.routes.inventory_routes import router as inventory_router


# Create FastAPI application
app = FastAPI(
    title="PharmaTrace-X",
    description="AI-Powered Medicine Traceability and Emergency Supply System",
    version="1.0.0"
)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
app.include_router(medicine_router)  # Include medicine routes
app.include_router(movement_router)  # Include movement routes
app.include_router(inventory_router)  # Include inventory routes
# Create database tables
Base.metadata.create_all(bind=engine)


# Home route
@app.get("/")
def home():
    return {
        "message": "Welcome to PharmaTrace-X",
        "status": "Backend is running successfully"
    }


# Health check route
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "PharmaTrace-X"
    }


# Project information route
@app.get("/api/info")
def project_info():
    return {
        "project": "PharmaTrace-X",
        "domain": "Healthcare and Life Sciences",
        "purpose": "Medicine Traceability and Emergency Supply Management"
    }
@app.get("/health/db")
def database_health():
    try:
        with engine.connect() as connection:
            connection.execute(text("SELECT 1"))

        return {
            "database": "connected",
            "status": "healthy"
        }

    except Exception as e:
        return {
            "database": "disconnected",
            "error": str(e)
        }