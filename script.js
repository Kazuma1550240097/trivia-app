const showAnswerButton = document.getElementById("show-answer");
const answerArea = document.getElementById("answer-area");
const genreText = document.getElementById("genre");
const questionText = document.getElementById("question");
const answerText = document.getElementById("answer");
const detailText = document.getElementById("detail");
const nextButton = document.getElementById("next");
const genreSelect = document.getElementById("genre-select");
const splash = document.getElementById("splash");
const copyButton = document.getElementById("copy");
let triviaList = [];
let currentId = -1;
let currentTrivia = null;
const appUrl = "https://kazuma1550240097.github.io/trivia-app/";

function hideSplash(){
    splash.classList.add("hide");
}

function getFilteredList(){
    if(genreSelect.value ==="all"){
        return triviaList;
    }
    return triviaList.filter(function(trivia){
        return trivia.genre === genreSelect.value;
    });
}

function resetAnswer(){
    showAnswerButton.hidden = false;
    answerArea.hidden = true;
}

function showRandomTrivia(){
    const list = getFilteredList();
    if (list.length === 0){
        genreText.textContent = "";
        questionText.textContent = "このジャンルの雑学はまだありません";
        showAnswerButton.hidden = true;
        return;
    }
    let index = Math.floor(Math.random() * list.length);
    while (list[index].id === currentId && list.length > 1){
        index = Math.floor(Math.random() * list.length);
    }
    const trivia = list[index];
    currentId = trivia.id;
    currentTrivia = trivia;
    genreText.textContent = trivia.genre;
    questionText.textContent = trivia.question;
    answerText.textContent = trivia.answer;
    detailText.textContent = trivia.detail;
}

showAnswerButton.addEventListener("click", function () {
    answerArea.hidden = false; //表示する
    showAnswerButton.hidden = true;  //隠す
});

copyButton.addEventListener("click",async function(){
    const text = `【問題】${currentTrivia.question}
【答え】${currentTrivia.answer}
【補足】${currentTrivia.detail}
【出典】${currentTrivia.source}
【URL】${appUrl}`;
    await navigator.clipboard.writeText(text);
    copyButton.textContent = "コピーしました";
    setTimeout(function(){
        copyButton.textContent = "コピー";
    },2000);
});

nextButton.addEventListener("click", function(){
    resetAnswer();
    showRandomTrivia();
});

genreSelect.addEventListener("change",function(){
    resetAnswer();
    showRandomTrivia();
    });

async function loadTrivia(){
    const response = await fetch("data.json");
    triviaList = await response.json();
    showRandomTrivia();
}

setTimeout(hideSplash, 2000);

splash.addEventListener("click", hideSplash);

loadTrivia();


