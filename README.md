
# Hinglish Explainer Video Generator

An AI-powered video creation studio designed to turn educational topics into engaging Hinglish explainer videos.

The goal is to simplify video production by automating script generation, voiceovers, visual planning, subtitles, and final video rendering through a local-first AI pipeline.

## Overview

Creating educational videos involves multiple steps: researching a topic, writing a script, recording narration, finding visuals, adding subtitles, and editing everything together.

This project aims to bring these steps into one workspace.

Users can enter a topic, select a video duration, and generate a structured explainer script with scene-wise narration, visual prompts, and captions.

## Features

### Implemented
- React + TypeScript frontend
- Dark, YouTube-inspired user interface
- FastAPI backend
- Topic-based script generation API
- Configurable video duration
- Structured scene output
- Frontend-backend integration
- API validation using Pydantic
- Backend tests using Pytest

### In Development
- Local LLM integration using Ollama
- Natural Hinglish script generation
- AI-powered voiceover generation
- Visual asset generation and selection
- Automatic subtitle generation and synchronization
- FFmpeg-based video rendering
- Project history and export management

## Tech Stack

| Component | Technology |
|---|---|
| Frontend | React, TypeScript |
| Build Tool | Vite |
| Styling | CSS |
| Icons | Lucide React |
| Backend | Python, FastAPI |
| Data Validation | Pydantic |
| Testing | Pytest, HTTPX |
| Local LLM | Ollama (Qwen 2.5 1.5B planned) |
| Video Processing | FFmpeg (planned) |

## Architecture

```text
                 USER
                   |
                   v
          REACT FRONTEND
           (TypeScript)
                   |
                   v
           FASTAPI BACKEND
                   |
          +--------+--------+
          |                 |
          v                 v
      SCRIPT API       VALIDATION
          |
          v
     LOCAL OLLAMA
       (Planned)
          |
          v
    HINGLISH SCRIPT
          |
          v
    SCENE BREAKDOWN
          |
          v
     VOICEOVER
       (Planned)
          |
          v
       VISUALS
       (Planned)
          |
          v
      CAPTIONS
       (Planned)
          |
          v
    FFMPEG RENDER
       (Planned)
          |
          v
      FINAL VIDEO
```

## Project Structure

```text
hinglish-video-generator/
│
├── backend/
│   ├── app/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   ├── tests/
│   ├── pytest.ini
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.ts
│
├── storage/
├── docs/
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.13+
- Node.js and npm
- Git
- Ollama (required for the planned local LLM integration)

### 1. Clone the repository

```bash
git clone https://github.com/thenandiniar/hinglish-explainer-video-generator.git
cd hinglish-explainer-video-generator
```

### 2. Set up the backend

```powershell
cd backend

python -m venv .venv

.\.venv\Scripts\Activate.ps1

pip install -r requirements.txt
```

Start the backend:

```powershell
uvicorn app.main:app --reload
```

Backend URL:

http://127.0.0.1:8000

Interactive API documentation:

http://127.0.0.1:8000/docs

### 3. Set up the frontend

Open another terminal:

```powershell
cd frontend

npm install

npm run dev
```

Frontend URL:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/health` | Health check |
| POST | `/api/scripts/generate` | Generate a structured video script |

### Example Request

```json
{
  "topic": "How artificial intelligence works",
  "duration_seconds": 45
}
```

## Running Tests

From the backend directory:

```powershell
python -m pytest -v
```

## Project Vision

The long-term vision is to build a local-first AI-powered educational video production platform that makes high-quality explainer video creation accessible, efficient, and affordable.

The system is being designed around modular components so that script generation, voice synthesis, visual processing, subtitles, and video rendering can evolve independently.

## Development Status

This project is actively under development.

The frontend and backend foundations are implemented. Local AI integration and the automated video production pipeline are being developed incrementally.

## Author

**Nandini A R**

- GitHub: [@thenandiniar](https://github.com/thenandiniar)
- LinkedIn: [thenandiniar](https://linkedin.com/in/thenandiniar)
