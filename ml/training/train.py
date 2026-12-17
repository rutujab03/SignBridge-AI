import numpy as np
import tensorflow as tf
from tensorflow import keras
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, confusion_matrix
import os
import json
from pathlib import Path
from ml.training.model import create_lstm_model, create_bilstm_model


def load_dataset(dataset_path):
    """Load preprocessed landmark dataset"""
    X = []
    y = []
    labels = []
    
    dataset_path = Path(dataset_path)
    
    for label_idx, gesture_dir in enumerate(sorted(dataset_path.iterdir())):
        if gesture_dir.is_dir():
            gesture_name = gesture_dir.name
            labels.append(gesture_name)
            
            for landmark_file in gesture_dir.glob("*.npy"):
                landmarks = np.load(landmark_file)
                X.append(landmarks)
                y.append(label_idx)
    
    return np.array(X), np.array(y), labels


def train_model(dataset_path, model_type="lstm", epochs=50, batch_size=32):
    """Train the gesture recognition model"""
    print("Loading dataset...")
    X, y, labels = load_dataset(dataset_path)
    
    print(f"Dataset loaded: {len(X)} samples")
    print(f"Classes: {labels}")
    print(f"Input shape: {X.shape}")
    
    # Split dataset
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    
    X_train, X_val, y_train, y_val = train_test_split(
        X_train, y_train, test_size=0.2, random_state=42, stratify=y_train
    )
    
    print(f"Training samples: {len(X_train)}")
    print(f"Validation samples: {len(X_val)}")
    print(f"Test samples: {len(X_test)}")
    
    # Create model
    sequence_length = X.shape[1]
    num_features = X.shape[2]
    num_classes = len(labels)
    
    input_shape = (sequence_length, num_features)
    
    if model_type == "bilstm":
        model = create_bilstm_model(input_shape, num_classes)
    else:
        model = create_lstm_model(input_shape, num_classes)
    
    # Callbacks
    callbacks = [
        keras.callbacks.EarlyStopping(patience=10, restore_best_weights=True),
        keras.callbacks.ModelCheckpoint(
            '../ml/models/best_model.h5',
            save_best_only=True,
            monitor='val_accuracy'
        )
    ]
    
    # Train model
    print(f"\nTraining {model_type.upper()} model...")
    history = model.fit(
        X_train, y_train,
        validation_data=(X_val, y_val),
        epochs=epochs,
        batch_size=batch_size,
        callbacks=callbacks,
        verbose=1
    )
    
    # Evaluate model
    print("\nEvaluating model...")
    test_loss, test_accuracy = model.evaluate(X_test, y_test)
    print(f"Test accuracy: {test_accuracy:.4f}")
    
    # Generate classification report
    y_pred = model.predict(X_test)
    y_pred_classes = np.argmax(y_pred, axis=1)
    
    print("\nClassification Report:")
    print(classification_report(y_test, y_pred_classes, target_names=labels))
    
    # Save model and labels
    model.save('../ml/models/gesture_model.h5')
    
    with open('../ml/models/labels.json', 'w') as f:
        json.dump(labels, f)
    
    # Save training history
    history_dict = {
        'loss': [float(x) for x in history.history['loss']],
        'accuracy': [float(x) for x in history.history['accuracy']],
        'val_loss': [float(x) for x in history.history['val_loss']],
        'val_accuracy': [float(x) for x in history.history['val_accuracy']],
        'test_accuracy': float(test_accuracy)
    }
    
    with open('../ml/models/training_history.json', 'w') as f:
        json.dump(history_dict, f)
    
    print(f"\nModel saved to ../ml/models/gesture_model.h5")
    print(f"Labels saved to ../ml/models/labels.json")
    
    return model, history_dict


if __name__ == "__main__":
    import argparse
    
    parser = argparse.ArgumentParser()
    parser.add_argument('--dataset', type=str, default='../ml/dataset/processed/ISL')
    parser.add_argument('--model_type', type=str, default='lstm', choices=['lstm', 'bilstm'])
    parser.add_argument('--epochs', type=int, default=50)
    parser.add_argument('--batch_size', type=int, default=32)
    
    args = parser.parse_args()
    
    # Create models directory
    os.makedirs('../ml/models', exist_ok=True)
    
    # Train model
    model, history = train_model(
        args.dataset,
        model_type=args.model_type,
        epochs=args.epochs,
        batch_size=args.batch_size
    )
