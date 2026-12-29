export default class Question {
  constructor(quiz, finishQuestion) {
    this.quiz = quiz;
    this.finishQuestion = finishQuestion;
    this.secondsLeft = 15;
    this.questionTimer = null;
    this.correctAnswerNumber = 0;
  }

  show() {
    var currentQuestion = this.quiz.questions[this.quiz.questionNumber - 1];
    var questionNumber = this.quiz.questionNumber;
    var totalQuestions = this.quiz.questions.length;
    var answerChoices = currentQuestion.incorrect_answers;
    answerChoices.push(currentQuestion.correct_answer);
    answerChoices.sort();
    this.correctAnswerNumber = answerChoices.indexOf(currentQuestion.correct_answer);

    var questionCard = '';
    questionCard += `<div class="game-card question-card">`;
    questionCard += `<div class="xp-bar-container">
    <div class="xp-bar-header">
      <span class="xp-label">Progress</span>
      <span class="xp-value">Question ${questionNumber}/${totalQuestions}</span>
    </div>
    <div class="xp-bar">
      <div class="xp-bar-fill" style="width: ${(questionNumber / totalQuestions) * 100}%"></div>
    </div>
  </div>`;
    questionCard += `<div class="stats-row">
    <div class="stat-badge category">${currentQuestion.category}</div>
    <div class="stat-badge difficulty ${currentQuestion.difficulty}">${currentQuestion.difficulty}</div>
    <div class="stat-badge timer"><i class="fa-solid fa-stopwatch"></i> <span class="timer-value">15</span>s</div>
  </div>`;
    questionCard += `<h2 class="question-text">${currentQuestion.question}</h2>`;
    questionCard += `<div class="answers-grid">`;

    for (var i = 0; i < answerChoices.length; i++) {
      questionCard += `<button class="answer-btn">
      <span class="answer-key">${i + 1}</span>
      <span class="answer-text">${answerChoices[i]}</span>
    </button>`;
    }

    questionCard += `</div>`;
    questionCard += `<p class="keyboard-hint">Press 1-${answerChoices.length} to select</p>`;
    questionCard += `<div class="score-panel">
    <div class="score-item">
      <div class="score-item-label">Score</div>
      <div class="score-item-value">${this.quiz.userScore}</div>
    </div>
  </div>`;
    questionCard += `</div>`;

    document.getElementById("questionsContainer").innerHTML = questionCard;

    var answerButtons = document.querySelectorAll(".answer-btn");
    this.questionTimer = setInterval(() => this.updateTimer(), 1000);

    for (let i = 0; i < answerButtons.length; i++) {
      answerButtons[i].onclick = () => this.checkAnswer(i);
    }
  }

  updateTimer() {
    this.secondsLeft--;
    document.querySelector(".timer-value").innerHTML = this.secondsLeft;

    if (this.secondsLeft <= 5) {
      document.querySelector(".timer").classList.add("warning");
    }

    if (this.secondsLeft == 0) {
      document.querySelector(".question-card").innerHTML += `<div class="time-up-message">TIME'S UP!</div>`;
      this.checkAnswer(-1);
    }
  }

  checkAnswer(selectedAnswerNumber) {
    clearInterval(this.questionTimer);
    var answerButtons = document.querySelectorAll(".answer-btn");

    for (var i = 0; i < answerButtons.length; i++) {
      answerButtons[i].disabled = true;
    }

    if (selectedAnswerNumber == this.correctAnswerNumber) {
      answerButtons[selectedAnswerNumber].classList.add("correct");
    } else {
      answerButtons[this.correctAnswerNumber].classList.add("correct-reveal");

      if (selectedAnswerNumber != -1) {
        answerButtons[selectedAnswerNumber].classList.add("wrong");
      }
    }

    setTimeout(() => {
      this.finishQuestion(selectedAnswerNumber == this.correctAnswerNumber);
    }, 1500);
  }
}