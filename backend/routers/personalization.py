from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from openai import OpenAI
import os

router = APIRouter(prefix="/api/personalization", tags=["Personalization"])

openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

class PersonalizeRequest(BaseModel):
    content: str
    software_background: str
    hardware_background: str

class PersonalizeResponse(BaseModel):
    personalized_content: str
    adaptation_notes: str

@router.post("/personalize", response_model=PersonalizeResponse)
async def personalize_content(request: PersonalizeRequest):
    """Personalize chapter content based on user's background"""
    
    try:
        # Build personalization prompt
        prompt = f"""You are adapting educational content for a student with the following background:
- Software Experience: {request.software_background}
- Hardware Experience: {request.hardware_background}

Original Content:
{request.content}

Adaptation Guidelines:
1. For BEGINNERS (software):
   - Add detailed explanations of programming concepts
   - Include more code comments
   - Use simple analogies
   - Explain technical terms

2. For INTERMEDIATE (software):
   - Balance theory and practice
   - Include best practices
   - Add optimization tips

3. For EXPERTS (software):
   - Focus on advanced concepts
   - Discuss edge cases
   - Include performance considerations

4. For hardware background NONE:
   - Explain physical concepts in detail
   - Relate to everyday objects
   - Include more diagrams/visualizations

5. For hardware HOBBYIST:
   - Reference common DIY electronics
   - Include practical tips
   - Mention maker community resources

6. For hardware PROFESSIONAL:
   - Reference industry standards
   - Include technical specifications
   - Discuss real-world applications

IMPORTANT: Keep all code blocks unchanged. Only adapt the explanatory text around them.

Output the adapted content in the same Markdown format as the original.
"""

        response = openai_client.chat.completions.create(
            model="gpt-4-turbo-preview",
            messages=[{"role": "user", "content": prompt}],
            temperature=0.7,
            max_tokens=3000
        )
        
        personalized = response.choices[0].message.content
        
        # Generate adaptation notes
        notes = f"Content adapted for {request.software_background} software and {request.hardware_background} hardware background."
        
        return {
            "personalized_content": personalized,
            "adaptation_notes": notes
        }
    
    except Exception as e:
        print(f"Personalization error: {str(e)}")
        raise HTTPException(
            status_code=500,
            detail=f"Error personalizing content: {str(e)}"
        )

@router.get("/test")
async def test_personalization():
    """Test endpoint"""
    return {"message": "Personalization router is working!"}