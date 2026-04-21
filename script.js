const words = [
  { word: "apple", hint: "A fruit 🍎" },
  { word: "car", hint: "A vehicle 🚗" },
  { word: "python", hint: "Programming language 🐍" }
];

let selectedWord = "";
let guessed = [];
let lives = 5;
let timeLeft = 30;

// Sounds (Online)
const winSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-winning-chimes-2015.mp3");
const loseSound = new Audio("https://assets.mixkit.co/sfx/preview/mixkit-player-losing-or-failing-2042.mp3");

// Compliments
const compliments = [
  "🔥 Amazing!",
  "🎉 Genius!",
  "😎 Pro Player!",
  "💯 Perfect!",
  "🚀 You nailed it!"
];

function startGame() {
  const random = words[Math.floor(Math.random() * words.length)];
  selectedWord = random.word;
  document.getElementById("hint").innerText = "Hint: " + random.hint;

  guessed = [];
  lives = 5;
  timeLeft = 30;

  updateDisplay();
  startTimer();
}

function updateDisplay() {
  let display = "";

  for (let letter of selectedWord) {
    display += guessed.includes(letter) ? letter : "_";
  }

  document.getElementById("wordDisplay").innerText = display;
  document.getElementById("lives").innerText = lives;
}

function checkLetter() {
  const input = document.getElementById("input");
  const letter = input.value.toLowerCase();
  input.value = "";

  if (!letter) return;

  if (!guessed.includes(letter)) {
    guessed.push(letter);

    if (!selectedWord.includes(letter)) {
      lives--;
    }
  }

  updateDisplay();
  checkGame();
}

function checkGame() {
  let won = selectedWord.split("").every(l => guessed.includes(l));

  if (won) {
    gameOver(true);
  } else if (lives <= 0) {
    gameOver(false);
  }
}

function gameOver(win) {
  clearInterval(timer);

  const popup = document.getElementById("popup");
  const resultText = document.getElementById("resultText");

  if (win) {
    winSound.play();
    resultText.innerText =
      compliments[Math.floor(Math.random() * compliments.length)];
  } else {
    loseSound.play();
    resultText.innerText = "❌ You Lost!";
  }

  popup.classList.add("show");
}

function restartGame() {
  document.getElementById("popup").classList.remove("show");
  startGame();
}

// Timer
let timer;
function startTimer() {
  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("time").innerText = timeLeft;

    if (timeLeft <= 0) {
      gameOver(false);
    }
  }, 1000);
}

// Start game
startGame();