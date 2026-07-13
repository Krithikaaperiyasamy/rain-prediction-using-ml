import os
import requests
from fastapi import FastAPI, Request
from fastapi.middleware.cors import CORSMiddleware
import google.auth
import google.auth.transport.requests

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

PROJECT_ID = "innate-bonfire-501615-s6"
REGION = "us-central1"
ENDPOINT_ID = "6320160511979683840"

VERTEX_URL = (
    f"https://{REGION}-aiplatform.googleapis.com/v1/projects/{PROJECT_ID}"
    f"/locations/{REGION}/endpoints/{ENDPOINT_ID}:predict"
)


def get_access_token():
    credentials, _ = google.auth.default()
    auth_req = google.auth.transport.requests.Request()
    credentials.refresh(auth_req)
    return credentials.token


@app.get("/health")
def health():
    return "OK"


@app.post("/predict")
async def predict(request: Request):
    weather_data = await request.json()

    token = get_access_token()
    response = requests.post(
        VERTEX_URL,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
        },
        json={"instances": [weather_data]},
    )

    return response.json()
