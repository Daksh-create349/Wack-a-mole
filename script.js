let score = 0;
let timeLeft = 30;
let gameInterval;
let timerInterval;

const holes = document.querySelectorAll(".hole");
const scoreDisplay = document.getElementById("score");
const timeDisplay = document.getElementById("time");
const startBtn = document.getElementById("startBtn");

function randomHole() {
    holes.forEach(hole => hole.textContent = "");
    
    const index = Math.floor(Math.random() * holes.length);
    holes[index].textContent = "💀";
}

function startGame() {
    score = 0;
    timeLeft = 30;
    scoreDisplay.textContent = score;
    timeDisplay.textContent = timeLeft;

    gameInterval = setInterval(randomHole, 700);

    timerInterval = setInterval(() => {
        timeLeft--;
        timeDisplay.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(gameInterval);
            clearInterval(timerInterval);
            holes.forEach(hole => hole.textContent = "");
            alert("Game Over! Your score: " + score);
        }
    }, 1000);
}

holes.forEach(hole => {
    hole.addEventListener("click", () => {
        if (hole.textContent === "💀") {
            score++;
            scoreDisplay.textContent = score;
            hole.textContent = "";
        }
    });
});

startBtn.addEventListener("click", startGame);