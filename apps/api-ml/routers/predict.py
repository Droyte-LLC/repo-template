from fastapi import APIRouter

router = APIRouter()

@router.get("/predict")
async def predict():
    return {"result": "This is a dummy prediction"}
