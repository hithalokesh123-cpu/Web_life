"""All Gemini (AI) logic lives here."""
import json
import os
import re

from dotenv import load_dotenv
from google import genai
from google.genai import types

load_dotenv()

NUM_QUESTIONS = 10
MODEL = os.getenv("GEMINI_MODEL", "gemini-3.5-flash-lite")


class AIServiceError(Exception):
    """Raised with a user-friendly message when quiz generation fails."""


SYSTEM_PROMPT = (
    "You are an expert sports quiz writer. You write accurate, unambiguous "
    "multiple-choice questions. You reply with JSON only."
)


def build_prompt(sport, difficulty):
    return f"""Create a {difficulty} difficulty quiz about {sport}.

Rules:
- Exactly {NUM_QUESTIONS} questions, all different (no duplicates, no near-duplicates).
- Each question has exactly 4 options and exactly ONE clearly correct answer.
- Questions must be factually accurate. Avoid facts that change often.
- Easy = well-known basics, Medium = solid fan knowledge, Hard = detailed/expert knowledge.
- Spread the correct answer position across the options.
- Add a short (1-2 sentence) explanation.

Return ONLY a JSON array, no markdown, in this exact shape:
[{{"question": "...", "options": ["A", "B", "C", "D"], "answer_index": 0, "explanation": "..."}}]
(answer_index is the 0-based position of the correct option.)"""


def validate_questions(data):
    """Check the AI output and return a clean list, or raise ValueError."""
    if not isinstance(data, list) or len(data) != NUM_QUESTIONS:
        raise ValueError(f"Expected a list of {NUM_QUESTIONS} questions.")
    clean, seen = [], set()
    for q in data:
        if not isinstance(q, dict):
            raise ValueError("Question is not an object.")
        text = str(q.get("question", "")).strip()
        options = q.get("options")
        idx = q.get("answer_index")
        expl = str(q.get("explanation", "")).strip()
        if not text or not expl:
            raise ValueError("Missing question or explanation.")
        if not isinstance(options, list) or len(options) != 4:
            raise ValueError("Each question needs exactly 4 options.")
        options = [str(o).strip() for o in options]
        if not all(options) or len(set(o.lower() for o in options)) != 4:
            raise ValueError("Options must be non-empty and distinct.")
        if not isinstance(idx, int) or isinstance(idx, bool) or not 0 <= idx <= 3:
            raise ValueError("answer_index must be 0-3.")
        if text.lower() in seen:
            raise ValueError("Duplicate question.")
        seen.add(text.lower())
        clean.append({"question": text, "options": options,
                      "answer_index": idx, "explanation": expl})
    return clean


def _parse_json(text):
    text = (text or "").strip()
    text = re.sub(r"^```(?:json)?|```$", "", text, flags=re.MULTILINE).strip()
    return json.loads(text)


def generate_quiz(sport, difficulty, attempts=2):
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    if not api_key or api_key == "your_api_key_here":
        raise AIServiceError("Gemini API key is missing. Add it to your .env file.")

    client = genai.Client(api_key=api_key)
    config = types.GenerateContentConfig(
        system_instruction=SYSTEM_PROMPT,
        response_mime_type="application/json",
        temperature=0.9,
    )
    last_error = None
    for _ in range(attempts):
        try:
            response = client.models.generate_content(
                model=MODEL, contents=build_prompt(sport, difficulty), config=config)
            return validate_questions(_parse_json(response.text))
        except (json.JSONDecodeError, ValueError) as e:
            last_error = "The AI returned an invalid quiz. Please try again."
            print("Invalid AI response:", e)
        except Exception as e:  # network, quota, bad key, etc.
            print("Gemini API error:", e)
            raise AIServiceError(
                "Could not reach Gemini. Check your API key, model name and internet.") from e
    raise AIServiceError(last_error)
