"""
Translation API Router
Handles multi-language translation for tutorial content
"""

from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import Optional
import os
from openai import OpenAI

router = APIRouter(prefix="/api/translation", tags=["translation"])

# Initialize OpenAI client
client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

# Supported languages
SUPPORTED_LANGUAGES = {
    'en': 'English',
    'ur': 'Urdu',
    'ar': 'Arabic',
    'hi': 'Hindi',
}

# Translation cache (in production, use Redis)
translation_cache = {}


class TranslationRequest(BaseModel):
    text: str
    target_language: str
    source_language: str = 'en'


class TranslationResponse(BaseModel):
    translated_text: str
    source_language: str
    target_language: str
    cached: bool = False


@router.post("/translate", response_model=TranslationResponse)
async def translate_text(request: TranslationRequest):
    """
    Translate text to target language using GPT-4
    """
    # Validate languages
    if request.target_language not in SUPPORTED_LANGUAGES:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported target language. Supported: {list(SUPPORTED_LANGUAGES.keys())}"
        )
    
    if request.source_language not in SUPPORTED_LANGUAGES:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported source language. Supported: {list(SUPPORTED_LANGUAGES.keys())}"
        )
    
    # Check cache
    cache_key = f"{request.source_language}-{request.target_language}-{request.text[:50]}"
    if cache_key in translation_cache:
        cached_result = translation_cache[cache_key]
        return TranslationResponse(
            translated_text=cached_result,
            source_language=request.source_language,
            target_language=request.target_language,
            cached=True
        )
    
    try:
        # Translate using GPT-4
        translated_text = await translate_with_gpt4(
            text=request.text,
            target_lang=SUPPORTED_LANGUAGES[request.target_language],
            source_lang=SUPPORTED_LANGUAGES[request.source_language]
        )
        
        # Cache result
        translation_cache[cache_key] = translated_text
        
        return TranslationResponse(
            translated_text=translated_text,
            source_language=request.source_language,
            target_language=request.target_language,
            cached=False
        )
        
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Translation failed: {str(e)}"
        )


async def translate_with_gpt4(text: str, target_lang: str, source_lang: str) -> str:
    """
    Translate text using GPT-4
    Preserves technical terms and markdown formatting
    """
    
    # Special handling for different target languages
    language_instructions = {
        'Urdu': """
Translate to Urdu (اردو) with these guidelines:
- Keep technical terms in English (e.g., ROS 2, NVIDIA Isaac, Python)
- Preserve markdown formatting (**, *, `, etc.)
- Use proper Urdu script (right-to-left)
- Keep code snippets unchanged
- Maintain professional academic tone
- Preserve numbers and dates as-is
""",
        'Arabic': """
Translate to Arabic (العربية) with these guidelines:
- Keep technical terms in English (e.g., ROS 2, NVIDIA Isaac, Python)
- Preserve markdown formatting
- Use proper Arabic script (right-to-left)
- Keep code snippets unchanged
- Maintain professional academic tone
""",
        'Hindi': """
Translate to Hindi (हिन्दी) with these guidelines:
- Keep technical terms in English (e.g., ROS 2, NVIDIA Isaac, Python)
- Preserve markdown formatting
- Use Devanagari script
- Keep code snippets unchanged
- Maintain professional academic tone
""",
    }
    
    instruction = language_instructions.get(target_lang, f"Translate to {target_lang}")
    
    prompt = f"""You are a professional translator specializing in technical robotics and AI content.

{instruction}

IMPORTANT:
- Do NOT translate: code, variable names, function names, class names
- Do NOT translate: ROS 2, NVIDIA, Isaac, Gazebo, Python, etc.
- PRESERVE: All markdown formatting exactly as is
- PRESERVE: Links, image references, code blocks

Source text ({source_lang}):
{text}

Translated text ({target_lang}):"""

    try:
        response = client.chat.completions.create(
            model="gpt-4o-mini",  # Use mini for cost efficiency
            messages=[
                {
                    "role": "system",
                    "content": "You are an expert technical translator for robotics and AI educational content. You maintain technical accuracy while making content accessible in the target language."
                },
                {
                    "role": "user",
                    "content": prompt
                }
            ],
            temperature=0.3,  # Lower temperature for more consistent translations
            max_tokens=2000
        )
        
        translated = response.choices[0].message.content.strip()
        return translated
        
    except Exception as e:
        raise Exception(f"GPT-4 translation error: {str(e)}")


@router.post("/translate-batch")
async def translate_batch(texts: list[str], target_language: str, source_language: str = 'en'):
    """
    Translate multiple texts in batch (more efficient)
    """
    if target_language not in SUPPORTED_LANGUAGES:
        raise HTTPException(
            status_code=400,
            detail=f"Unsupported language. Supported: {list(SUPPORTED_LANGUAGES.keys())}"
        )
    
    results = []
    
    for text in texts:
        try:
            # Check cache first
            cache_key = f"{source_language}-{target_language}-{text[:50]}"
            
            if cache_key in translation_cache:
                results.append({
                    'original': text,
                    'translated': translation_cache[cache_key],
                    'cached': True
                })
            else:
                translated = await translate_with_gpt4(
                    text=text,
                    target_lang=SUPPORTED_LANGUAGES[target_language],
                    source_lang=SUPPORTED_LANGUAGES[source_language]
                )
                translation_cache[cache_key] = translated
                results.append({
                    'original': text,
                    'translated': translated,
                    'cached': False
                })
        except Exception as e:
            results.append({
                'original': text,
                'translated': text,  # Fallback to original
                'error': str(e)
            })
    
    return {
        'results': results,
        'source_language': source_language,
        'target_language': target_language
    }


@router.get("/supported-languages")
async def get_supported_languages():
    """
    Get list of supported languages
    """
    return {
        'languages': [
            {
                'code': code,
                'name': name,
                'flag': get_flag(code)
            }
            for code, name in SUPPORTED_LANGUAGES.items()
        ]
    }


def get_flag(language_code: str) -> str:
    """Get emoji flag for language"""
    flags = {
        'en': '🇬🇧',
        'ur': '🇵🇰',
        'ar': '🇸🇦',
        'hi': '🇮🇳',
    }
    return flags.get(language_code, '🌐')


@router.delete("/clear-cache")
async def clear_translation_cache():
    """
    Clear translation cache (admin only in production)
    """
    global translation_cache
    cache_size = len(translation_cache)
    translation_cache.clear()
    
    return {
        'message': f'Cleared {cache_size} cached translations'
    }


# Legacy endpoint for backwards compatibility
@router.post("/translate-urdu")
async def translate_to_urdu_legacy(content: str, target_language: str = 'urdu'):
    """
    Legacy endpoint for Urdu translation (backwards compatible)
    """
    request = TranslationRequest(
        text=content,
        target_language='ur',
        source_language='en'
    )
    
    result = await translate_text(request)
    
    return {
        'translated_content': result.translated_text,
        'target_language': 'urdu',
        'cached': result.cached
    }