import cv2
import mediapipe as mp
import numpy as np
import os
from pathlib import Path


class LandmarkExtractor:
    def __init__(self):
        self.mp_hands = mp.solutions.hands
        self.hands = self.mp_hands.Hands(
            static_image_mode=False,
            max_num_hands=2,
            min_detection_confidence=0.7,
            min_tracking_confidence=0.5
        )
        self.mp_drawing = mp.solutions.drawing_utils
    
    def extract_landmarks_from_image(self, image_path):
        """Extract landmarks from a single image"""
        image = cv2.imread(str(image_path))
        if image is None:
            return None
        
        image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
        results = self.hands.process(image_rgb)
        
        if results.multi_hand_landmarks:
            landmarks = []
            for hand_landmarks in results.multi_hand_landmarks:
                # Extract 21 landmarks (x, y, z) for each hand
                hand_data = []
                for lm in hand_landmarks.landmark:
                    hand_data.extend([lm.x, lm.y, lm.z])
                landmarks.append(hand_data)
            return landmarks
        return None
    
    def extract_landmarks_from_video(self, video_path, sequence_length=30):
        """Extract landmark sequences from video"""
        cap = cv2.VideoCapture(str(video_path))
        sequence = []
        
        while len(sequence) < sequence_length and cap.isOpened():
            ret, frame = cap.read()
            if not ret:
                break
            
            frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            results = self.hands.process(frame_rgb)
            
            if results.multi_hand_landmarks:
                frame_landmarks = []
                for hand_landmarks in results.multi_hand_landmarks:
                    hand_data = []
                    for lm in hand_landmarks.landmark:
                        hand_data.extend([lm.x, lm.y, lm.z])
                    frame_landmarks.extend(hand_data)
                sequence.append(frame_landmarks)
        
        cap.release()
        
        if len(sequence) == sequence_length:
            return np.array(sequence)
        return None
    
    def extract_from_dataset(self, dataset_path, output_path):
        """Extract landmarks from entire dataset"""
        output_path = Path(output_path)
        output_path.mkdir(parents=True, exist_ok=True)
        
        for gesture_dir in Path(dataset_path).iterdir():
            if gesture_dir.is_dir():
                gesture_name = gesture_dir.name
                gesture_output = output_path / gesture_name
                gesture_output.mkdir(exist_ok=True)
                
                for video_file in gesture_dir.glob("*.mp4"):
                    landmarks = self.extract_landmarks_from_video(video_file)
                    if landmarks is not None:
                        output_file = gesture_output / f"{video_file.stem}.npy"
                        np.save(output_file, landmarks)
                        print(f"Extracted: {video_file}")
    
    def normalize_landmarks(self, landmarks):
        """Normalize landmarks to reduce variation"""
        if len(landmarks) == 0:
            return landmarks
        
        landmarks = np.array(landmarks)
        
        # Normalize by wrist position (landmark 0)
        wrist = landmarks[0:3]
        landmarks = landmarks - wrist
        
        # Scale normalization
        max_dist = np.max(np.abs(landmarks))
        if max_dist > 0:
            landmarks = landmarks / max_dist
        
        return landmarks


if __name__ == "__main__":
    extractor = LandmarkExtractor()
    
    # Example usage
    dataset_path = "../dataset/ISL"
    output_path = "../ml/dataset/processed/ISL"
    
    print("Extracting landmarks from dataset...")
    extractor.extract_from_dataset(dataset_path, output_path)
    print("Landmark extraction completed!")
