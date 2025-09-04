let cells = document.querySelectorAll(".cell");
let statusText = document.getElementById("status");
let currentPlayer = "X";
let gameActive = true;

function checkWinner() {
  let wins = [
    [0,1,2], [3,4,5], [6,7,8], // rows
    [0,3,6], [1,4,7], [2,5,8], // columns
    [0,4,8], [2,4,6]           // diagonals
  ];

  for (let combo of wins) {
    let [a,b,c] = combo;
    if (cells[a].textContent &&
        cells[a].textContent === cells[b].textContent &&
        cells[a].textContent === cells[c].textContent) {
      statusText.textContent = "Player " + currentPlayer + " wins!";
      gameActive = false;
      return true;
    }
  }
  return false;
}

function cellClick(event) {
  let cell = event.target;
  if (cell.textContent === "" && gameActive) {
    cell.textContent = currentPlayer;
    if (checkWinner()) return;

    // Check draw
    if ([...cells].every(c => c.textContent !== "")) {
      statusText.textContent = "It's a draw!";
      gameActive = false;
      return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = "Player " + currentPlayer + "'s turn";
  }
}

cells.forEach(cell => cell.addEventListener("click", cellClick));

function resetGame() {
  cells.forEach(cell => cell.textContent = "");
  currentPlayer = "X";
  gameActive = true;
  statusText.textContent = "Player X's turn";
}
