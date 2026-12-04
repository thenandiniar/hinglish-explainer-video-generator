
<div align="center">

# 🎬 Hinglish Explainer Video Generator

### Turn any topic into an engaging Hinglish explainer video with AI.

<p>
  <img src="https://img.shields.io/badge/AI-Powered-8B5CF6?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Language-Hinglish-EC4899?style=for-the-badge" />
  <img src="https://img.shields.io/badge/Backend-FastAPI-009688?style=for-the-badge&logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/Frontend-React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
</p>

<p>
  <img src="https://img.shields.io/badge/Status-Under%20Development-F59E0B?style=for-the-badge" />
  <img src="https://img.shields.io/badge/LLM-Local%20AI-6366F1?style=for-the-badge" />
  <img src="https://img.shields.io/badge/License-MIT-22C55E?style=for-the-badge" />
</p>

**An AI-powered educational video production studio built to simplify content creation.**

</div>

---

## 🌟 What is this?

Creating educational videos involves researching, scripting, recording voiceovers, finding visuals, adding subtitles, and editing everything together.

What if one application could automate most of that workflow?

**Hinglish Explainer Video Generator** aims to transform a simple topic into a complete educational explainer video using AI.

Enter a topic, choose a duration, and generate structured scene-by-scene content in natural Hinglish.

The long-term vision is to build an affordable, local-first AI video production platform.

---

## 🖥️ Application Preview

<div align="center">

### 🏠 Home — Your Video Creation Workspace

<img src="docs/screenshots/home.png" width="100%" alt="Hinglish Explainer Video Generator Home"/>

<br/><br/>

### ✍️ Script Studio — Your AI Script Workspace

<img src="docs/screenshots/script-studio.png" width="100%" alt="Hinglish Explainer Video Generator Script Studio"/>

</div>

---

## ✨ Features

### ✅ Implemented

- 🎨 Modern dark-themed user interface
- ⚛️ React + TypeScript frontend
- ⚡ FastAPI backend
- 🔗 Frontend-backend API integration
- 📝 Topic-based script generation endpoint
- ⏱️ Configurable video duration
- 🎞️ Structured scene output
- 🛡️ Pydantic request validation
- 🧪 Backend testing with Pytest

### 🚀 In Development

- 🧠 Local LLM integration using Ollama
- 🇮🇳 Natural Hinglish narration generation
- 🎙️ AI voiceover generation
- 🖼️ Automated visual selection and generation
- 💬 Automatic subtitle generation
- ⏳ Audio-caption synchronization
- 🎥 FFmpeg-powered video rendering
- 📁 Project history and video exports

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript |
| Build Tool | Vite |
| Styling | CSS |
| Icons | Lucide React |
| Backend | Python, FastAPI |
| Validation | Pydantic |
| Testing | Pytest, HTTPX |
| Local AI | Ollama + Qwen 2.5 1.5B (planned) |
| Video Processing | FFmpeg (planned) |

---

## 🏗️ System Architecture

```text
                  👤 USER
                    |
                    v
             ⚛️ REACT FRONTEND
                    |
                    v
              ⚡ FASTAPI BACKEND
                    |
                    v
             🧠 LOCAL AI ENGINE
                (OLLAMA)
                    |
                    v
           📝 HINGLISH SCRIPT
                    |
                    v
             🎞️ SCENE BREAKDOWN
                    |
          +---------+---------+
          |         |         |
          v         v         v
       🎙️ AUDIO  🖼️ VISUALS  💬 CAPTIONS
          |         |         |
          +---------+---------+
                    |
                    v
              🎬 FFMPEG
                    |
                    v
             📱 FINAL VIDEO
```

*AI engine, audio, visuals, captions, and rendering are planned pipeline components.*

---

## 📂 Project Structure

```text
hinglish-video-generator/
│
├── backend/
│   ├── app/
│   │   ├── schemas/
│   │   ├── services/
│   │   └── main.py
│   │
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
├── docs/
│   └── screenshots/
│
├── storage/
│
├── tests/
├── .gitignore
└── README.md
```

---

## ⚙️ Getting Started

### Prerequisites

- Python 3.13+
- Node.js and npm
- Git
- Ollama (for upcoming local AI integration)

### 1. Clone the repository

```bash
git clone https://github.com/thenandiniar/hinglish-explainer-video-generator.git

cd hinglish-explainer-video-generator
```

### 2. Backend Setup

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

Backend:

http://127.0.0.1:8000

Interactive API Documentation:

http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open another terminal:

```powershell
cd frontend

npm install

npm run dev
```

Frontend:

http://localhost:5173

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Backend welcome message |
| GET | `/health` | Health check |
| POST | `/api/scripts/generate` | Generate a structured script |

### Example Request

```json
{
  "topic": "How artificial intelligence works",
  "duration_seconds": 45
}
```

### Example Capabilities

The script API currently returns structured scene data containing:

- Scene ID
- Narration
- Visual prompt
- Caption

---

## 🧪 Running Tests

From the backend directory:

```powershell
python -m pytest -v
```

---

## 🗺️ Development Roadmap

- [x] Project setup
- [x] React frontend
- [x] FastAPI backend
- [x] Script generation API
- [x] Frontend-backend integration
- [x] Initial GitHub setup
- [ ] Ollama local LLM integration
- [ ] Natural Hinglish script generation
- [ ] Text-to-speech integration
- [ ] Visual generation and selection
- [ ] Subtitle generation and synchronization
- [ ] Automated video rendering
- [ ] Complete end-to-end video generation
- [ ] Project export and history

---

## 🎯 Project Vision

Build a complete AI-powered video production studio that makes educational content creation faster, simpler, and more accessible.

The focus is on:

- 🇮🇳 Making technical education accessible through Hinglish.
- 🤖 Automating repetitive video production workflows.
- 💻 Using local AI models wherever practical.
- 💰 Reducing dependence on expensive paid APIs.
- 🎬 Enabling creators to produce educational videos efficiently.

---

## 👩‍💻 Author

<div align="center">

### Nandini A R

**Tech Enthusiast | AI/ML Developer | Content Creator**

<a href="https://github.com/thenandiniar">GitHub</a> •
<a href="https://linkedin.com/in/thenandiniar">LinkedIn</a> •
<a href="https://www.youtube.com/@thenandiniar">YouTube</a> •
<a href="https://www.instagram.com/thenandiniar">Instagram</a>

</div>

---

<div align="center">

### 💜 Built with curiosity, code, and AI.

*This project is actively under development.*

</div>
