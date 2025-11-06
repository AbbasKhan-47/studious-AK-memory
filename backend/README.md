# Backend API Documentation

## Overview

FastAPI-based backend for AI video dubbing service.

## Installation

```bash
pip install -r requirements.txt
```

## Running

```bash
python main.py
```

Or with uvicorn directly:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

## API Documentation

Once running, visit:
- Swagger UI: http://localhost:8000/docs
- ReDoc: http://localhost:8000/redoc

## Environment Variables

Create a `.env` file:

```
OPENAI_API_KEY=your_key_here
UPLOAD_DIR=./uploads
OUTPUT_DIR=./outputs
MAX_FILE_SIZE=500000000
```

## Dependencies

- **fastapi**: Web framework
- **uvicorn**: ASGI server
- **openai-whisper**: Speech recognition
- **googletrans**: Translation
- **gtts**: Text-to-speech
- **pydub**: Audio manipulation
- **python-multipart**: File upload support
