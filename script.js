let currentPlayer = 1;
let boardState = []; // 2D array to store board state
let gameStarted = false;
let playerCount = 4; // Default to 4 players
const board = document.getElementById('board');
const winnerPopup = document.getElementById('winner-popup');
const winnerText = document.getElementById('winner-text');
const playerColors = {};
const playerNames = {};

function selectPlayerMode(count) {
    playerCount = count;
    document.getElementById('player-mode-selection').style.display = 'none';
    document.getElementById('color-selection').style.display = 'block';

    if (playerCount === 2) {
        document.getElementById('player3-container').style.display = 'none';
        document.getElementById('player4-container').style.display = 'none';
    } else {
        document.getElementById('player3-container').style.display = 'block';
        document.getElementById('player4-container').style.display = 'block';
    }
}

function backToPlayerMode() {
    document.getElementById('color-selection').style.display = 'none';
    document.getElementById('player-mode-selection').style.display = 'block';
}

function selectColors() {
    playerColors[1] = document.getElementById('player1-color').value;
    playerColors[2] = document.getElementById('player2-color').value;
    playerNames[1] = document.getElementById('player1-name').value;
    playerNames[2] = document.getElementById('player2-name').value;
    if (playerCount === 4) {
        playerColors[3] = document.getElementById('player3-color').value;
        playerColors[4] = document.getElementById('player4-color').value;
        playerNames[3] = document.getElementById('player3-name').value;
        playerNames[4] = document.getElementById('player4-name').value;
    }
    document.getElementById('color-selection').style.display = 'none';
    document.getElementById('rules').style.display = 'block';
    document.getElementById('start-button').style.display = 'inline-block';
}

// Create the game board
function createBoard() {
    for (let row = 0; row < 10; row++) {
        boardState[row] = [];
        for (let col = 0; col < 10; col++) {
            const cell = document.createElement('div');
            cell.classList.add('cell');
            cell.dataset.row = row;
            cell.dataset.col = col;
            cell.addEventListener('click', () => dropColor(row, col));
            board.appendChild(cell);
            boardState[row][col] = 0; // Initialize each cell with 0
        }
    }
}

function startGame() {
    if (!gameStarted) {
        gameStarted = true;
        document.getElementById('start-button').disabled = true;
        createBoard();
    }
}

function dropColor(row, col) {
    if (!gameStarted) return;
    
    if (boardState[row][col] === 0) {
        const cell = document.querySelector(`.cell[data-row='${row}'][data-col='${col}']`);
        cell.style.backgroundColor = playerColors[currentPlayer];
        boardState[row][col] = currentPlayer;
        if (checkWin(row, col)) {
            winnerText.textContent = `${playerNames[currentPlayer]} wins!`;
            winnerPopup.style.display = 'block';
            gameStarted = false; // Disable further gameplay
        }
        currentPlayer = currentPlayer === playerCount ? 1 : currentPlayer + 1;
    }
}

function checkWin(row, col) {
    const directions = [[1, 0], [0, 1], [1, 1], [-1, 1], [-1, 0], [0, -1], [-1, -1], [1, -1]];
    for (let [dx, dy] of directions) {
        let count = 1;
        for (let direction of [-1, 1]) {
            let r = row + direction * dx;
            let c = col + direction * dy;
            while (r >= 0 && r < 10 && c >= 0 && c < 10 && boardState[r][c] === currentPlayer) {
                count++;
                r += direction * dx;
                c += direction * dy;
            }
        }
        if (count >= 5) {
            return true;
        }
    }
    return false;
}

function resetGame() {
    currentPlayer = 1;
    gameStarted = false;
    document.getElementById('start-button').disabled = false;
    winnerPopup.style.display = 'none';
    board.innerHTML = '';
    boardState = [];
}
