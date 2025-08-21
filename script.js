const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const box = 20;
const canvasSize = 400;
let snake, direction, food, score, gameLoop, isGameOver;
const scoreDiv = document.getElementById('score');
const gameOverDiv = document.getElementById('gameOver');
const restartBtn = document.getElementById('restartBtn');

function resetGame() {
    snake = [
        {x: 9*box, y: 10*box},
        {x: 8*box, y: 10*box},
    ];
    direction = 'RIGHT';
    generateFood();
    score = 0;
    isGameOver = false;
    scoreDiv.textContent = "Skor: 0";
    gameOverDiv.style.display = "none";
    restartBtn.style.display = "none";
    clearInterval(gameLoop);
    gameLoop = setInterval(draw, 100);
}

function generateFood() {
    food = {
        x: Math.floor(Math.random() * (canvasSize/box)) * box,
        y: Math.floor(Math.random() * (canvasSize/box)) * box
    };
    if (snake.some(part => part.x === food.x && part.y === food.y)) {
        generateFood();
    }
}

document.addEventListener('keydown', function(e) {
    if(isGameOver) return;
    if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    else if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    else if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    else if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
});

restartBtn.addEventListener('click', resetGame);

function draw() {
    ctx.clearRect(0, 0, canvasSize, canvasSize);

    // Draw snake
    for(let i=0; i<snake.length; i++) {
        ctx.fillStyle = (i === 0) ? "#76ff03" : "#8bc34a";
        ctx.fillRect(snake[i].x, snake[i].y, box, box);
        ctx.strokeStyle = "#222";
        ctx.strokeRect(snake[i].x, snake[i].y, box, box);
    }

    // Draw food
    ctx.fillStyle = "#ff5252";
    ctx.fillRect(food.x, food.y, box, box);

    // Snake head position
    let headX = snake[0].x;
    let headY = snake[0].y;

    // Direction
    if(direction === "LEFT") headX -= box;
    if(direction === "UP") headY -= box;
    if(direction === "RIGHT") headX += box;
    if(direction === "DOWN") headY += box;

    // Game over jika menabrak tembok
    if(headX < 0 || headX >= canvasSize || headY < 0 || headY >= canvasSize) {
        clearInterval(gameLoop);
        isGameOver = true;
        gameOverDiv.textContent = "Game Over! Menabrak Tembok!";
        gameOverDiv.style.display = "block";
        restartBtn.style.display = "block";
        return;
    }

    // Game over jika menabrak tubuh sendiri
    for(let i=0; i<snake.length; i++) {
        if(headX === snake[i].x && headY === snake[i].y) {
            clearInterval(gameLoop);
            isGameOver = true;
            gameOverDiv.textContent = "Game Over! Menabrak Tubuh Sendiri!";
            gameOverDiv.style.display = "block";
            restartBtn.style.display = "block";
            return;
        }
    }

    // Jika makan
    if(headX === food.x && headY === food.y) {
        score++;
        scoreDiv.textContent = "Skor: " + score;
        generateFood();
    } else {
        snake.pop();
    }

    // Tambah kepala baru
    const newHead = {x: headX, y: headY};
    snake.unshift(newHead);
}

resetGame();