from fastapi import FastAPI
from routers import health, predict

app = FastAPI(title="ML API Service", version="0.1.0")

app.include_router(health.router)
app.include_router(predict.router)
