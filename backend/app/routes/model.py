from fastapi import APIRouter
import os
from dotenv import load_dotenv

load_dotenv()

router = APIRouter()


@router.get("/status")
async def get_model_status():
    """
    Get the status of the ML model.
    Returns information about whether the model is loaded and available.
    """
    model_path = os.getenv("MODEL_PATH", "../ml/models")
    
    # Check if model directory exists
    model_exists = os.path.exists(model_path)
    
    # Check if trained model file exists
    model_file = os.path.join(model_path, "gesture_model.h5")
    is_trained = os.path.exists(model_file)
    
    return {
        "status": "loaded" if is_trained else "not_loaded",
        "model_path": model_path,
        "is_trained": is_trained,
        "message": "Model is ready for predictions" if is_trained else "Model needs to be trained. Please run the training script."
    }


@router.get("/metrics")
async def get_model_metrics():
    """
    Get model performance metrics.
    Returns accuracy, precision, recall, and F1-score if available.
    """
    # TODO: Load actual metrics from training results
    # This would read from a metrics file saved during training
    
    return {
        "accuracy": 0.0,
        "precision": 0.0,
        "recall": 0.0,
        "f1_score": 0.0,
        "message": "No metrics available. Train the model to generate metrics."
    }
