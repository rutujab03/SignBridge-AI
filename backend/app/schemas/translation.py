from pydantic import BaseModel, Field
from typing import Optional
from datetime import datetime


class TranslationCreate(BaseModel):
    text: str = Field(..., min_length=1)
    language: str = Field(default="ISL")
    status: str = Field(default="completed")


class TranslationResponse(BaseModel):
    id: str
    user_id: str
    text: str
    language: str
    status: str
    created_at: datetime

    class Config:
        from_attributes = True


class PredictionRequest(BaseModel):
    landmarks: list  # List of landmark sequences
    language: str = Field(default="ISL")


class PredictionResponse(BaseModel):
    gesture: str
    confidence: float
    language: str
