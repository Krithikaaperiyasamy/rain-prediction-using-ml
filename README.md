# 🌧️ Rain Prediction Using Machine Learning

## Overview
This project predicts whether it will rain the next day based on weather conditions using a machine learning model. The application includes a React frontend, a FastAPI backend, and a model deployed on Google Cloud Vertex AI.

## Technologies Used
- Python
- XGBoost
- FastAPI
- React (Vite)
- Docker
- Google Cloud Vertex AI
- Google Cloud Storage

## Project Structure

```
rain-prediction-using-ml/
├── rain_container/
├── rain_model/
├── relay-backend/
└── weather-frontend/
```

## How It Works
1. The user enters weather details in the frontend.
2. The frontend sends the data to the backend.
3. The backend forwards the request to the deployed model.
4. The model predicts whether it will rain tomorrow.
5. The prediction is displayed on the frontend.


## Screenshots

<img width="786" height="1078" alt="Screenshot 2026-07-14 011359" src="https://github.com/user-attachments/assets/725f8b0b-d50c-4066-88ec-54ed1b5160a6" />


## Live Project
https://weather-frontend-86139288264.us-central1.run.app/
