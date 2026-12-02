"""All SQLite logic lives here."""
import json
import sqlite3
from datetime import datetime
from pathlib import Path

DB_PATH = Path(__file__).parent / "quiz.db"


class DatabaseError(Exception):
    pass


def _conn():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn


def init_db():
    try:
        with _conn() as c:
            c.execute("""CREATE TABLE IF NOT EXISTS pending_quizzes (
                token TEXT PRIMARY KEY, sport TEXT, difficulty TEXT,
                questions TEXT, answers TEXT, created_at TEXT)""")
            c.execute("""CREATE TABLE IF NOT EXISTS quiz_history (
                id INTEGER PRIMARY KEY AUTOINCREMENT, sport TEXT, difficulty TEXT,
                total_questions INTEGER, correct_answers INTEGER,
                score_percentage REAL, taken_at TEXT, details TEXT)""")
    except sqlite3.Error as e:
        raise DatabaseError(str(e)) from e


def save_pending(token, sport, difficulty, questions):
    try:
        with _conn() as c:
            c.execute("INSERT INTO pending_quizzes VALUES (?,?,?,?,?,?)",
                      (token, sport, difficulty, json.dumps(questions), "{}",
                       datetime.now().isoformat()))
    except sqlite3.Error as e:
        raise DatabaseError(str(e)) from e


def get_pending(token):
    try:
        with _conn() as c:
            row = c.execute("SELECT * FROM pending_quizzes WHERE token=?", (token,)).fetchone()
    except sqlite3.Error as e:
        raise DatabaseError(str(e)) from e
    if not row:
        return None
    return {"sport": row["sport"], "difficulty": row["difficulty"],
            "questions": json.loads(row["questions"]), "answers": json.loads(row["answers"])}


def set_answers(token, answers):
    try:
        with _conn() as c:
            c.execute("UPDATE pending_quizzes SET answers=? WHERE token=?",
                      (json.dumps(answers), token))
    except sqlite3.Error as e:
        raise DatabaseError(str(e)) from e


def finish_quiz(token, sport, difficulty, total, correct, percent, details):
    """Save the final result and delete the pending quiz. Returns the history id."""
    try:
        with _conn() as c:
            cur = c.execute(
                """INSERT INTO quiz_history (sport, difficulty, total_questions,
                   correct_answers, score_percentage, taken_at, details)
                   VALUES (?,?,?,?,?,?,?)""",
                (sport, difficulty, total, correct, percent,
                 datetime.now().strftime("%Y-%m-%d %H:%M"), json.dumps(details)))
            c.execute("DELETE FROM pending_quizzes WHERE token=?", (token,))
            return cur.lastrowid
    except sqlite3.Error as e:
        raise DatabaseError(str(e)) from e


def get_result(quiz_id):
    try:
        with _conn() as c:
            row = c.execute("SELECT * FROM quiz_history WHERE id=?", (quiz_id,)).fetchone()
    except sqlite3.Error as e:
        raise DatabaseError(str(e)) from e
    if not row:
        return None
    result = dict(row)
    result["details"] = json.loads(result["details"])
    return result


def list_history():
    try:
        with _conn() as c:
            return [dict(r) for r in c.execute(
                "SELECT id, sport, difficulty, total_questions, correct_answers, "
                "score_percentage, taken_at FROM quiz_history ORDER BY id DESC")]
    except sqlite3.Error as e:
        raise DatabaseError(str(e)) from e
