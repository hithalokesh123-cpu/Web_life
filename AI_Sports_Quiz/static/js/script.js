// Quiz page logic. The browser never sees correct answers until the server reveals them.
const app = document.getElementById("app");
const $ = (id) => document.getElementById(id);
let token, questions = [], current = 0, answered = false;

function showError(msg) {
  $("loading").classList.add("hidden");
  $("quiz").classList.add("hidden");
  const e = $("error");
  e.textContent = msg + " ";
  const a = document.createElement("a");
  a.href = "/"; a.textContent = "Go back";
  e.appendChild(a);
  e.classList.remove("hidden");
}

async function post(url, body) {
  const res = await fetch(url, {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || "Something went wrong.");
  return data;
}

function render() {
  answered = false;
  $("counter").textContent = `Question ${current + 1} of ${questions.length}`;
  $("bar").style.width = `${(current / questions.length) * 100}%`;
  $("question").textContent = questions[current].question;
  $("explanation").classList.add("hidden");
  $("next").classList.add("hidden");
  $("next").textContent = current === questions.length - 1 ? "Finish Quiz ✔" : "Next Question →";
  const box = $("options");
  box.innerHTML = "";
  questions[current].options.forEach((text, i) => {
    const b = document.createElement("button");
    b.className = "option";
    b.textContent = text;
    b.addEventListener("click", () => choose(i));
    box.appendChild(b);
  });
}

async function choose(i) {
  if (answered) return;       // block double submission
  answered = true;
  const buttons = [...document.querySelectorAll(".option")];
  buttons.forEach((b) => (b.disabled = true));
  try {
    const r = await post("/api/answer", { token, index: current, choice: i });
    buttons[r.correct_index].classList.add("correct");
    if (!r.correct) buttons[i].classList.add("wrong");
    const ex = $("explanation");
    ex.textContent = (r.correct ? "✅ Correct! " : "❌ Not quite. ") + r.explanation;
    ex.classList.remove("hidden");
    $("next").classList.remove("hidden");
  } catch (e) {
    showError(e.message);
  }
}

$("next").addEventListener("click", async () => {
  if (current < questions.length - 1) { current++; render(); return; }
  try {
    const r = await post("/api/finish", { token });
    window.location = r.redirect;
  } catch (e) { showError(e.message); }
});

(async function start() {
  try {
    const data = await post("/api/generate", {
      sport: app.dataset.sport, difficulty: app.dataset.difficulty,
    });
    token = data.token; questions = data.questions;
    $("loading").classList.add("hidden");
    $("quiz").classList.remove("hidden");
    render();
  } catch (e) { showError(e.message); }
})();
