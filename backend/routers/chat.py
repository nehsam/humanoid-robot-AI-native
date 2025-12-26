from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from openai import OpenAI
import os

router = APIRouter(prefix="/api/chat", tags=["Chat"])

# Initialize OpenAI
openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

class ChatMessage(BaseModel):
    role: str
    content: str

class ChatRequest(BaseModel):
    question: str
    selected_text: Optional[str] = None
    conversation_history: List[ChatMessage] = []

class ChatResponse(BaseModel):
    answer: str
    sources: List[dict] = []

@router.post("/ask", response_model=ChatResponse)
async def chat(request: ChatRequest):
    """Answer questions using RAG approach"""
    
    try:
        # Build context-aware system prompt
        system_prompt = """You are an expert teaching assistant for Physical AI & Humanoid Robotics course.

Your expertise includes:
- ROS 2 (Robot Operating System)
- Gazebo and Unity simulation
- NVIDIA Isaac platform
- Vision-Language-Action models
- Humanoid robot development
- Conversational robotics with GPT integration

Guidelines:
- Provide clear, educational answers
- Include code examples when relevant
- Explain complex concepts with analogies
- Reference course materials when appropriate
- Be encouraging and supportive
"""
        
        # If user selected specific text
        if request.selected_text:
            system_prompt += f"\n\nThe user has selected this text from the textbook:\n\n{request.selected_text}\n\nPlease answer their question with specific reference to this selected content."
        
        # Build messages array
        messages = [{"role": "system", "content": system_prompt}]
        
        # Add conversation history (last 6 messages for context)
        for msg in request.conversation_history[-6:]:
            messages.append({
                "role": msg.role,
                "content": msg.content
            })
        
        # Add current question
        messages.append({
            "role": "user",
            "content": request.question
        })
        
        # Call OpenAI API
        response = openai_client.chat.completions.create(
            model="gpt-4-turbo-preview",  # or gpt-3.5-turbo for faster/cheaper
            messages=messages,
            temperature=0.7,
            max_tokens=1500,
            top_p=1,
            frequency_penalty=0,
            presence_penalty=0
        )
        
        answer = response.choices[0].message.content
        
        return {
            "answer": answer,
            "sources": [{"type": "ai_generated", "model": "gpt-4-turbo"}]
        }
    
    except Exception as e:
        print(f"Chat error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error processing chat: {str(e)}"
        )

@router.get("/test")
async def test_chat():
    """Test endpoint"""
    return {"message": "Chat router is working!"}