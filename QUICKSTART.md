# Quick Start Guide

Get your AI Video Dubbing application running in minutes!

## Prerequisites

- Python 3.8 or higher
- Node.js 18 or higher
- FFmpeg (for video processing)

## Installation

### Option 1: Automated Setup (Recommended)

```bash
# Run the setup script
./setup.sh

# Start the application
./start.sh
```

### Option 2: Manual Setup

#### 1. Install Backend Dependencies

```bash
cd backend
pip install -r requirements.txt
cd ..
```

#### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
cd ..
```

#### 3. Configure Environment (Optional)

```bash
cp backend/.env.example backend/.env
# Edit backend/.env if you need to add API keys
```

## Running the Application

### Start Both Servers

```bash
./start.sh
```

### Or Start Manually

**Terminal 1 - Backend:**
```bash
cd backend
python3 main.py
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

## Access the Application

- **Frontend UI:** http://localhost:3000
- **Backend API:** http://localhost:8000
- **API Documentation:** http://localhost:8000/docs

## Using the Application

1. **Open** http://localhost:3000 in your browser
2. **Select** target language (Hindi or Urdu)
3. **Upload** your video file (drag & drop or click to browse)
4. **Click** "Start Dubbing" button
5. **Wait** for processing to complete (progress bar shows status)
6. **Download** your dubbed video

## Supported Video Formats

- MP4
- AVI
- MOV
- MKV
- WEBM

## Troubleshooting

### FFmpeg Not Found

**Linux (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install ffmpeg
```

**macOS:**
```bash
brew install ffmpeg
```

**Windows:**
Download from https://ffmpeg.org/download.html

### Port Already in Use

If port 8000 or 3000 is already in use:

**Backend (change port in main.py):**
```python
uvicorn.run(app, host="0.0.0.0", port=8001)
```

**Frontend (change port):**
```bash
PORT=3001 npm run dev
```

### Python Dependencies Fail

```bash
pip install --upgrade pip
pip install -r requirements.txt
```

## Processing Time

Processing time depends on:
- Video length
- System resources (CPU/GPU)
- Video quality

Typical processing time: 2-5x the video duration

## Need Help?

- Check the main [README.md](README.md) for detailed documentation
- Review API documentation at http://localhost:8000/docs
- Check console logs for error messages

## Next Steps

- Try dubbing a short video clip first
- Experiment with both Hindi and Urdu
- Check the output quality
- Adjust settings as needed

Enjoy dubbing your videos! 🎬🎤
