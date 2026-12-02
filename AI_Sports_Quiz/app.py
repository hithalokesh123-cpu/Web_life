"""Flask routes: connects the browser to the AI and the database."""
import os
import uuid

from dotenv import load_dotenv
from flask import Flask, jsonify, render_template, request

import ai_service
import database

load_dotenv()
app = Flask(__name__)
app.secret_key = os.getenv("FLASK_SECRET_KEY", "dev-secret")

SPORTS = {"Cricket": "🏏", "Kabaddi": "🤼", "Football": "⚽",
          "Basketball": "🏀", "Badminton": "🏸", "Tennis": "🎾"}
DIFFICULTIES = ["Easy", "Medium", "Hard"]

database.init_db()


def error(message, status=400):
    return jsonify({"error": message}), status


@app.route("/")
def index():
    return render_template("index.html", sports=SPORTS, difficulties=DIFFICULTIES)


@app.route("/quiz")
def quiz():
    sport = request.args.get("sport", "")
    difficulty = request.args.get("difficulty", "")
    if sport not in SPORTS or difficulty not in DIFFICULTIES:
        return render_template("index.html", sports=SPORTS, difficulties=DIFFICULTIES,
                               message="Please choose a sport and a difficulty."), 400
    return render_template("quiz.html", sport=sport, difficulty=difficulty)


@app.route("/api/generate", methods=["POST"])
def generate():
    data = request.get_json(silent=True) or {}
    sport, difficulty = data.get("sport"), data.get("difficulty")
    if sport not in SPORTS or difficulty not in DIFFICULTIES:
        return error("Please choose a valid sport and difficulty.")
    try:
        questions = ai_service.generate_quiz(sport, difficulty)
        token = uuid.uuid4().hex
        database.save_pending(token, sport, difficulty, questions)
    except ai_service.AIServiceError as e:
        return error(str(e), 502)
    except database.DatabaseError:
        return error("Database error. Please try again.", 500)
    # Correct answers are NOT sent to the browser.
    public = [{"question": q["question"], "options": q["options"]} for q in questions]
    return jsonify({"token": token, "questions": public})


@app.route("/api/answer", methods=["POST"])
def answer():
    data = request.get_json(silent=True) or {}
    token, index, choice = data.get("token"), data.get("index"), data.get("choice")
    try:
        quiz_data = database.get_pending(str(token))
        if not quiz_data:
            return error("Quiz not found. Please start again.", 404)
        questions = quiz_data["questions"]
        if not (isinstance(index, int) and 0 <= index < len(questions)
                and isinstance(choice, int) and 0 <= choice < 4):
            return error("Invalid answer.")
        answers = quiz_data["answers"]
        if str(index) in answers:
            return error("You already answered this question.", 409)
        answers[str(index)] = choice
        database.set_answers(token, answers)
    except database.DatabaseError:
        return error("Database error. Please try again.", 500)
    q = questions[index]
    return jsonify({"correct": choice == q["answer_index"],
                    "correct_index": q["answer_index"],
                    "explanation": q["explanation"]})


@app.route("/api/finish", methods=["POST"])
def finish():
    token = (request.get_json(silent=True) or {}).get("token")
    try:
        quiz_data = database.get_pending(str(token))
        if not quiz_data:
            return error("Quiz not found. Please start again.", 404)
        questions, answers = quiz_data["questions"], quiz_data["answers"]
        if len(answers) != len(questions):
            return error("Please answer all questions first.")
        details, correct = [], 0
        for i, q in enumerate(questions):
            chosen = answers[str(i)]
            is_right = chosen == q["answer_index"]
            correct += is_right
            details.append({"question": q["question"], "options": q["options"],
                            "chosen": chosen, "correct": q["answer_index"],
                            "explanation": q["explanation"], "is_correct": is_right})
        total = len(questions)
        percent = round(correct / total * 100, 1)
        quiz_id = database.finish_quiz(token, quiz_data["sport"], quiz_data["difficulty"],
                                       total, correct, percent, details)
    except database.DatabaseError:
        return error("Database error. Please try again.", 500)
    return jsonify({"redirect": f"/result/{quiz_id}"})


def feedback(percent):
    if percent == 100:
        return "Perfect score! You're a true champion! 🏆"
    if percent >= 70:
        return "Great job! You really know your sport! 🔥"
    if percent >= 40:
        return "Good effort! A little more practice and you'll be a star. 💪"
    return "Don't give up! Every champion started somewhere. 🌱"


@app.route("/result/<int:quiz_id>")
def result(quiz_id):
    try:
        res = database.get_result(quiz_id)
    except database.DatabaseError:
        return render_template("history.html", history=[], message="Database error."), 500
    if not res:
        return render_template("history.html", history=[], message="Result not found."), 404
    return render_template("result.html", r=res, message=feedback(res["score_percentage"]))


@app.route("/history")
def history():
    try:
        rows = database.list_history()
    except database.DatabaseError:
        return render_template("history.html", history=[], message="Database error."), 500
    return render_template("history.html", history=rows)


if __name__ == "__main__":
    app.run(debug=True)
