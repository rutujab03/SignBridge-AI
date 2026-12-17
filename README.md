# SignBridge AI - Real-Time Sign Language to Text and Speech Converter

A comprehensive AI-powered web application that translates sign language gestures into text and speech in real-time using computer vision and deep learning.

## 🌟 Features

- **Real-Time Sign Language Recognition**: Capture gestures through webcam and translate instantly
- **AI-Powered Detection**: Uses MediaPipe for hand landmark extraction and LSTM/BiLSTM for gesture classification
- **Text-to-Speech Conversion**: Convert recognized text into natural speech output
- **Multiple Sign Languages**: Support for Indian Sign Language (ISL) and American Sign Language (ASL)
- **Translation History**: Save and manage your translation history
- **Learning Module**: Interactive sign language tutorials and references
- **User Authentication**: Secure registration and login with JWT
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## 🛠️ Technology Stack

### Frontend
- React.js with Vite
- Tailwind CSS for styling
- Lucide React for icons
- Framer Motion for animations
- React Router for navigation
- Axios for API calls

### Backend
- Python FastAPI
- MongoDB for data storage
- JWT authentication
- WebSocket support for real-time communication

### AI/ML
- OpenCV for image processing
- MediaPipe for hand landmark detection
- TensorFlow/Keras for deep learning
- LSTM/BiLSTM neural networks
- NumPy for numerical processing

## 📁 Project Structure

```
SignBridge-AI/
├── frontend/              # React frontend application
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API services
│   │   ├── context/       # React context
│   │   └── App.jsx        # Main app component
│   ├── package.json
│   └── vite.config.js
│
├── backend/               # Python FastAPI backend
│   ├── app/
│   │   ├── routes/        # API routes
│   │   ├── schemas/       # Pydantic schemas
│   │   ├── utils/         # Utility functions
│   │   └── main.py        # FastAPI app
│   ├── requirements.txt
│   └── .env.example
│
├── ml/                    # Machine Learning pipeline
│   ├── landmark_extraction/  # MediaPipe landmark extraction
│   ├── training/             # Model training scripts
│   ├── inference/             # Model inference
│   ├── dataset/               # Dataset storage
│   └── models/                # Trained models
│
└── scripts/               # Utility scripts
```

## 🚀 Installation & Setup

### Prerequisites

- Node.js (v18 or higher)
- Python (3.9 or higher)
- MongoDB (local or MongoDB Atlas)
- Git

### 1. Clone the Repository

```bash
git clone <repository-url>
cd SignBridge-AI
```

### 2. Frontend Setup

```bash
cd frontend
npm install
```

### 3. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Copy environment file
copy .env.example .env

# Edit .env with your configuration
# Set MONGODB_URI, SECRET_KEY, etc.
```

### 4. MongoDB Setup

**Option 1: Local MongoDB**
- Install MongoDB locally
- Default connection: `mongodb://localhost:27017/signbridge_ai`

**Option 2: MongoDB Atlas**
- Create a free MongoDB Atlas account
- Create a cluster
- Get your connection string
- Update `MONGODB_URI` in backend/.env

### 5. Dataset Preparation

**Important**: You need a sign language dataset to train the model.

1. Create dataset structure:
```bash
mkdir -p ml/dataset/ISL
mkdir -p ml/dataset/ASL
```

2. Organize your dataset:
```
ml/dataset/ISL/
├── hello/
│   ├── video1.mp4
│   ├── video2.mp4
│   └── ...
├── thank_you/
│   ├── video1.mp4
│   └── ...
└── ...
```

3. Extract landmarks:
```bash
cd ml/landmark_extraction
python extract_landmarks.py
```

### 6. Model Training

```bash
cd ml/training
python train.py --dataset ../dataset/processed/ISL --model_type lstm --epochs 50
```

## 🎯 Running the Application

### Start Backend Open a new terminal:
```bash
cd backend
venv\Scripts\activate  # On Windows
# or: source venv/bin/activate  # On Mac/Linux
python -m app.main
```

Backend will run on: `http://localhost:8000`

### Start Frontend

Open another terminal:
```bash
cd frontend
npm run dev
```

Frontend will run on: `http://localhost:5173`

### Access the Application

Open your browser and navigate to: `http://localhost:5173`

## 📖 Usage

1. **Register**: Create a new account
2. **Login**: Sign in with your credentials
3. **Dashboard**: View your statistics and recent activity
4. **Start Translation**:
   - Go to Translation page
   - Select sign language (ISL/ASL)
   - Click "Start Camera"
   - Allow camera permissions
   - Perform sign language gestures
   - View recognized text and speech output
5. **Save Translations**: Save important translations to history
6. **Learn Signs**: Explore the learning module

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile

### Translation
- `POST /api/translation/predict` - Predict gesture from landmarks
- `POST /api/translation/` - Save translation

### History
- `GET /api/history` - Get translation history
- `DELETE /api/history/{id}` - Delete translation
- `DELETE /api/history` - Delete all history

### Model
- `GET /api/model/status` - Get model status
- `GET /api/model/metrics` - Get model metrics

### Languages
- `GET /api/languages` - Get supported languages
- `GET /api/languages/{code}/status` - Get language status

## 📊 Model Architecture

The gesture recognition model uses:

- **Input**: Sequence of hand landmarks (30 frames × 42 features)
- **Architecture**: LSTM/BiLSTM neural network
- **Layers**:
  - LSTM(128) → Dropout(0.2)
  - LSTM(64) → Dropout(0.2)
  - Dense(64) → Dropout(0.3)
  - Dense(32) → Dropout(0.3)
  - Dense(num_classes) with softmax
- **Output**: Gesture class with confidence score

## ⚠️ Important Notes

### Dataset Requirement
This application requires a sign language dataset to train the ML model. Without a trained model, the prediction feature will not work. You must:

1. Obtain or create a sign language dataset
2. Extract landmarks using the provided script
3. Train the model using the training script
4. The model will then be available for real-time predictions

### Current Limitations
- Supports isolated sign recognition (not continuous natural language)
- Model accuracy depends on dataset quality and size
- Requires good lighting and clear hand visibility
- Facial expressions and body language not currently captured
- Sign language varies by region and individual style

### Security
- Change the default SECRET_KEY in .env before production
- Use environment variables for sensitive data
- Enable HTTPS in production
- Implement rate limiting for API endpoints

## 🐛 Troubleshooting

### Backend won't start
- Check MongoDB is running
- Verify MONGODB_URI in .env
- Ensure all dependencies are installed

### Frontend won't connect to backend
- Check backend is running on port 8000
- Verify CORS configuration
- Check proxy settings in vite.config.js

### Camera not working
- Allow camera permissions in browser
- Check if another app is using the camera
- Ensure HTTPS (required for camera in some browsers)

### Model predictions not working
- Verify model is trained and saved in ml/models/
- Check model status at `/api/model/status`
- Ensure landmarks are being extracted correctly

## 📝 Development

### Adding New Features
1. Frontend: Add new pages in `frontend/src/pages/`
2. Backend: Add new routes in `backend/app/routes/`
3. ML: Extend training pipeline in `ml/training/`

### Testing
```bash
# Frontend tests
cd frontend
npm run test

# Backend tests
cd backend
pytest
```

## 🤝 Contributing

This is a final-year Computer Engineering project. Contributions are welcome!

## 📄 License

This project is for educational purposes.

## 👥 Authors

- Final Year Computer Engineering Project

## 🙏 Acknowledgments

- MediaPipe for hand landmark detection
- TensorFlow/Keras for deep learning
- FastAPI for backend framework
- React community for frontend tools

## 📞 Support

For issues or questions, please use the contact form on the website or create an issue in the repository.

---

**Note**: This is an educational project demonstrating AI applications in accessibility. For professional use, further development with larger datasets and extensive testing would be required.
