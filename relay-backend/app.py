import os
import requests
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

ML_BACKEND_URL = os.getenv(
    "ML_BACKEND_URL",
    "https://rain-prediction-using-ml.onrender.com"
)

@app.get("/health")
def health():
    return {"status": "OK"}

@app.post("/predict")
async def predict(request: Request):
    weather_data = await request.json()

    try:
        response = requests.post(
            f"{ML_BACKEND_URL}/predict",
            json={"instances": [weather_data]},
            timeout=120
        )
        response.raise_for_status()
        return response.json()

    except requests.RequestException as error:
        raise HTTPException(
            status_code=502,
            detail=f"ML backend request failed: {error}"
        )
