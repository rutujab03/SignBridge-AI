from fastapi import APIRouter
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()


@router.get("/")
async def get_languages():
    """
    Get list of supported sign languages.
    """
    return {
        "languages": [
            {
                "code": "ISL",
                "name": "Indian Sign Language",
                "status": "available",
                "default": True
            },
            {
                "code": "ASL",
                "name": "American Sign Language",
                "status": "coming_soon",
                "default": False
            }
        ]
    }


@router.get("/{language_code}/status")
async def get_language_status(language_code: str):
    """
    Get status of a specific sign language model.
    """
    supported_languages = ["ISL", "ASL"]
    
    if language_code not in supported_languages:
        return {
            "code": language_code,
            "status": "not_supported",
            "message": f"Language {language_code} is not supported"
        }
    
    model_path = os.getenv("MODEL_PATH", "../ml/models")
    language_model_path = os.path.join(model_path, language_code.lower())
    model_exists = os.path.exists(language_model_path)
    
    if language_code == "ISL":
        return {
            "code": language_code,
            "name": "Indian Sign Language",
            "status": "configured" if model_exists else "needs_training",
            "model_path": language_model_path,
            "message": "ISL model is available" if model_exists else "ISL model needs to be trained"
        }
    else:
        return {
            "code": language_code,
            "name": "American Sign Language",
            "status": "coming_soon",
            "message": "ASL support is coming soon"
        }
