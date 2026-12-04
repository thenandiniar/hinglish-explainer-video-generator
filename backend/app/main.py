from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.schemas.script import ScriptRequest, VideoScript
from app.services.script_service import generate_script


app = FastAPI(
    title="Hinglish Explainer Video Generator",
    description="Local AI-powered Hinglish video generation system",
    version="1.0.0",
)


# Allow communication from React frontend.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def home():
    return {
        "message": "Hinglish Video Generator is running"
    }


@app.get("/health")
async def health():
    return {
        "status": "healthy"
    }


@app.post("/api/scripts/generate", response_model=VideoScript)
async def create_script(request: ScriptRequest):
    return await generate_script(
        topic=request.topic,
        duration_seconds=request.duration_seconds,
    )