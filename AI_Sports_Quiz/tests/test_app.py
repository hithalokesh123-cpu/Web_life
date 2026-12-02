"""Run with: python -m pytest  (pip install pytest). The AI is mocked, so no API key is needed."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))
import database, ai_service
database.DB_PATH = database.Path(__file__).parent / "test.db"
import app as app_module

QS = [{"question": f"Q{i}?", "options": ["a", "b", "c", "d"], "answer_index": 1,
       "explanation": "because"} for i in range(10)]


def test_validation():
    assert len(ai_service.validate_questions(QS)) == 10
    bad = [dict(QS[0], options=["a", "b"])] + QS[1:]
    try:
        ai_service.validate_questions(bad)
        assert False
    except ValueError:
        pass


def test_full_flow(monkeypatch):
    database.init_db()
    monkeypatch.setattr(ai_service, "generate_quiz", lambda s, d: QS)
    c = app_module.app.test_client()
    assert c.get("/").status_code == 200
    data = c.post("/api/generate", json={"sport": "Cricket", "difficulty": "Easy"}).get_json()
    assert "answer_index" not in data["questions"][0]      # answers hidden from browser
    t = data["token"]
    for i in range(10):
        r = c.post("/api/answer", json={"token": t, "index": i, "choice": 1 if i < 7 else 0})
        assert r.status_code == 200
    assert c.post("/api/answer", json={"token": t, "index": 0, "choice": 2}).status_code == 409
    url = c.post("/api/finish", json={"token": t}).get_json()["redirect"]
    assert b"70" in c.get(url).data                        # 7 of 10 correct
    assert b"Cricket" in c.get("/history").data


def test_bad_input():
    c = app_module.app.test_client()
    assert c.post("/api/generate", json={}).status_code == 400
