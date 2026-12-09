const showAnswerButton = document.getElementById("show-answer");
const answerArea = document.getElementById("answer-area");
const genreText = document.getElementById("genre");
const questionText = document.getElementById("question");
const answerText = document.getElementById("answer");
const detailText = document.getElementById("detail");
const nextButton = document.getElementById("next");
let triviaList = [];
let currentIndex = -1;

function showRandomTrivia(){
    let index = Math.floor(Math.random() * triviaList.length);
    while (index === currentIndex && triviaList.length > 1){
        index = Math.floor(Math.random() * triviaList.length);
    }
    currentIndex = index;
    const trivia = triviaList[index];
    genreText.textContent = trivia.genre;
    questionText.textContent = trivia.question;
    answerText.textContent = trivia.answer;
    detailText.textContent = trivia.detail;
}

showAnswerButton.addEventListener("click", function () {
    answerArea.hidden = false; //表示する
    showAnswerButton.hidden = true;  //隠す
});

nextButton.addEventListener("click", function(){
    showRandomTrivia();
    showAnswerButton.hidden = false;
    answerArea.hidden = true;
})

async function loadTrivia(){
    const response = await fetch("data.json");
    triviaList = await response.json();
    showRandomTrivia();
}

loadTrivia();


