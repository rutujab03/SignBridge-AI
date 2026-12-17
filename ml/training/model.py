import tensorflow as tf
from tensorflow import keras
from tensorflow.keras import layers
import numpy as np


def create_lstm_model(input_shape, num_classes):
    """
    Create LSTM model for gesture recognition
    input_shape: (sequence_length, num_features)
    num_classes: number of gesture classes
    """
    model = keras.Sequential([
        layers.Input(shape=input_shape),
        
        # LSTM layers for temporal feature learning
        layers.LSTM(128, return_sequences=True, activation='relu'),
        layers.Dropout(0.2),
        
        layers.LSTM(64, return_sequences=False, activation='relu'),
        layers.Dropout(0.2),
        
        # Dense layers
        layers.Dense(64, activation='relu'),
        layers.Dropout(0.3),
        
        layers.Dense(32, activation='relu'),
        layers.Dropout(0.3),
        
        # Output layer
        layers.Dense(num_classes, activation='softmax')
    ])
    
    model.compile(
        optimizer='adam',
        loss='sparse_categorical_crossentropy',
        metrics=['accuracy']
    )
    
    return model


def create_bilstm_model(input_shape, num_classes):
    """
    Create Bidirectional LSTM model for gesture recognition
    """
    model = keras.Sequential([
        layers.Input(shape=input_shape),
        
        # Bidirectional LSTM layers
        layers.Bidirectional(layers.LSTM(128, return_sequences=True, activation='relu')),
        layers.Dropout(0.2),
        
        layers.Bidirectional(layers.LSTM(64, return_sequences=False, activation='relu')),
        layers.Dropout(0.2),
        
        # Dense layers
        layers.Dense(64, activation='relu'),
        layers.Dropout(0.3),
        
        layers.Dense(32, activation='relu'),
        layers.Dropout(0.3),
        
        # Output layer
        layers.Dense(num_classes, activation='softmax')
    ])
    
    model.compile(
        optimizer='adam',
        loss='sparse_categorical_crossentropy',
        metrics=['accuracy']
    )
    
    return model


if __name__ == "__main__":
    # Example usage
    sequence_length = 30
    num_features = 42  # 21 landmarks * 2 hands (x, y, z) = 63, or 21 * 2 = 42 for one hand
    num_classes = 10  # Example: 10 gestures
    
    input_shape = (sequence_length, num_features)
    
    model = create_lstm_model(input_shape, num_classes)
    model.summary()
    
    print("\n" + "="*50 + "\n")
    
    bilstm_model = create_bilstm_model(input_shape, num_classes)
    bilstm_model.summary()
