from fastapi import FastAPI, File, UploadFile, HTTPException, BackgroundTasks
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
import os
import uuid
import shutil
from pathlib import Path
from typing import Optional
import json
from datetime import datetime

app = FastAPI(title="AI Video Dubbing API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = Path("./uploads")
OUTPUT_DIR = Path("./outputs")
TEMP_DIR = Path("./temp")
STATUS_DIR = Path("./status")

for directory in [UPLOAD_DIR, OUTPUT_DIR, TEMP_DIR, STATUS_DIR]:
    directory.mkdir(exist_ok=True)

jobs = {}

class DubbingRequest(BaseModel):
    job_id: str
    target_language: str

class JobStatus(BaseModel):
    job_id: str
    status: str
    progress: int
    message: str
    output_file: Optional[str] = None
    error: Optional[str] = None

def update_job_status(job_id: str, status: str, progress: int, message: str, output_file: Optional[str] = None, error: Optional[str] = None):
    jobs[job_id] = {
        "status": status,
        "progress": progress,
        "message": message,
        "output_file": output_file,
        "error": error,
        "updated_at": datetime.now().isoformat()
    }
    status_file = STATUS_DIR / f"{job_id}.json"
    with open(status_file, "w") as f:
        json.dump(jobs[job_id], f)

@app.get("/")
async def root():
    return {
        "message": "AI Video Dubbing API",
        "version": "1.0.0",
        "endpoints": {
            "upload": "/upload",
            "process": "/process",
            "status": "/status/{job_id}",
            "download": "/download/{job_id}"
        }
    }

@app.post("/upload")
async def upload_video(file: UploadFile = File(...)):
    if not file.filename:
        raise HTTPException(status_code=400, detail="No file provided")
    
    allowed_extensions = [".mp4", ".avi", ".mov", ".mkv", ".webm"]
    file_ext = Path(file.filename).suffix.lower()
    
    if file_ext not in allowed_extensions:
        raise HTTPException(
            status_code=400,
            detail=f"File type not supported. Allowed: {', '.join(allowed_extensions)}"
        )
    
    job_id = str(uuid.uuid4())
    file_path = UPLOAD_DIR / f"{job_id}{file_ext}"
    
    try:
        with open(file_path, "wb") as buffer:
            shutil.copyfileobj(file.file, buffer)
        
        update_job_status(job_id, "uploaded", 10, "Video uploaded successfully")
        
        return {
            "job_id": job_id,
            "filename": file.filename,
            "message": "Video uploaded successfully"
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Upload failed: {str(e)}")

@app.post("/process")
async def process_video(request: DubbingRequest, background_tasks: BackgroundTasks):
    job_id = request.job_id
    target_language = request.target_language
    
    if target_language not in ["hindi", "urdu"]:
        raise HTTPException(status_code=400, detail="Language must be 'hindi' or 'urdu'")
    
    uploaded_files = list(UPLOAD_DIR.glob(f"{job_id}.*"))
    if not uploaded_files:
        raise HTTPException(status_code=404, detail="Job not found")
    
    video_path = uploaded_files[0]
    
    background_tasks.add_task(process_dubbing, job_id, str(video_path), target_language)
    
    return {
        "job_id": job_id,
        "message": "Processing started",
        "target_language": target_language
    }

@app.get("/status/{job_id}")
async def get_status(job_id: str):
    status_file = STATUS_DIR / f"{job_id}.json"
    
    if status_file.exists():
        with open(status_file, "r") as f:
            status_data = json.load(f)
        return status_data
    
    if job_id in jobs:
        return jobs[job_id]
    
    raise HTTPException(status_code=404, detail="Job not found")

@app.get("/download/{job_id}")
async def download_video(job_id: str):
    if job_id not in jobs:
        status_file = STATUS_DIR / f"{job_id}.json"
        if status_file.exists():
            with open(status_file, "r") as f:
                jobs[job_id] = json.load(f)
        else:
            raise HTTPException(status_code=404, detail="Job not found")
    
    job = jobs[job_id]
    
    if job["status"] != "completed":
        raise HTTPException(status_code=400, detail="Video processing not completed")
    
    output_file = job.get("output_file")
    if not output_file or not Path(output_file).exists():
        raise HTTPException(status_code=404, detail="Output file not found")
    
    return FileResponse(
        output_file,
        media_type="video/mp4",
        filename=f"dubbed_{job_id}.mp4"
    )

async def process_dubbing(job_id: str, video_path: str, target_language: str):
    try:
        from video_processor import VideoDubbingProcessor
        
        update_job_status(job_id, "processing", 20, "Initializing video processor")
        
        processor = VideoDubbingProcessor(job_id, video_path, target_language)
        
        update_job_status(job_id, "processing", 30, "Extracting audio from video")
        audio_path = processor.extract_audio()
        
        update_job_status(job_id, "processing", 40, "Transcribing audio to text")
        transcript = processor.transcribe_audio(audio_path)
        
        update_job_status(job_id, "processing", 60, f"Translating to {target_language}")
        translated_text = processor.translate_text(transcript, target_language)
        
        update_job_status(job_id, "processing", 75, "Generating dubbed audio")
        dubbed_audio_path = processor.generate_speech(translated_text, target_language)
        
        update_job_status(job_id, "processing", 90, "Merging audio with video")
        output_path = processor.merge_audio_video(dubbed_audio_path)
        
        update_job_status(job_id, "completed", 100, "Dubbing completed successfully", output_path)
        
    except Exception as e:
        update_job_status(job_id, "failed", 0, "Processing failed", error=str(e))

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
