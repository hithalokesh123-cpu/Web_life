# Smart Sports Quiz Agent

A Flask web app where Google Gemini writes a fresh 10-question sports quiz every time.

## Architecture
Browser (HTML/CSS/JS) → Flask routes (`app.py`) → `ai_service.py` (Gemini) and `database.py` (SQLite).
The Gemini key stays on the server. Correct answers are stored in SQLite and only revealed
*after* you answer, and the score is calculated on the server, so browser tampering cannot change it.

## Files
| File | Purpose |
|---|---|
| `app.py` | Flask routes: home, quiz, generate, answer, finish, result, history |
| `ai_service.py` | Builds the prompt, calls Gemini, validates the JSON |
| `database.py` | SQLite tables and queries |
| `templates/` | HTML pages (`base.html` is the shared layout) |
| `static/` | CSS and JavaScript |
| `tests/test_app.py` | Automated tests (AI mocked) |
| `.env` | Your secrets (never commit) |

## Setup (VS Code terminal)
```bash
python -m venv venv
venv\Scripts\activate          # Windows   (Mac/Linux: source venv/bin/activate)
pip install -r requirements.txt
copy .env.example .env         # Mac/Linux: cp .env.example .env
```
1. Get a free key at https://aistudio.google.com/apikey (sign in → **Create API key**).
2. Open `.env` and paste it: `GEMINI_API_KEY=AIza...`
3. Run: `python app.py` and open http://127.0.0.1:5000

`GEMINI_MODEL` defaults to `gemini-2.5-flash`. If Google retires it, change the name in `.env`
(see https://ai.google.dev/gemini-api/docs/models).

## How Gemini is called
```python
from google import genai
client = genai.Client(api_key=KEY)
response = client.models.generate_content(model="gemini-2.5-flash", contents=prompt,
    config=types.GenerateContentConfig(response_mime_type="application/json"))
```
Python sends your prompt over HTTPS; Gemini replies with text (JSON here), found in `response.text`.

## Testing
Automated: `pip install pytest` then `python -m pytest`
Manual checklist:
1. Home loads at `/` · 2–3. Pick a sport + level → Start Quiz
4–5. Quiz appears with 4 options each · 6. Click an option: it locks and shows the explanation
7–8. Finish → score, %, review · 9. Open **History** to see the saved attempt
10. API failure: set a wrong key in `.env`, restart → friendly error message

Sample history row: `1 | Cricket | Easy | 8/10 | 80.0% | 2026-11-10 18:30`

## Future ideas
User accounts, timer per question, leaderboard, more sports, charts of progress, Gemini-written hints.
