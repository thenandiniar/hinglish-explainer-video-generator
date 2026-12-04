from app.schemas.script import Scene, VideoScript


async def generate_script(topic: str, duration_seconds: int) -> VideoScript:
    """
    Temporary mock script generator.
    Ollama integration will replace this later.
    """

    scenes = [
        Scene(
            scene_id=1,
            narration=(
                f"Have you ever wondered about {topic}? "
                "Let's understand this concept step by step."
            ),
            visual_prompt=f"Opening title animation about {topic}",
            caption=f"Understanding {topic}",
        ),
        Scene(
            scene_id=2,
            narration=(
                f"First, let's understand the basics of {topic}. "
                "Different components work together to achieve a goal."
            ),
            visual_prompt=f"Educational infographic explaining {topic}",
            caption=f"How {topic} works",
        ),
        Scene(
            scene_id=3,
            narration=(
                f"That's the basic idea behind {topic}. "
                "Now you have a starting point to explore it further!"
            ),
            visual_prompt=f"Summary animation showing {topic}",
            caption=f"That's {topic}, simplified!",
        ),
    ]

    return VideoScript(
        title=f"{topic} Explained",
        topic=topic,
        language="Hinglish",
        duration_seconds=duration_seconds,
        scenes=scenes,
    )