# AI Video Dubbing Application

Automatically dub videos and movies into Hindi or Urdu using AI technology.

## Features

- 🎬 **Video Upload**: Support for MP4, AVI, MOV, MKV, WEBM formats
- 🎤 **Speech-to-Text**: Automatic transcription using OpenAI Whisper
- 🌐 **Translation**: Translate content to Hindi or Urdu
- 🔊 **Text-to-Speech**: Generate natural-sounding dubbed audio
- 🎥 **Video Processing**: Automatic audio-video synchronization
- 📊 **Progress Tracking**: Real-time processing status updates
- 💾 **Download**: Get your dubbed video instantly

## Technology Stack

### Backend
- **FastAPI**: High-performance Python web framework
- **OpenAI Whisper**: State-of-the-art speech recognition
- **Google Translate**: Text translation
- **gTTS**: Google Text-to-Speech for audio generation
- **FFmpeg**: Video and audio processing

### Frontend
- **Next.js 15**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Modern, responsive UI design
- **React Hooks**: State management and side effects

## Prerequisites

- Python 3.8+
- Node.js 18+
- FFmpeg installed on your system
- npm or yarn

## Installation

### 1. Install FFmpeg

**Linux (Amazon Linux/RHEL/CentOS):**
```bash
sudo dnf install -y ffmpeg
```

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install -y ffmpeg
```

**macOS:**
```bash
brew install ffmpeg
```

### 2. Backend Setup

```bash
cd backend

# Install Python dependencies
pip install -r requirements.txt

# Create environment file
cp .env.example .env

# Edit .env and add your API keys if needed
```

### 3. Frontend Setup

```bash
cd frontend

# Install Node dependencies
npm install
```

## Running the Application

### Start Backend Server

```bash
cd backend
python main.py
```

The API will be available at `http://localhost:8000`

### Start Frontend Development Server

```bash
cd frontend
npm run dev
```

The web interface will be available at `http://localhost:3000`

## Usage

1. **Open the web interface** at `http://localhost:3000`
2. **Select target language** (Hindi or Urdu)
3. **Upload your video** by dragging and dropping or clicking to browse
4. **Click "Start Dubbing"** to begin processing
5. **Monitor progress** in real-time
6. **Download** your dubbed video when complete

## API Endpoints

### Upload Video
```
POST /upload
Content-Type: multipart/form-data
Body: file (video file)
```

### Process Video
```
POST /process
Content-Type: application/json
Body: {
  "job_id": "uuid",
  "target_language": "hindi" | "urdu"
}
```

### Check Status
```
GET /status/{job_id}
```

### Download Video
```
GET /download/{job_id}
```

## Project Structure

```
.
├── backend/
│   ├── main.py              # FastAPI application
│   ├── video_processor.py   # Video processing pipeline
│   ├── requirements.txt     # Python dependencies
│   ├── uploads/            # Uploaded videos
│   ├── outputs/            # Processed videos
│   ├── temp/               # Temporary files
│   └── status/             # Job status files
│
├── frontend/
│   ├── app/
│   │   ├── page.tsx        # Main application page
│   │   ├── layout.tsx      # Root layout
│   │   └── globals.css     # Global styles
│   ├── package.json        # Node dependencies
│   └── .env.local          # Environment variables
│
└── README.md
```

## Processing Pipeline

1. **Audio Extraction**: Extract audio track from video using FFmpeg
2. **Transcription**: Convert speech to text using Whisper AI
3. **Translation**: Translate text to target language (Hindi/Urdu)
4. **Speech Generation**: Generate dubbed audio using gTTS
5. **Audio Merging**: Combine new audio with original video
6. **Output**: Deliver final dubbed video

## Limitations

- Processing time depends on video length and system resources
- Audio quality depends on original video quality
- Lip-sync is not perfect (audio timing is preserved but not matched to lip movements)
- Large files may take significant time to process

## Troubleshooting

### FFmpeg not found
Make sure FFmpeg is installed and available in your system PATH:
```bash
ffmpeg -version
```

### Python dependencies fail to install
Try upgrading pip:
```bash
pip install --upgrade pip
```

### Port already in use
Change the port in `main.py` (backend) or use a different port:
```bash
uvicorn main:app --port 8001
```

## Future Enhancements

- [ ] Support for more languages
- [ ] Voice cloning for better dubbing quality
- [ ] Lip-sync adjustment
- [ ] Batch processing multiple videos
- [ ] Cloud storage integration
- [ ] Advanced audio effects
- [ ] Subtitle generation
- [ ] Multiple voice options

## License

MIT License

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## Support

For issues and questions, please open an issue on GitHub.
