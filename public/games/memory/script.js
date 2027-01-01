const gameBoard = document.querySelector("#game-board");
const moveCount = document.querySelector("#move");
const matchCount = document.querySelector("#match");
const timeDisplay = document.querySelector("#time");
const gameStatus = document.querySelector(".game-status");
const restartBtn = document.querySelector(".restart");

const symbols = ["A","B","C","D","E","F","G","H"];
const cards = [...symbols,...symbols];

function shuffleCards() {
    for (let i = cards.length - 1 ; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];        
    }
}

function renderCards() {
    cards.forEach((symbol) => {
        const button = document.createElement("button");
        button.classList.add("memory-card");
        button.textContent = "?";
        button.dataset.symbol = symbol;
        gameBoard.appendChild(button);

        button.addEventListener("click",() => {
            flipCard(button);
        });
    })
}

let moves = 0;
let matches = 0;
let gameActive = true;

let firstCard = null;
let secondCard = null;
let lockBoard = false;

let seconds = 0;
let timerInterval = null;
let timerStarted = false;
let mismatchTimeout = null;

function updateTimer(){
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const formattedMinutes = String(minutes).padStart(2, "0");
    const formattedRemainingseconds = String(remainingSeconds).padStart(2, "0");

    timeDisplay.textContent = `${formattedMinutes}:${formattedRemainingseconds}`;

}

function startTimer(){
    if (timerStarted) {
        return;
    }
    timerStarted = true;
    timerInterval = setInterval(() => {
        seconds++;
        updateTimer();
    }, 1000);
}

function stopTimer(){
    clearInterval(timerInterval);
    timerInterval = null;
    timerStarted = false;
}

function flipCard(card){
    if (card.classList.contains("flipped") || lockBoard === true || !gameActive ) {
        return
    }
    startTimer()
    card.textContent = card.dataset.symbol;
    card.classList.add("flipped")
    if (firstCard === null) {
        firstCard = card;
        return;
    }
    if (secondCard === null) {
        secondCard = card;
       
    }
    checkMatch()
}


function checkMatch(){
    moves+=1;
    moveCount.textContent = moves;
    if (firstCard.dataset.symbol === secondCard.dataset.symbol) {
        matches+=1;
        firstCard.classList.add("matched");
        secondCard.classList.add("matched");
        matchCount.textContent = `${matches}/${symbols.length}`
        // console.log("Match found!")
        resetSelection();
        checkWins();
    } else{
        // console.log("No Match!")
        lockBoard = true;
        mismatchTimeout = setTimeout(() => {
            firstCard.textContent = "?";
            secondCard.textContent = "?";
            firstCard.classList.remove("flipped");
            secondCard.classList.remove("flipped");
            resetSelection();
        }, 1000);
    }
}

function resetSelection(){
    firstCard = null
    secondCard = null
    lockBoard = false
}

function checkWins(){
    if (matches === symbols.length) {
        gameActive = false;
        stopTimer();
        gameStatus.textContent = "GAME COMPLETED!"
    }
}

function restartGame() {
    clearTimeout(mismatchTimeout);
    mismatchTimeout = null;
    stopTimer();
    moves = 0;
    matches = 0;
    seconds = 0;
    gameActive = true;
    resetSelection();
    moveCount.textContent = moves;
    matchCount.textContent = `${matches}/${symbols.length}`;
    updateTimer()
    gameStatus.textContent = "FIND THE MATCHING PAIRS";
    gameBoard.innerHTML = "";
    shuffleCards();
    renderCards();
}

restartBtn.addEventListener("click", restartGame);


shuffleCards();
renderCards();


// console.log(cards);
// console.log(cards.length);