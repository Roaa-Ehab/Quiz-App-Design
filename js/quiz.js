export default class Quiz {
  constructor() {
    this.questions = [];
    this.questionNumber = 0;
    this.userScore = 0;
  }

  async getQuestions() {
    var questionsCount = document.getElementById("questionsNumber").value;
    var selectedCategory = document.getElementById("categoryMenu").value;
    var selectedDifficulty = document.getElementById("difficultyOptions").value;

    var apiUrl = '';
    apiUrl += `https://opentdb.com/api.php?amount=${questionsCount}`;
    apiUrl += `&difficulty=${selectedDifficulty}`;

    if (selectedCategory != "") {
      apiUrl += `&category=${selectedCategory}`;
    }

    var apiResponse = await fetch(apiUrl);
    var quizData = await apiResponse.json();

    this.questions = quizData.results;
  }
}