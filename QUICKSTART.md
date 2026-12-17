# Quick Start Guide - SignBridge AI

## Fast Setup (Windows)

### 1. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
Frontend runs on: http://localhost:5173

### 2. Backend Setup
```bash
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
copy .env.example .env
# Edit .env with your MongoDB URI and SECRET_KEY
python -m app.main
```
Backend runs on: http://localhost:8000

### 3. MongoDB
- Install MongoDB locally OR use MongoDB Atlas (free)
- Update MONGODB_URI in backend/.env

## What's Included

✅ Complete React frontend with all pages
✅ FastAPI backend with authentication
✅ MongoDB database integration
✅ JWT authentication system
✅ ML pipeline structure (landmark extraction, training, inference)
✅ Text-to-speech functionality
✅ Translation history
✅ Learning module
✅ Responsive design

## Important Notes

⚠️ **Dataset Required**: The ML model needs a sign language dataset to train. Without a trained model, real-time predictions won't work.

📚 **To Train Model**:
1. Get sign language dataset (videos)
2. Run: `cd ml/landmark_extraction && python extract_landmarks.py`
3. Run: `cd ml/training && python train.py --dataset ../dataset/processed/ISL`

## Testing Without ML Model

You can test the UI without the ML model:
- Register and login works
- Dashboard works
- Translation page works (camera access, UI)
- History works (after backend is running)
- Learning module works
- Contact form works

Only the actual gesture prediction requires a trained model.

## Troubleshooting

**MongoDB connection error**: Check MongoDB is running and MONGODB_URI is correct
**Backend won't start**: Ensure all Python dependencies are installed
**Frontend can't connect**: Check backend is running on port 8000
**Camera not working**: Allow camera permissions in browser

## Next Steps

1. Install frontend dependencies: `cd frontend && npm install`
2. Install backend dependencies: `cd backend && pip install -r requirements.txt`
3. Set up MongoDB
4. Configure .env file
5. Start backend and frontend
6. (Optional) Train ML model with your dataset
