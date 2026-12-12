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
const favoriteButton = document.getElementById("favorite");
let triviaList = [];
let currentTrivia = null;
let favoriteIds = loadFavoriteIds(); // お気に入りのIDをロードする
const appUrl = "https://kazuma1550240097.github.io/trivia-app/";

// お気に入りのIDをローカルストレージからロードする関数
function loadFavoriteIds() {
    const saved = localStorage.getItem("favoriteIds");
    if(saved === null){
        return [];
    }
    return JSON.parse(saved);
}
// お気に入りのIDをローカルストレージに保存する関数
function saveFavorites() {
    localStorage.setItem("favoriteIds",JSON.stringify(favoriteIds));
}
//☆と★を切り替える
function updateFavoriteButton(){
    if (favoriteIds.includes(currentTrivia.id)){
        favoriteButton.textContent = "★";
    } else {
        favoriteButton.textContent = "☆";
    }
}

function hideSplash(){
    splash.classList.add("hide");
}

function getFilteredList(){
    if(genreSelect.value ==="all"){
        return triviaList;
    }
    if(genreSelect.value === "favorite"){
        return triviaList.filter(function(trivia){
            return favoriteIds.includes(trivia.id)
        });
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
        if(genreSelect.value === "favorite"){
             questionText.textContent = "お気に入りはまだありません。☆を押して登録しましょう。";
        }else{
            questionText.textContent = "このジャンルの雑学はまだありません";
        }
        showAnswerButton.hidden = true;
        favoriteButton.hidden = true;
        return;
    }
    let index = Math.floor(Math.random() * list.length);
    while (list[index] === currentTrivia && list.length > 1){
        index = Math.floor(Math.random() * list.length);
    }
    const trivia = list[index];
    currentTrivia = trivia;
    genreText.textContent = trivia.genre;
    questionText.textContent = trivia.question;
    answerText.textContent = trivia.answer;
    detailText.textContent = trivia.detail;
    updateFavoriteButton();
    favoriteButton.hidden = false; // お気に入りボタンを表示する
}
//☆ボタンが押されたとき
favoriteButton.addEventListener("click", function(){
    const id = currentTrivia.id;
    if(favoriteIds.includes(id)){
        favoriteIds = favoriteIds.filter(function(favoriteId){
            return favoriteId !== id; // 今の id 以外を残す ＝ 今の id を外す
        });
    } else {
        favoriteIds.push(id); // 今の id を追加する
    }
    saveFavorites(); // ローカルストレージに保存する
    updateFavoriteButton(); // ボタンの表示を更新する
});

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
    await navigator.clipboard.writeText(text);// コピーする（終わるまで待つ）
    copyButton.textContent = "コピーしました";// ボタンの文字を変える
    setTimeout(function(){
        copyButton.textContent = "コピー";// 2秒後に戻す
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


