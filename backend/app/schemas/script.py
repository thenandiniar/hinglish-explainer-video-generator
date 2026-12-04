from pydantic import BaseModel, Field


class Scene(BaseModel):
    scene_id: int
    narration: str
    visual_prompt: str
    caption: str


class VideoScript(BaseModel):
    title: str
    topic: str
    language: str
    duration_seconds: int
    scenes: list[Scene]


class ScriptRequest(BaseModel):
    topic: str = Field(min_length=5, max_length=300)
    duration_seconds: int = Field(default=45, ge=30, le=60)
