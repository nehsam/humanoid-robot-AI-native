from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os

load_dotenv()

# Import routers
try:
    from routers import chat, auth, personalization, translation
except ImportError:
    print("Creating routers...")

app = FastAPI(
    title="Physical AI Textbook API",
    description="AI-native textbook backend with RAG",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Production mein specific domains use karein
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(chat.router)
app.include_router(auth.router)
app.include_router(personalization.router)
app.include_router(translation.router)

@app.get("/")
async def root():
    return {
        "message": "Physical AI Textbook API",
        "status": "running",
        "docs": "/docs"
    }

@app.get("/health")
async def health():
    return {"status": "healthy", "version": "1.0.0"}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)