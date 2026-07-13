import os
import joblib
import pandas as pd
from fastapi import FastAPI, Request
from google.cloud import storage

BUCKET_NAME = "innate-bonfire-501615-s6-rain-artifacts"
PREFIX = "rain_model"
LOCAL_DIR = "/tmp/model"

app = FastAPI()

_model = _num_imputer = _cat_imputer = _columns = _num_cols = _cat_cols = None


def _load_artifacts():
    global _model, _num_imputer, _cat_imputer, _columns, _num_cols, _cat_cols

    if _model is not None:
        return

    os.makedirs(LOCAL_DIR, exist_ok=True)

    client = storage.Client()
    bucket = client.bucket(BUCKET_NAME)

    files = [
        "model.pkl",
        "num_imputer.pkl",
        "cat_imputer.pkl",
        "columns.pkl",
        "num_cols.pkl",
        "cat_cols.pkl"
    ]

    for f in files:
        local_path = os.path.join(LOCAL_DIR, f)
        bucket.blob(f"{PREFIX}/{f}").download_to_filename(local_path)

    _model = joblib.load(os.path.join(LOCAL_DIR, "model.pkl"))
    _num_imputer = joblib.load(os.path.join(LOCAL_DIR, "num_imputer.pkl"))
    _cat_imputer = joblib.load(os.path.join(LOCAL_DIR, "cat_imputer.pkl"))
    _columns = joblib.load(os.path.join(LOCAL_DIR, "columns.pkl"))
    _num_cols = joblib.load(os.path.join(LOCAL_DIR, "num_cols.pkl"))
    _cat_cols = joblib.load(os.path.join(LOCAL_DIR, "cat_cols.pkl"))


@app.get("/health")
def health():
    return {"status": "OK"}


@app.post("/predict")
async def predict(request: Request):
    _load_artifacts()

    body = await request.json()
    instances = body["instances"]

    df = pd.DataFrame(instances)

    df["Date"] = pd.to_datetime(df["Date"])
    df["Day"] = df["Date"].dt.day
    df["Month"] = df["Date"].dt.month
    df["Year"] = df["Date"].dt.year

    df[_num_cols] = _num_imputer.transform(df[_num_cols])
    df[_cat_cols] = _cat_imputer.transform(df[_cat_cols])

    df["RainToday"] = df["RainToday"].map({"Yes": 1, "No": 0})

    df["TempDiff"] = df["MaxTemp"] - df["MinTemp"]
    df["HumidityDiff"] = df["Humidity3pm"] - df["Humidity9am"]
    df["PressureDiff"] = df["Pressure3pm"] - df["Pressure9am"]

    df = pd.get_dummies(df, columns=_cat_cols, dummy_na=True)
    df = df.drop(columns=["Date"])
    df = df.reindex(columns=_columns, fill_value=0)

    preds = _model.predict(df)
    probs = _model.predict_proba(df)[:, 1]

    return {
        "predictions": [
            {
                "rain_tomorrow": bool(p),
                "probability": float(pr)
            }
            for p, pr in zip(preds, probs)
        ]
    }