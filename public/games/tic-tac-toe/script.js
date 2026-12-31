const cells = document.querySelectorAll(".cell");
const gameStatus = document.querySelector(".game-status");
const restartBtn = document.querySelector(".restart");
const scoreX = document.getElementById("score-x");
const scoreO = document.getElementById("score-o");
const scoreDraw = document.getElementById("score-draw");

let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

let xWins = 0;
let oWins = 0;
let draws = 0;

const winningCombinations = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

function checkWinner() {
        winningCombinations.forEach((combination) => {
            if (!gameActive) {
                return;
            }
            const [a,b,c] = combination
            if (board[a]!== "" && board[a] === board[b] && board[b] === board[c]) {
                // console.log("Winnder found!")
                gameActive = false
                gameStatus.textContent = `PLAYER ${currentPlayer} Won`;
                if (currentPlayer === "X") {
                    xWins +=1;
                } else if (currentPlayer === "O") {
                    oWins +=1;
                }
                updateScoreboard()
            }
        })
    }

function checkDraw() {
        if (!board.includes("")) {
            gameActive = false;
            gameStatus.textContent = "Game Draw!";
            draws +=1;
        }
        updateScoreboard()
    }

function restartGame() {
        board = ["", "", "", "", "", "", "", "", ""];
        currentPlayer = "X";
        gameActive = true;
        cells.forEach((cell) => {
            cell.textContent = "";
        })
        gameStatus.textContent = `PLAYER ${currentPlayer}'S TURN`;
    }

restartBtn.addEventListener("click", restartGame)

function updateScoreboard(){
    scoreX.textContent = xWins;
    scoreO.textContent = oWins;
    scoreDraw.textContent = draws;
}

cells.forEach((cell) => {
  cell.addEventListener("click", () => {
    const index = cell.dataset.index;
    if (board[index] !== "" || !gameActive) {
      return;
    }
    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    // console.log(board);
    checkWinner()
    if (!gameActive) {
        return
    }
    checkDraw()
    if (!gameActive) {
        return
    }
    if (currentPlayer === "X") {
      currentPlayer = "O";
    } else if (currentPlayer === "O") {
      currentPlayer = "X";
    }
    gameStatus.textContent = `PLAYER ${currentPlayer}'S TURN`;
  });
});
