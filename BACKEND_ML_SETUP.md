# Backend & ML Model Setup Guide

This guide explains how to set up the backend server and train the ML model for real-time sign language recognition.

---

## 📋 Prerequisites

- Python 3.8 or higher
- MongoDB (local or MongoDB Atlas)
- Git
- Sign language dataset (videos/images of hand gestures)

---

## 🔧 Backend Setup

### Step 1: Install Python Dependencies

```bash
cd C:\Users\Rutuja\CascadeProjects\SignBridge-AI\backend

# Create virtual environment (if not already created)
python -m venv venv

# Activate virtual environment
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt
```

### Step 2: Configure Environment Variables

Copy the example environment file and edit it:

```bash
copy .env.example .env
```

Edit `backend\.env` with your settings:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/signbridge_ai
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/signbridge_ai

# JWT Secret Key (generate a random string)
SECRET_KEY=your-secret-key-here-change-this

# CORS Settings
CORS_ORIGINS=http://localhost:5173

# ML Model Paths
MODEL_PATH=ml/models/isl_model.h5
LABELS_PATH=ml/models/labels.json
```

### Step 3: Start MongoDB

**Option A: Local MongoDB**
```bash
# Install MongoDB Community Server from https://www.mongodb.com/try/download/community
# Start MongoDB service
mongod
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account and cluster
3. Get connection string
4. Update `MONGODB_URI` in `.env`

### Step 4: Start Backend Server

```bash
cd C:\Users\Rutuja\CascadeProjects\SignBridge-AI\backend
venv\Scripts\activate
python -m app.main
```

The backend will start on: http://localhost:8000

API Documentation: http://localhost:8000/docs

---

## 🤖 ML Model Setup

### Step 1: Prepare Dataset

You need a dataset of sign language gestures. The dataset should be organized as:

```
ml/dataset/
├── raw/
│   ├── ISL/
│   │   ├── A/
│   │   │   ├── video1.mp4
│   │   │   ├── video2.mp4
│   │   │   └── ...
│   │   ├── B/
│   │   ├── C/
│   │   └── ...
```

**Where to get datasets:**
- **WLASL Dataset**: https://www.kaggle.com/datasets/risangkristianto/wlasl-public-dataset
- **ISL Dataset**: Search for Indian Sign Language datasets on Kaggle or academic repositories
- **Create your own**: Record videos of hand gestures for each letter/number

### Step 2: Extract Landmarks

Use MediaPipe to extract hand landmarks from videos:

```bash
cd C:\Users\Rutuja\CascadeProjects\SignBridge-AI\ml\landmark_extraction

# Extract landmarks from dataset
python extract_landmarks.py --input ../dataset/raw/ISL --output ../dataset/processed/ISL
```

This will create processed landmark data for training.

### Step 3: Train the Model

```bash
cd C:\Users\Rutuja\CascadeProjects\SignBridge-AI\ml\training

# Train LSTM model
python train.py --dataset ../dataset/processed/ISL --model ../models/isl_lstm.h5 --labels ../models/labels.json

# Or train BiLSTM model (better accuracy)
python train.py --dataset ../dataset/processed/ISL --model ../models/isl_bilstm.h5 --labels ../models/labels.json --bilstm
```

**Training Parameters:**
- `--dataset`: Path to processed landmark data
- `--model`: Output model path
- `--labels`: Output labels JSON path
- `--bilstm`: Use BiLSTM architecture instead of LSTM
- `--epochs`: Number of training epochs (default: 50)
- `--batch-size`: Batch size (default: 32)

### Step 4: Update Backend Configuration

After training, update `backend\.env`:

```env
MODEL_PATH=ml/models/isl_bilstm.h5
LABELS_PATH=ml/models/labels.json
```

### Step 5: Test the Model

The backend will automatically load the model when it starts. Test the prediction endpoint:

```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"landmarks": [...]}'
```

---

## 🎯 Complete Workflow Summary

### For Testing Without ML Model (Current State)
- ✅ Frontend works with demo authentication
- ✅ UI is fully functional
- ❌ No real-time gesture recognition (ML model needed)
- ❌ No database storage (MongoDB needed)

### For Full Production Setup

1. **Set up MongoDB** (local or cloud)
2. **Configure backend environment variables**
3. **Start backend server** (`python -m app.main`)
4. **Prepare sign language dataset**
5. **Extract landmarks** from videos
6. **Train ML model** (LSTM/BiLSTM)
7. **Update backend with model paths**
8. **Disable demo mode** in frontend (`DEMO_MODE = false`)
9. **Test full flow** with real predictions

---

## 📁 Project Structure

```
SignBridge-AI/
├── backend/
│   ├── app/
│   │   ├── main.py              # FastAPI application
│   │   ├── database.py          # MongoDB connection
│   │   ├── routes/              # API endpoints
│   │   ├── schemas/             # Pydantic models
│   │   └── utils/               # Utilities (auth)
│   ├── requirements.txt         # Python dependencies
│   └── .env                     # Environment variables
├── frontend/
│   ├── src/
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Demo mode flag here
│   │   ├── pages/               # React pages
│   │   └── components/          # React components
│   └── package.json             # Node dependencies
└── ml/
    ├── landmark_extraction/
    │   └── extract_landmarks.py # Extract hand landmarks
    ├── training/
    │   ├── model.py             # Model architectures
    │   └── train.py             # Training script
    ├── inference/
    │   └── predict.py           # Prediction script
    ├── dataset/
    │   ├── raw/                 # Original videos
    │   └── processed/           # Extracted landmarks
    └── models/                  # Trained models (.h5 files)
```

---

## 🔍 Troubleshooting

### Backend Won't Start
- Check MongoDB is running
- Verify `.env` file exists and has correct values
- Check Python dependencies are installed

### MongoDB Connection Error
- Ensure MongoDB service is running
- Check connection string in `.env`
- For MongoDB Atlas, whitelist your IP address

### Model Training Fails
- Verify dataset path is correct
- Ensure landmarks have been extracted first
- Check TensorFlow/Keras is installed
- Reduce batch size if memory error

### Frontend Can't Connect to Backend
- Check backend is running on port 8000
- Verify CORS settings in `.env`
- Check API URL in frontend (`src/services/api.js`)

---

## 📚 Additional Resources

- **MediaPipe Hands**: https://google.github.io/mediapipe/solutions/hands.html
- **TensorFlow/Keras**: https://www.tensorflow.org/guide/keras
- **FastAPI Documentation**: https://fastapi.tiangolo.com
- **MongoDB Documentation**: https://docs.mongodb.com

---

## 🚀 Quick Start Commands

```bash
# Terminal 1: Start Backend
cd C:\Users\Rutuja\CascadeProjects\SignBridge-AI\backend
venv\Scripts\activate
python -m app.main

# Terminal 2: Start Frontend
cd C:\Users\Rutuja\CascadeProjects\SignBridge-AI\frontend
npm run dev

# Terminal 3: Train Model (when dataset is ready)
cd C:\Users\Rutuja\CascadeProjects\SignBridge-AI\ml\training
python train.py --dataset ../dataset/processed/ISL --model ../models/isl_bilstm.h5 --labels ../models/labels.json --bilstm
```

---

## ⚠️ Important Notes

1. **Demo Mode**: Currently enabled in `frontend/src/context/AuthContext.jsx`. Set `DEMO_MODE = false` to use real backend.

2. **Dataset Quality**: Model accuracy depends on dataset quality. Use diverse, clear videos of hand gestures.

3. **Training Time**: Model training can take several hours depending on dataset size and hardware.

4. **GPU Acceleration**: For faster training, use GPU with CUDA-enabled TensorFlow.

5. **Security**: Change `SECRET_KEY` in production. Use environment variables for sensitive data.
