# Getting Started with AI Video Dubbing

Welcome! This guide will help you get the AI Video Dubbing application up and running in minutes.

## 🎯 What You'll Build

An AI-powered application that automatically:
- Transcribes video audio to text
- Translates to Hindi or Urdu
- Generates natural-sounding dubbed audio
- Merges it back with your video

## 📋 Prerequisites

Before you begin, ensure you have:

- ✅ **Python 3.8+** - [Download](https://www.python.org/downloads/)
- ✅ **Node.js 18+** - [Download](https://nodejs.org/)
- ✅ **FFmpeg** - [Installation Guide](#installing-ffmpeg)

### Installing FFmpeg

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
Download from [ffmpeg.org](https://ffmpeg.org/download.html)

Verify installation:
```bash
ffmpeg -version
```

## 🚀 Quick Start (3 Steps)

### Step 1: Setup
```bash
./setup.sh
```

This will:
- Check prerequisites
- Install Python dependencies
- Install Node.js dependencies
- Create configuration files

### Step 2: Start
```bash
./start.sh
```

This will:
- Start the backend API server (port 8000)
- Start the frontend web server (port 3000)

### Step 3: Use
Open your browser to:
```
http://localhost:3000
```

## 🎬 Using the Application

### 1. Select Language
Choose your target language:
- **Hindi** - हिन्दी
- **Urdu** - اردو

### 2. Upload Video
- **Drag & Drop** your video file, or
- **Click to Browse** and select a file

Supported formats:
- MP4, AVI, MOV, MKV, WEBM

### 3. Start Dubbing
Click the **"Start Dubbing"** button

### 4. Monitor Progress
Watch the progress bar as your video is processed:
- 📤 Uploading (10%)
- 🎵 Extracting audio (30%)
- 📝 Transcribing (40%)
- 🌍 Translating (60%)
- 🗣️ Generating speech (75%)
- 🎬 Merging audio (90%)
- ✅ Complete (100%)

### 5. Download
Once complete, click **"Download Dubbed Video"**

## 📁 Project Structure

```
ai-video-dubbing/
├── backend/              # Python FastAPI server
│   ├── main.py          # API endpoints
│   └── video_processor.py  # Processing pipeline
│
├── frontend/            # Next.js web app
│   └── app/
│       └── page.tsx     # Main UI
│
├── setup.sh            # Setup script
├── start.sh            # Start script
└── README.md           # Full documentation
```

## 🔧 Manual Setup (Alternative)

If you prefer manual setup:

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python3 main.py
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🌐 Accessing the Application

Once running, you can access:

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend** | http://localhost:3000 | Web interface |
| **Backend API** | http://localhost:8000 | REST API |
| **API Docs** | http://localhost:8000/docs | Swagger UI |
| **API ReDoc** | http://localhost:8000/redoc | Alternative docs |

## 🧪 Testing the API

Test if the backend is working:

```bash
./test_api.sh
```

Or manually:
```bash
curl http://localhost:8000/
```

Expected response:
```json
{
  "message": "AI Video Dubbing API",
  "version": "1.0.0",
  "endpoints": {
    "upload": "/upload",
    "process": "/process",
    "status": "/status/{job_id}",
    "download": "/download/{job_id}"
  }
}
```

## 📖 Documentation

Explore more documentation:

- **[README.md](README.md)** - Complete project documentation
- **[QUICKSTART.md](QUICKSTART.md)** - Quick start guide
- **[FEATURES.md](FEATURES.md)** - Feature list and capabilities
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - System architecture
- **[DEPLOYMENT.md](DEPLOYMENT.md)** - Deployment guides
- **[PROJECT_SUMMARY.md](PROJECT_SUMMARY.md)** - Project overview

## 🎥 Example Workflow

Let's dub a sample video:

1. **Prepare a video** (e.g., `sample.mp4`)
2. **Open** http://localhost:3000
3. **Select** "Hindi" as target language
4. **Upload** `sample.mp4`
5. **Click** "Start Dubbing"
6. **Wait** for processing (typically 2-5x video duration)
7. **Download** the dubbed video

## ⚙️ Configuration

### Backend Configuration

Edit `backend/.env`:
```bash
UPLOAD_DIR=./uploads
OUTPUT_DIR=./outputs
MAX_FILE_SIZE=500000000
```

### Frontend Configuration

Edit `frontend/.env.local`:
```bash
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 🐛 Troubleshooting

### Port Already in Use

**Problem**: Port 8000 or 3000 is already in use

**Solution**:
```bash
# Find process using port
lsof -i :8000
# Kill process
kill -9 <PID>
```

### FFmpeg Not Found

**Problem**: `ffmpeg: command not found`

**Solution**: Install FFmpeg (see [Installing FFmpeg](#installing-ffmpeg))

### Python Dependencies Fail

**Problem**: `pip install` fails

**Solution**:
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

### Node Dependencies Fail

**Problem**: `npm install` fails

**Solution**:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Processing Takes Too Long

**Problem**: Video processing is very slow

**Solutions**:
- Use shorter videos for testing
- Ensure sufficient RAM (4GB minimum)
- Close other applications
- Consider using a GPU-enabled instance

## 💡 Tips & Best Practices

### For Best Results

1. **Video Quality**
   - Use clear audio
   - Minimize background noise
   - Use videos with single speaker

2. **File Size**
   - Start with short videos (< 5 minutes)
   - Keep file size under 100MB for testing
   - Larger files take longer to process

3. **Processing Time**
   - Expect 2-5x video duration
   - 1-minute video = 2-5 minutes processing
   - Be patient with longer videos

### Performance Tips

- Close unnecessary applications
- Ensure stable internet connection
- Use SSD for faster file operations
- Consider GPU acceleration for production

## 🔒 Security Notes

For development:
- ✅ Running on localhost is safe
- ✅ No authentication needed locally

For production:
- ⚠️ Add authentication
- ⚠️ Enable HTTPS
- ⚠️ Add rate limiting
- ⚠️ Use environment variables for secrets

See [DEPLOYMENT.md](DEPLOYMENT.md) for production setup.

## 🚢 Next Steps

### Learn More
1. Read the [full documentation](README.md)
2. Explore the [API documentation](http://localhost:8000/docs)
3. Check out the [architecture](ARCHITECTURE.md)

### Deploy to Production
1. Review [DEPLOYMENT.md](DEPLOYMENT.md)
2. Choose a cloud platform
3. Follow deployment guide
4. Configure security

### Contribute
1. Fork the repository
2. Make improvements
3. Submit pull requests
4. Share feedback

## 📞 Getting Help

### Resources
- 📚 Check documentation files
- 🔍 Review error messages
- 🧪 Run test scripts
- 📊 Check console logs

### Common Questions

**Q: How long does processing take?**
A: Typically 2-5x the video duration. A 1-minute video takes 2-5 minutes.

**Q: What video formats are supported?**
A: MP4, AVI, MOV, MKV, WEBM

**Q: Can I dub to other languages?**
A: Currently supports Hindi and Urdu. More languages coming soon!

**Q: Is the original video quality preserved?**
A: Yes, video quality is maintained. Only audio is replaced.

**Q: Can I use this commercially?**
A: Check the license file and terms of AI services used.

## 🎉 Success!

If you see the web interface at http://localhost:3000, you're all set!

Try dubbing your first video and experience the magic of AI-powered dubbing.

---

**Need more help?** Check out the other documentation files or open an issue on GitHub.

**Ready to deploy?** See [DEPLOYMENT.md](DEPLOYMENT.md) for production deployment guides.

**Want to contribute?** We welcome contributions! Fork the repo and submit a PR.

Happy Dubbing! 🎬🎤
