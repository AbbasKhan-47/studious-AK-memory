# System Architecture

## Overview

The AI Video Dubbing application follows a modern microservices architecture with a clear separation between frontend and backend services.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                         USER                                 │
│                      (Web Browser)                           │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ HTTP/HTTPS
                         │
┌────────────────────────▼────────────────────────────────────┐
│                    FRONTEND                                  │
│                  (Next.js / React)                           │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  • Video Upload Interface                            │  │
│  │  • Language Selection (Hindi/Urdu)                   │  │
│  │  • Progress Tracking                                 │  │
│  │  • Download Management                               │  │
│  └──────────────────────────────────────────────────────┘  │
│                    Port: 3000                                │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │ REST API
                         │
┌────────────────────────▼────────────────────────────────────┐
│                     BACKEND                                  │
│                  (FastAPI / Python)                          │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  API Endpoints:                                      │  │
│  │  • POST /upload      - Upload video                  │  │
│  │  • POST /process     - Start dubbing                 │  │
│  │  • GET  /status/{id} - Check progress                │  │
│  │  • GET  /download/{id} - Download result             │  │
│  └──────────────────────────────────────────────────────┘  │
│                    Port: 8000                                │
└────────────────────────┬────────────────────────────────────┘
                         │
                         │
        ┌────────────────┼────────────────┐
        │                │                │
        ▼                ▼                ▼
┌──────────────┐  ┌──────────────┐  ┌──────────────┐
│   WHISPER    │  │  TRANSLATOR  │  │    GTTS      │
│  (Speech-to- │  │  (Text       │  │  (Text-to-   │
│   Text)      │  │   Translation)│  │   Speech)    │
└──────────────┘  └──────────────┘  └──────────────┘
        │                │                │
        └────────────────┼────────────────┘
                         │
                         ▼
                  ┌──────────────┐
                  │    FFMPEG    │
                  │  (Video/Audio│
                  │  Processing) │
                  └──────────────┘
                         │
                         ▼
                  ┌──────────────┐
                  │ FILE STORAGE │
                  │  • Uploads   │
                  │  • Outputs   │
                  │  • Temp      │
                  │  • Status    │
                  └──────────────┘
```

## Component Details

### Frontend Layer

**Technology**: Next.js 15, React, TypeScript, Tailwind CSS

**Responsibilities**:
- User interface rendering
- File upload handling
- Progress visualization
- API communication
- State management

**Key Features**:
- Server-side rendering (SSR)
- Client-side routing
- Responsive design
- Real-time updates

### Backend Layer

**Technology**: FastAPI, Python 3.9+, Uvicorn

**Responsibilities**:
- API endpoint management
- Request validation
- Job orchestration
- File management
- Status tracking

**Key Features**:
- Async request handling
- Background task processing
- RESTful API design
- Automatic API documentation

### Processing Pipeline

#### 1. Upload Phase
```
User → Frontend → Backend → File Storage
                    ↓
              Generate Job ID
                    ↓
              Return Job ID
```

#### 2. Processing Phase
```
Backend receives process request
    ↓
Extract Audio (FFmpeg)
    ↓
Transcribe (Whisper AI)
    ↓
Translate (Deep Translator)
    ↓
Generate Speech (gTTS)
    ↓
Merge Audio+Video (FFmpeg)
    ↓
Save Output
    ↓
Update Status: Complete
```

#### 3. Download Phase
```
User requests download
    ↓
Backend validates job
    ↓
Stream file to user
```

## Data Flow

### Upload Flow
```
┌──────┐     ┌──────────┐     ┌─────────┐     ┌─────────┐
│ User │────▶│ Frontend │────▶│ Backend │────▶│ Storage │
└──────┘     └──────────┘     └─────────┘     └─────────┘
                                    │
                                    ▼
                              ┌──────────┐
                              │ Job ID   │
                              │ Created  │
                              └──────────┘
```

### Processing Flow
```
┌─────────┐     ┌─────────┐     ┌─────────┐
│ Backend │────▶│ Whisper │────▶│ Extract │
└─────────┘     └─────────┘     │ Text    │
                                 └────┬────┘
                                      │
                                      ▼
                                 ┌─────────┐
                                 │Translate│
                                 └────┬────┘
                                      │
                                      ▼
                                 ┌─────────┐
                                 │  gTTS   │
                                 └────┬────┘
                                      │
                                      ▼
                                 ┌─────────┐
                                 │ FFmpeg  │
                                 │  Merge  │
                                 └────┬────┘
                                      │
                                      ▼
                                 ┌─────────┐
                                 │ Output  │
                                 └─────────┘
```

### Status Tracking Flow
```
┌──────────┐     ┌─────────┐     ┌──────────┐
│ Frontend │────▶│ Backend │────▶│ Status   │
│ (Poll)   │◀────│         │◀────│ File     │
└──────────┘     └─────────┘     └──────────┘
   Every 2s         Read            JSON
```

## Storage Architecture

```
File System
├── uploads/          # Uploaded videos
│   └── {job_id}.mp4
├── outputs/          # Processed videos
│   └── {job_id}_dubbed.mp4
├── temp/            # Temporary files
│   └── {job_id}/
│       ├── original_audio.wav
│       ├── transcript.json
│       ├── translation.txt
│       ├── dubbed_audio.mp3
│       └── dubbed_audio.wav
└── status/          # Job status
    └── {job_id}.json
```

## API Architecture

### RESTful Endpoints

```
GET  /                    # API info
POST /upload              # Upload video
POST /process             # Start processing
GET  /status/{job_id}     # Get status
GET  /download/{job_id}   # Download result
GET  /docs                # Swagger UI
GET  /redoc               # ReDoc
```

### Request/Response Flow

```
Client Request
    ↓
CORS Middleware
    ↓
Route Handler
    ↓
Request Validation (Pydantic)
    ↓
Business Logic
    ↓
Response Serialization
    ↓
Client Response
```

## Scalability Considerations

### Horizontal Scaling

```
┌──────────┐     ┌─────────────┐     ┌──────────┐
│  Client  │────▶│Load Balancer│────▶│Backend 1 │
└──────────┘     └─────────────┘     ├──────────┤
                        │             │Backend 2 │
                        │             ├──────────┤
                        └────────────▶│Backend 3 │
                                      └──────────┘
                                           │
                                           ▼
                                    ┌──────────────┐
                                    │Shared Storage│
                                    │   (S3/GCS)   │
                                    └──────────────┘
```

### Job Queue Architecture (Future)

```
┌─────────┐     ┌───────────┐     ┌─────────┐
│ Backend │────▶│   Redis   │────▶│ Worker  │
└─────────┘     │   Queue   │     │  Pool   │
                └───────────┘     └─────────┘
                                       │
                                       ▼
                                  ┌─────────┐
                                  │Processing│
                                  └─────────┘
```

## Security Architecture

### Current Security Layers

```
┌──────────────────────────────────────┐
│         CORS Protection              │
├──────────────────────────────────────┤
│      File Type Validation            │
├──────────────────────────────────────┤
│      File Size Limits                │
├──────────────────────────────────────┤
│      Input Sanitization              │
├──────────────────────────────────────┤
│      Error Message Sanitization      │
└──────────────────────────────────────┘
```

### Production Security (Recommended)

```
┌──────────────────────────────────────┐
│         HTTPS/TLS                    │
├──────────────────────────────────────┤
│      Authentication (JWT)            │
├──────────────────────────────────────┤
│      Rate Limiting                   │
├──────────────────────────────────────┤
│      API Keys                        │
├──────────────────────────────────────┤
│      Request Signing                 │
└──────────────────────────────────────┘
```

## Deployment Architecture

### Docker Deployment

```
┌─────────────────────────────────────────┐
│         Docker Host                     │
│  ┌────────────────────────────────┐    │
│  │  Frontend Container            │    │
│  │  (Next.js)                     │    │
│  │  Port: 3000                    │    │
│  └────────────────────────────────┘    │
│                                         │
│  ┌────────────────────────────────┐    │
│  │  Backend Container             │    │
│  │  (FastAPI)                     │    │
│  │  Port: 8000                    │    │
│  └────────────────────────────────┘    │
│                                         │
│  ┌────────────────────────────────┐    │
│  │  Shared Volumes                │    │
│  │  • uploads                     │    │
│  │  • outputs                     │    │
│  │  • temp                        │    │
│  │  • status                      │    │
│  └────────────────────────────────┘    │
└─────────────────────────────────────────┘
```

### Cloud Deployment (AWS Example)

```
┌─────────────────────────────────────────┐
│              Route 53 (DNS)             │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│         CloudFront (CDN)                │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│      Application Load Balancer          │
└────────┬───────────────────┬────────────┘
         │                   │
┌────────▼────────┐  ┌───────▼────────────┐
│  ECS Frontend   │  │  ECS Backend       │
│  (Next.js)      │  │  (FastAPI)         │
└─────────────────┘  └────────┬───────────┘
                              │
                     ┌────────▼───────────┐
                     │   S3 Storage       │
                     │   • Videos         │
                     │   • Outputs        │
                     └────────────────────┘
```

## Performance Optimization

### Caching Strategy

```
┌──────────┐     ┌─────────┐     ┌─────────┐
│  Client  │────▶│  CDN    │────▶│Frontend │
└──────────┘     │ Cache   │     └─────────┘
                 └─────────┘
                      │
                      ▼
                 ┌─────────┐
                 │  Redis  │
                 │  Cache  │
                 └─────────┘
                      │
                      ▼
                 ┌─────────┐
                 │ Backend │
                 └─────────┘
```

## Monitoring Architecture

```
┌─────────────────────────────────────────┐
│         Application Logs                │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│      Log Aggregation (ELK/CloudWatch)   │
└────────────────┬────────────────────────┘
                 │
┌────────────────▼────────────────────────┐
│         Metrics & Alerts                │
│  • CPU Usage                            │
│  • Memory Usage                         │
│  • Processing Time                      │
│  • Error Rates                          │
└─────────────────────────────────────────┘
```

## Technology Stack Summary

### Frontend Stack
- **Framework**: Next.js 15
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State**: React Hooks
- **HTTP**: Fetch API

### Backend Stack
- **Framework**: FastAPI
- **Language**: Python 3.9+
- **Server**: Uvicorn (ASGI)
- **Validation**: Pydantic
- **Async**: asyncio

### AI/ML Stack
- **Speech-to-Text**: OpenAI Whisper
- **Translation**: Deep Translator
- **Text-to-Speech**: Google TTS (gTTS)

### Infrastructure Stack
- **Video Processing**: FFmpeg
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Deployment**: Cloud-agnostic

## Design Patterns

### Backend Patterns
- **Repository Pattern**: File storage abstraction
- **Factory Pattern**: Job creation
- **Observer Pattern**: Status updates
- **Strategy Pattern**: Processing pipeline

### Frontend Patterns
- **Component Pattern**: Reusable UI components
- **Hook Pattern**: State and side effects
- **Container/Presenter**: Logic separation

## Conclusion

This architecture provides:
- ✅ Scalability
- ✅ Maintainability
- ✅ Testability
- ✅ Security
- ✅ Performance
- ✅ Flexibility

The modular design allows for easy extension and modification of individual components without affecting the entire system.
