let currentPlayer = "X";
let AI = "O";
let board = ["", "", "", "", "", "", "", "", ""];
let statusText = document.getElementById("status");
let winPatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [2, 4, 6],
  [0, 4, 8],
  [2, 5, 8],
  [0, 3, 6],
  [1, 4, 7],
];

function restartGame() {
  board = ["", "", "", "", "", "", "", "", ""];
  currentPlayer = "X";
  statusText.innerText = "Player X turn";
  let cells = document.querySelectorAll(".cell");
  cells.forEach((cell) => {
    cell.innerText = "";
    cell.style.pointerEvents = "auto";
  });
}

function disable() {
  let cells = document.querySelectorAll(".cell");
  cells.forEach((cell) => {
    cell.style.pointerEvents = "none";
  });
}
function checkWinner() {
  for (let pattern of winPatterns) {
    let a = pattern[0];
    let b = pattern[1];
    let c = pattern[2];
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      statusText.innerText = board[a] + " is Winner";
      disable();
      return;
    }
  }
  if (!board.includes("")) {
    statusText.innerText = "Draw";
    disable();
  }
}
function playGame(cell, index) {
  if (board[index] !== "") {
    return;
  } else {
    board[index] = currentPlayer;
    cell.innerText = currentPlayer;
    checkWinner();
    if (
      statusText.innerText.includes("is Winner") ||
      statusText.innerText === "Draw"
    ) {
      return;
    }
    if (currentPlayer === "X") {
      currentPlayer = "O";
    } else {
      currentPlayer = "X";
    }
  }

  statusText.innerText = currentPlayer + " Player Turn";
}























