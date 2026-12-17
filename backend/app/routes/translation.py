from fastapi import APIRouter, Depends, HTTPException, status
from bson import ObjectId
from datetime import datetime

from app.database import get_db
from app.schemas.translation import TranslationCreate, TranslationResponse, PredictionRequest, PredictionResponse
from app.utils.auth import get_current_user

router = APIRouter()


@router.post("/predict", response_model=PredictionResponse)
async def predict_gesture(
    request: PredictionRequest,
    current_user: dict = Depends(get_current_user),
    db=Depends(get_db)
):
    """
    Predict gesture from hand landmarks.
    This endpoint will use the trained ML model for prediction.
    Currently returns a placeholder response.
    """
    try:
        # TODO: Implement actual ML model prediction
        # This will call the ML service to process landmarks and return prediction
        
        # Placeholder response - replace with actual model inference
        return PredictionResponse(
            gesture="hello",
            confidence=0.95,
            language=request.language
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail=f"Prediction failed: {str(e)}"
        )


@router.post("/", response_model=TranslationResponse)
async def save_translation(
    translation_data: TranslationCreate,
    current_user: dict = Depends(get_current_user),
    db=Depends(get_db)
):
    translation_dict = {
        "user_id": current_user["user_id"],
        "text": translation_data.text,
        "language": translation_data.language,
        "status": translation_data.status,
        "created_at": datetime.utcnow()
    }
    
    result = await db.translations.insert_one(translation_dict)
    translation_dict["_id"] = result.inserted_id
    
    return TranslationResponse(
        id=str(result.inserted_id),
        user_id=current_user["user_id"],
        text=translation_data.text,
        language=translation_data.language,
        status=translation_data.status,
        created_at=translation_dict["created_at"]
    )
