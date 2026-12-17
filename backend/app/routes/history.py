from fastapi import APIRouter, Depends, HTTPException, status
from bson import ObjectId
from typing import List

from app.database import get_db
from app.schemas.translation import TranslationResponse
from app.utils.auth import get_current_user

router = APIRouter()


@router.get("/", response_model=List[TranslationResponse])
async def get_history(
    current_user: dict = Depends(get_current_user),
    db=Depends(get_db)
):
    translations = await db.translations.find(
        {"user_id": current_user["user_id"]}
    ).sort("created_at", -1).to_list(length=100)
    
    return [
        TranslationResponse(
            id=str(t["_id"]),
            user_id=t["user_id"],
            text=t["text"],
            language=t["language"],
            status=t["status"],
            created_at=t["created_at"]
        )
        for t in translations
    ]


@router.delete("/{translation_id}")
async def delete_translation(
    translation_id: str,
    current_user: dict = Depends(get_current_user),
    db=Depends(get_db)
):
    try:
        object_id = ObjectId(translation_id)
    except:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Invalid translation ID"
        )
    
    translation = await db.translations.find_one({
        "_id": object_id,
        "user_id": current_user["user_id"]
    })
    
    if not translation:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Translation not found"
        )
    
    await db.translations.delete_one({"_id": object_id})
    
    return {"message": "Translation deleted successfully"}


@router.delete("/")
async def delete_all_history(
    current_user: dict = Depends(get_current_user),
    db=Depends(get_db)
):
    result = await db.translations.delete_many({
        "user_id": current_user["user_id"]
    })
    
    return {"message": f"Deleted {result.deleted_count} translations"}
