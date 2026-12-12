// ===============================
// 1. 画面の部品を見つける
// ===============================
// document.getElementById("名札") で、その名札の部品をページから探し、名前を付けて覚えておく
const showAnswerButton = document.getElementById("show-answer");  // 「答えを見る」ボタン
const answerArea = document.getElementById("answer-area");  // 答えと補足をまとめた箱
const genreText = document.getElementById("genre");  // ジャンルを表示する場所
const questionText = document.getElementById("question");  // 問題文を表示する場所
const answerText = document.getElementById("answer");  // 答えを表示する場所
const detailText = document.getElementById("detail");  // 補足を表示する場所
const nextButton = document.getElementById("next");  // 「次へ」ボタン
const genreSelect = document.getElementById("genre-select");  // ジャンルを選ぶプルダウン
const splash = document.getElementById("splash");  // 起動画面
const copyButton = document.getElementById("copy");  // 「コピー」ボタン
const favoriteButton = document.getElementById("favorite");  // ☆ボタン

// ===============================
// 2. 覚えておく変数
// ===============================
let triviaList = [];  // data.json から読み込んだ雑学のリスト（最初は空っぽ）
let currentTrivia = null;  // 今表示している雑学（最初はまだ何もない）
let favoriteIds = loadFavoriteIds();  // お気に入りにした雑学の id のリスト（保存してあれば読み込む）
const appUrl = "https://kazuma1550240097.github.io/trivia-app/";  // コピーするときに付けるアプリのURL

// ===============================
// 3. お気に入りの保存と読み込み
// ===============================
// お気に入りのIDをローカルストレージからロードする関数
function loadFavoriteIds() {  
    const saved = localStorage.getItem("favoriteIds");  // 保存してある文字を取り出す（なければ null）
    if(saved === null){   // まだ一度も保存していなければ、空のリストを返す
        return [];  
    }
    return JSON.parse(saved);   // 保存してあれば、文字をリストに戻して返す
}
// お気に入りのIDをローカルストレージに保存する関数
function saveFavorites() {
    localStorage.setItem("favoriteIds",JSON.stringify(favoriteIds));  // リストを文字にして保存する
}
// 今の雑学がお気に入りなら★、そうでなければ☆にする
function updateFavoriteButton(){
    if (favoriteIds.includes(currentTrivia.id)){  // 今の雑学の id が、お気に入りのリストに入っていれば
        favoriteButton.textContent = "★";  // ボタンの文字を★にする（登録済み）
    } else {  // 入っていなければ
        favoriteButton.textContent = "☆";  // ボタンの文字を☆にする（まだ登録していない）
    }
}

// ===============================
// 4. 画面の表示を変える関数
// ===============================
// 起動画面を消す（CSS の #splash.hide が当たり、透明になってタップも受け付けなくなる）
function hideSplash(){
    splash.classList.add("hide");
}
// プルダウンで選ばれているものに合わせて、雑学のリストを絞り込んで返す
function getFilteredList(){
    if(genreSelect.value ==="all"){
        return triviaList;  // 「すべて」なら、全部をそのまま返す
    }
    if(genreSelect.value === "favorite"){
        return triviaList.filter(function(trivia){
            return favoriteIds.includes(trivia.id); // 「★お気に入り」なら、id がお気に入りに入っているものだけ残す
        });
    }
    return triviaList.filter(function(trivia){
        return trivia.genre === genreSelect.value;  // それ以外なら、選ばれたジャンルと同じものだけ残す
    });
}
// 答えを隠して、「答えを見る」ボタンを戻す
function resetAnswer(){
    showAnswerButton.hidden = false;
    answerArea.hidden = true;
}
// 雑学をランダムに1つ選んで画面に出す
function showRandomTrivia(){
    const list = getFilteredList();  // 選ばれているものに合わせた雑学のリストをもらう
    if (list.length === 0){  // リストが0個のとき：メッセージを出して、ボタンを隠して終わる
        genreText.textContent = "";
        if(genreSelect.value === "favorite"){
             questionText.textContent = "お気に入りはまだありません。☆を押して登録しましょう。";
        }else{
            questionText.textContent = "このジャンルの雑学はまだありません";
        }
        showAnswerButton.hidden = true;
        favoriteButton.hidden = true;
        return;  // ここで関数を終わらせる（下の行には進まない）
    }
    // ランダムな番号を選ぶ（リストの数が3なら 0・1・2 のどれか）
    let index = Math.floor(Math.random() * list.length);
    // さっきと同じ雑学だったら選び直す（リストが1個のときは選び直さない。永遠に終わらなくなるため）
    while (list[index] === currentTrivia && list.length > 1){
        index = Math.floor(Math.random() * list.length);
    }
    const trivia = list[index];  // 選んだ番号の雑学を取り出す
    currentTrivia = trivia;  // 今の雑学として覚えておく（次の選び直しとコピー、お気に入りで使う）
    // 画面の部品に、雑学の中身を入れる（答えと補足は隠れたまま入れておく）
    genreText.textContent = trivia.genre;
    questionText.textContent = trivia.question;
    answerText.textContent = trivia.answer;
    detailText.textContent = trivia.detail;
    updateFavoriteButton();   // ☆か★かを今の雑学に合わせる
    favoriteButton.hidden = false;  // 0個のときに隠した☆ボタンを表示に戻す
}

// ===============================
// 5. ボタンが押されたときの処理（押されるまでは動かない）
// ===============================
// ☆ボタン：お気に入りに足す、または外す
favoriteButton.addEventListener("click", function(){
    const id = currentTrivia.id;  // 今の雑学の id
    if(favoriteIds.includes(id)){
        favoriteIds = favoriteIds.filter(function(favoriteId){
            return favoriteId !== id; // 今の id 以外を残す ＝ 今の id を外す
        });
    } else {
        favoriteIds.push(id);  // リストの最後に今の id を足す
    }
    saveFavorites();  // 変えたリストをブラウザに保存する
    updateFavoriteButton();  // ☆と★の表示を変える
});
// 「答えを見る」ボタン：答えを表示して、ボタンを隠す
showAnswerButton.addEventListener("click", function () {
    answerArea.hidden = false; //表示する
    showAnswerButton.hidden = true;  //隠す
});
// 「コピー」ボタン：今の雑学の中身を文章にしてコピーする
copyButton.addEventListener("click",async function(){  
    // ` ` の中の ${ } に、今の雑学の中身が入る。改行もそのまま入る
    const text = `【問題】${currentTrivia.question} 
【答え】${currentTrivia.answer}
【補足】${currentTrivia.detail}
【出典】${currentTrivia.source}
【URL】${appUrl}`;
    await navigator.clipboard.writeText(text);  // コピーする（終わるまで待つ）
    copyButton.textContent = "コピーしました";   // ボタンの文字を変えて、コピーできたことを知らせる
    setTimeout(function(){
        copyButton.textContent = "コピー";  // 2秒後に元の文字に戻す
    },2000);
});
// 「次へ」ボタン：答えを隠してから、次の雑学を出す
// （順番が大事：逆にすると、0個のときに隠したボタンをまた表示してしまう）
nextButton.addEventListener("click", function(){
    resetAnswer();
    showRandomTrivia();
});
// プルダウンで選ばれたとき：「次へ」と同じことをする
genreSelect.addEventListener("change",function(){
    resetAnswer();
    showRandomTrivia();
});
// 起動画面がタップされたら、すぐ消す（関数の名前だけを渡すので () は付けない）
splash.addEventListener("click", hideSplash);

// ===============================
// 6. 雑学を読み込む
// ===============================
async function loadTrivia(){
    const response = await fetch("data.json");  // data.json を取ってくる（終わるまで待つ）
    triviaList = await response.json();  // JavaScript で使える形に変えて、リストに入れる
    showRandomTrivia();  // 最初の雑学を出す
}

// ===============================
// 7. アプリを開いたときに最初に動く処理
// ===============================
setTimeout(hideSplash, 2000);  // 2秒後に起動画面を消す

loadTrivia();  // 雑学を読み込む（起動画面の裏で準備する）


