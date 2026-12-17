from fastapi import APIRouter, Depends
from bson import ObjectId
from datetime import datetime

from app.database import get_db
from app.schemas.contact import ContactCreate, ContactResponse

router = APIRouter()


@router.post("/", response_model=ContactResponse)
async def submit_contact(contact_data: ContactCreate, db=Depends(get_db)):
    contact_dict = {
        "name": contact_data.name,
        "email": contact_data.email,
        "subject": contact_data.subject,
        "message": contact_data.message,
        "created_at": datetime.utcnow()
    }
    
    result = await db.contacts.insert_one(contact_dict)
    contact_dict["_id"] = result.inserted_id
    
    return ContactResponse(
        id=str(result.inserted_id),
        name=contact_data.name,
        email=contact_data.email,
        subject=contact_data.subject,
        message=contact_data.message,
        created_at=contact_dict["created_at"]
    )
