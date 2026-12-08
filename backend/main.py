
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from schemas import SolarRequest
from services.calculator import calculate_solar
from services.equipment import load_equipment


app = FastAPI(
    title="Solar Designer API",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)


@app.get("/")
def root():
    return {
        "message": "Solar Designer API is running"
    }


@app.get("/api/equipment")
def get_equipment():
    return load_equipment()


@app.post("/api/calculate")
def calculate(data: SolarRequest):
    try:
        return calculate_solar(data)

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error)
        )


@app.post("/api/optimize")
def optimize(data: SolarRequest):
    return calculate(data)
