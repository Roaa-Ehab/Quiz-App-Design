import Quiz from "./quiz.js";
import Question from "./question.js";

var quizForm = document.getElementById("quizOptions");
var questionsContainer = document.getElementById("questionsContainer");
var quiz;

document.getElementById("startQuiz").onclick = startQuiz;

quizForm.onsubmit = function (event) {
  event.preventDefault();
};

document.onkeydown = function (event) {
  var answerButtons = document.querySelectorAll(".answer-btn");
  var pressedButton = answerButtons[event.key - 1];

  if (pressedButton) {
    pressedButton.click();
  }
};

async function startQuiz() {
  var questionsCount = document.getElementById("questionsNumber").value;

  if (questionsCount < 1 || questionsCount > 50) {
    alert("Please enter a number from 1 to 50");
    return;
  }

  quizForm.style.display = "none";
  questionsContainer.innerHTML = `<div class="loading-overlay">
    <div class="loading-spinner"></div>
    <p class="loading-text">Loading Questions...</p>
  </div>`;

  quiz = new Quiz();

  try {
    await quiz.getQuestions();
  } catch (error) {
    quiz.questions = [];
  }

  if (!quiz.questions || quiz.questions.length == 0) {
    showError();
    return;
  }

  nextQuestion();
}

function nextQuestion() {
  if (quiz.questionNumber == quiz.questions.length) {
    showFinalScore();
    return;
  }

  quiz.questionNumber++;
  var question = new Question(quiz, finishQuestion);
  question.show();
}

function finishQuestion(isCorrect) {
  if (isCorrect) {
    quiz.userScore++;
  }

  nextQuestion();
}

function showFinalScore() {
  var playerName = document.getElementById("playerName").value;
  var finalScoreCard = '';
  finalScoreCard += `<div class="game-card results-card">`;
  finalScoreCard += `<h2 class="results-title">Quiz Complete!</h2>`;
  finalScoreCard += `<p class="results-score-display">${quiz.userScore}/${quiz.questions.length}</p>`;
  finalScoreCard += `<p class="results-percentage">${Math.round((quiz.userScore / quiz.questions.length) * 100)}% Accuracy</p>`;
  finalScoreCard += `<button class="btn-restart">Play Again</button>`;
  finalScoreCard += `</div>`;
  questionsContainer.innerHTML = finalScoreCard;

  if (playerName != "") {
    document.querySelector(".results-title").textContent = `Well done, ${playerName}!`;
  }

  document.querySelector(".btn-restart").onclick = goHome;
}

function showError() {
  questionsContainer.innerHTML = `<div class="game-card error-card">
    <h3 class="error-title">Oops! Something went wrong</h3>
    <p class="error-message">Wait a few seconds or choose fewer questions.</p>
    <button class="btn-play retry-btn">Try Again</button>
  </div>`;

  document.querySelector(".retry-btn").onclick = goHome;
}

function goHome() {
  questionsContainer.innerHTML = "";
  quizForm.style.display = "";
}