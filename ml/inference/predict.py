import numpy as np
import tensorflow as tf
import json
from pathlib import Path


class GesturePredictor:
    def __init__(self, model_path='../ml/models/gesture_model.h5', labels_path='../ml/models/labels.json'):
        self.model = None
        self.labels = []
        self.model_path = model_path
        self.labels_path = labels_path
        self.load_model()
    
    def load_model(self):
        """Load trained model and labels"""
        try:
            if Path(self.model_path).exists():
                self.model = tf.keras.models.load_model(self.model_path)
                print(f"Model loaded from {self.model_path}")
            else:
                print(f"Model not found at {self.model_path}")
            
            if Path(self.labels_path).exists():
                with open(self.labels_path, 'r') as f:
                    self.labels = json.load(f)
                print(f"Labels loaded: {self.labels}")
            else:
                print(f"Labels not found at {self.labels_path}")
        except Exception as e:
            print(f"Error loading model: {e}")
    
    def predict(self, landmarks):
        """Predict gesture from landmark sequence"""
        if self.model is None:
            return None, 0.0
        
        try:
            # Reshape for model input
            landmarks = np.array(landmarks)
            if len(landmarks.shape) == 2:
                landmarks = landmarks[np.newaxis, ...]
            
            # Make prediction
            predictions = self.model.predict(landmarks, verbose=0)
            predicted_class = np.argmax(predictions[0])
            confidence = float(predictions[0][predicted_class])
            
            gesture = self.labels[predicted_class] if predicted_class < len(self.labels) else "unknown"
            
            return gesture, confidence
        except Exception as e:
            print(f"Prediction error: {e}")
            return None, 0.0
    
    def predict_sequence(self, landmark_sequence):
        """Predict gesture from a sequence of landmarks"""
        if self.model is None:
            return None, 0.0
        
        try:
            # Ensure sequence is numpy array
            sequence = np.array(landmark_sequence)
            
            # Add batch dimension if needed
            if len(sequence.shape) == 2:
                sequence = sequence[np.newaxis, ...]
            
            # Make prediction
            predictions = self.model.predict(sequence, verbose=0)
            predicted_class = np.argmax(predictions[0])
            confidence = float(predictions[0][predicted_class])
            
            gesture = self.labels[predicted_class] if predicted_class < len(self.labels) else "unknown"
            
            return gesture, confidence
        except Exception as e:
            print(f"Prediction error: {e}")
            return None, 0.0


if __name__ == "__main__":
    # Test prediction
    predictor = GesturePredictor()
    
    # Example landmark sequence (30 frames, 42 features)
    example_sequence = np.random.rand(30, 42)
    
    gesture, confidence = predictor.predict_sequence(example_sequence)
    print(f"Predicted gesture: {gesture}")
    print(f"Confidence: {confidence:.4f}")
