from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING
import os
from dotenv import load_dotenv

load_dotenv()

MONGODB_URI = os.getenv("MONGODB_URI", "mongodb://localhost:27017/signbridge_ai")
client = None
database = None


async def init_db():
    global client, database
    try:
        client = AsyncIOMotorClient(MONGODB_URI)
        database = client.signbridge_ai
        
        # Create indexes
        await database.users.create_index("email", unique=True)
        await database.translations.create_index("user_id")
        await database.translations.create_index("created_at")
        await database.contacts.create_index("created_at")
        
        print("Database connected successfully")
    except Exception as e:
        print(f"Database connection error: {e}")


async def get_db():
    return database
