const TOTAL_TILES = 25;

const board = document.getElementById("game-board");
const balanceEl = document.getElementById("balance");
const betInput = document.getElementById("bet-amount");
const mineSelect = document.getElementById("mine-count");
const startBtn = document.getElementById("start-btn");
const cashoutBtn = document.getElementById("cashout-btn");
const multiplierEl = document.getElementById("multiplier");

let balance = 999999999999999999999999;
let betAmount = 0;
let mineCount = 3;
let mines = new Set();
let revealedTiles = [];
let gameOver = false;
let gameStarted = false;
let currentMultiplier = 1;


const BASE_MULTIPLIERS = {
  3: 1.2,
  4: 1.35,
  5: 1.55,
  6: 1.8
};


function generateMines() {
  mines.clear();
  while (mines.size < mineCount) {
    mines.add(Math.floor(Math.random() * TOTAL_TILES));
  }
}

function createBoard() {
  board.innerHTML = "";
  revealedTiles = Array(TOTAL_TILES).fill(false);
  gameOver = false;

  for (let i = 0; i < TOTAL_TILES; i++) {
    const tile = document.createElement("button");
    tile.classList.add("tile");
    tile.textContent = "❓";

    tile.addEventListener("click", () => handleTileClick(tile, i));

    board.appendChild(tile);
  }
}

function startGame() {
  betAmount = Number(betInput.value);
  mineCount = Number(mineSelect.value);

  if (betAmount <= 0 || betAmount > balance) {
    alert("Invalid bet amount");
    return;
  }

  balance -= betAmount;
  balanceEl.textContent = balance;

  currentMultiplier = 1;
  multiplierEl.textContent = "1.00x";

  generateMines();
  createBoard();

  gameStarted = true;
  cashoutBtn.disabled = false;
  startBtn.disabled = true;
}

function handleTileClick(tile, index) {
  if (!gameStarted || gameOver || revealedTiles[index]) return;

  revealedTiles[index] = true;
  tile.classList.add("revealed");

  if (mines.has(index)) {
    tile.textContent = "💣";
    gameOver = true;
    endGame(false);
  } else {
    tile.textContent = "💎";
    increaseMultiplier();
  }
}

function increaseMultiplier() {
  currentMultiplier *= BASE_MULTIPLIERS[mineCount];
  multiplierEl.textContent = currentMultiplier.toFixed(2) + "x";
}

function cashout() {
  if (!gameStarted) return;

  const winnings = Math.floor(betAmount * currentMultiplier);
  balance += winnings;
  balanceEl.textContent = balance;

  alert(`You won ${winnings} 💰`);

  endGame(true);
}

function endGame(cashedOut) {
  gameStarted = false;
  gameOver = true;
  cashoutBtn.disabled = true;
  startBtn.disabled = false;

  revealAllMines();

  if (!cashedOut) {
    alert("You lost your bet 💥");
  }
}

function revealAllMines() {
  const tiles = document.querySelectorAll(".tile");
  mines.forEach(index => {
    tiles[index].textContent = "💣";
    tiles[index].classList.add("revealed");
  });
}


startBtn.addEventListener("click", startGame);
cashoutBtn.addEventListener("click", cashout);


createBoard();
