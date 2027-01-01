const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

const GRID_WIDTH = 40;
const GRID_HEIGHT = 25;
const CELL_SIZE = 18;

canvas.width = GRID_WIDTH * CELL_SIZE;
canvas.height = GRID_HEIGHT * CELL_SIZE;

let ball = {
    x: Math.floor(GRID_WIDTH / 2),
    y: Math.floor(GRID_HEIGHT / 2),
    dx: 0,
    dy: 0
};

let blocks = [];
let xPos = {
    x: Math.floor(Math.random() * (GRID_WIDTH - 2)) + 1,
    y: Math.floor(Math.random() * (GRID_HEIGHT - 2)) + 1
};

function ensureXNotOnBall() {
    while (xPos.x === ball.x && xPos.y === ball.y) {
        xPos.x = Math.floor(Math.random() * (GRID_WIDTH - 2)) + 1;
        xPos.y = Math.floor(Math.random() * (GRID_HEIGHT - 2)) + 1;
    }
}

function ensureXNotOnBlocks() {
    while (blocks.some(b => b.x === xPos.x && b.y === xPos.y)) {
        xPos.x = Math.floor(Math.random() * (GRID_WIDTH - 2)) + 1;
        xPos.y = Math.floor(Math.random() * (GRID_HEIGHT - 2)) + 1;
    }
}

ensureXNotOnBall();
ensureXNotOnBlocks();

window.addEventListener('keydown', (e) => {
    if (e.code === 'ArrowUp') {
        e.preventDefault();
        ball.dx = 0;
        ball.dy = -1;
    } else if (e.code === 'ArrowDown') {
        e.preventDefault();
        ball.dx = 0;
        ball.dy = 1;
    } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        ball.dx = -1;
        ball.dy = 0;
    } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        ball.dx = 1;
        ball.dy = 0;
    }
});

function drawText(text, x, y) {
    ctx.font = `${CELL_SIZE}px monospace`;
    ctx.fillText(text, x, y);
}

function update() {
    if (ball.dx !== 0 || ball.dy !== 0) {
        let nextX = ball.x + ball.dx;
        let nextY = ball.y + ball.dy;

        // Border Collision
        if (nextX < 0 || nextX >= GRID_WIDTH || nextY < 0 || nextY >= GRID_HEIGHT) {
            if (nextX < 0) ball.dx *= -1;
            if (nextX >= GRID_WIDTH) ball.dx *= -1;
            if (nextY < 0) ball.dy *= -1;
            if (nextY >= GRID_HEIGHT) ball.dy *= -1;
            
            if (nextX < 0) ball.x = 0;
            if (nextX >= GRID_WIDTH) ball.x = GRID_WIDTH - 1;
            if (nextY < 0) ball.y = 0;
            if (nextY >= GRID_HEIGHT) ball.y = GRID_HEIGHT - 1;
        } 
        else {
            // Block Collision
            const block = blocks.find(b => b.x === nextX && b.y === nextY);
            if (block) {
                ball.dx *= -1;
                ball.dy *= -1;
            } 
            // X Collision
            else if (nextX === xPos.x && nextY === xPos.y) {
                blocks.push({x: xPos.x, y: xPos.y});
                do {
                    xPos.x = Math.floor(Math.random() * (GRID_WIDTH - 2)) + 1;
                    xPos.y = Math.floor(Math.random() * (GRID_HEIGHT - 2)) + 1;
                } while (
                    (xPos.x === ball.x && xPos.y === ball.y) ||
                    blocks.some(b => b.x === xPos.x && b.y === xPos.y)
                );
                ball.dx *= -1;
                ball.dy *= -1;
                
                // Speed up
                currentFPS = Math.min(100, currentFPS + 2);
            } 
            else {
                ball.x = nextX;
                ball.y = nextY;
            }
        }
    }
}

function draw() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#fff';
    blocks.forEach(b => {
        drawText('█', b.x * CELL_SIZE, b.y * CELL_SIZE + CELL_SIZE);
    });

    drawText('X', xPos.x * CELL_SIZE, xPos.y * CELL_SIZE + CELL_SIZE);
    drawText('O', ball.x * CELL_SIZE, ball.y * CELL_SIZE + CELL_SIZE);
}

let currentFPS = 15;
let lastTime = 0;

function gameLoop(timestamp) {
    const elapsed = timestamp - lastTime;
    if (elapsed > 1000 / currentFPS) {
        update();
        draw();
        lastTime = timestamp - (elapsed % (1000 / currentFPS));
    }
    requestAnimationFrame(gameLoop);
}

requestAnimationFrame(gameLoop);
