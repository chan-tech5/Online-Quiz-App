const questionEl = document.querySelector(".question");
const optionsEl = document.querySelector(".options");
const timerEl = document.getElementById("time");
const resultEl = document.querySelector(".result");
const scoreEl = document.getElementById("score");
const restartBtn = document.querySelector(".restart-btn");

let questions = [];
let currentQuestion = 0;
let score = 0;
let timeLeft = 30;
let timer;

// Fetch questions from Open Trivia DB API
async function loadQuestions() {
  try {
    const res = await fetch("https://opentdb.com/api.php?amount=5&type=multiple");
    const data = await res.json();
    questions = data.results.map((q) => {
      // Decode HTML entities from API
      const txt = document.createElement("textarea");
      txt.innerHTML = q.question;
      let question = txt.value;

      // Mix correct and incorrect answers
      const options = [...q.incorrect_answers, q.correct_answer].sort(
        () => Math.random() - 0.5
      );

      return {
        question,
        options,
        answer: q.correct_answer,
      };
    });
    startQuiz();
  } catch (err) {
    questionEl.textContent = "Failed to load questions. Try again.";
  }
}

function startQuiz() {
  score = 0;
  currentQuestion = 0;
  resultEl.style.display = "none";
  restartBtn.style.display = "none";
  loadQuestion();
}

function loadQuestion() {
  clearInterval(timer);
  timeLeft = 30;
  timerEl.textContent = timeLeft;

  timer = setInterval(() => {
    timeLeft--;
    timerEl.textContent = timeLeft;
    if (timeLeft === 0) {
      clearInterval(timer);
      nextQuestion();
    }
  }, 1000);

  let q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionsEl.innerHTML = "";
  q.options.forEach((opt) => {
    const btn = document.createElement("button");
    btn.textContent = opt;
    btn.classList.add("option-btn");
    btn.onclick = () => checkAnswer(opt, q.answer);
    optionsEl.appendChild(btn);
  });
}

function checkAnswer(selected, correct) {
  if (selected === correct) score++;
  nextQuestion();
}

function nextQuestion() {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
}

function showResult() {
  clearInterval(timer);
  questionEl.textContent = "Quiz Completed!";
  optionsEl.innerHTML = "";
  resultEl.style.display = "block";
  scoreEl.textContent = score + " / " + questions.length;
  restartBtn.style.display = "block";
}

restartBtn.addEventListener("click", () => {
  loadQuestions();
});

// Start by loading questions
loadQuestions();
