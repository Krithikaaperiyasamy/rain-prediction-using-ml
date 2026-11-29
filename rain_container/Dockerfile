FROM python:3.11-slim

WORKDIR /app

COPY rain_container/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY rain_container/main.py .
COPY rain_container/model/ ./model/

CMD exec gunicorn -k uvicorn.workers.UvicornWorker --bind 0.0.0.0:$PORT --workers 1 --timeout 0 main:app
