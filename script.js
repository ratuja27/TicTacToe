// Get all necessary DOM elements
const cells = document.querySelectorAll('.cell');
const gameBoard = document.getElementById('gameBoard');
const messageDisplay = document.getElementById('message');
const turnInfoDisplay = document.getElementById('turn-info');
const resetBtn = document.getElementById('resetBtn');
const player1ScoreSpan = document.getElementById('player1Score');
const player2ScoreSpan = document.getElementById('player2Score');

// Game state variables
let currentPlayer = 'X';
let gameState = ['', '', '', '', '', '', '', '', ''];
let gameActive = true;
let player1Score = 0;
let player2Score = 0;

// Winning combinations
const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Function to handle a cell click
const handleCellClick = (event) => {
    const clickedCell = event.target;
    const clickedCellIndex = parseInt(clickedCell.getAttribute('data-index'));

    // Check if the cell is already filled or if the game is not active
    if (gameState[clickedCellIndex] !== '' || !gameActive) {
        return;
    }

    // Update the game state and UI
    gameState[clickedCellIndex] = currentPlayer;
    clickedCell.innerHTML = currentPlayer;
    clickedCell.classList.add(currentPlayer.toLowerCase());

    // Check for a winner or a draw
    handleResultValidation();
};

// Function to check for a winner or a draw
const handleResultValidation = () => {
    let roundWon = false;
    for (let i = 0; i < winningConditions.length; i++) {
        const winCondition = winningConditions[i];
        const a = gameState[winCondition[0]];
        const b = gameState[winCondition[1]];
        const c = gameState[winCondition[2]];

        if (a === '' || b === '' || c === '') {
            continue;
        }
        if (a === b && b === c) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        messageDisplay.innerHTML = `Player ${currentPlayer === 'X' ? '1' : '2'} Wins!`;
        gameActive = false;
        if (currentPlayer === 'X') {
            player1Score++;
            player1ScoreSpan.innerHTML = player1Score;
        } else {
            player2Score++;
            player2ScoreSpan.innerHTML = player2Score;
        }
        turnInfoDisplay.style.visibility = 'hidden';
        return;
    }

    // Check for a draw
    const roundDraw = !gameState.includes('');
    if (roundDraw) {
        messageDisplay.innerHTML = 'Game Draw!';
        gameActive = false;
        turnInfoDisplay.style.visibility = 'hidden';
        return;
    }

    // Switch to the next player
    changePlayer();
};

// Function to change the current player
const changePlayer = () => {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    turnInfoDisplay.innerHTML = `Player ${currentPlayer === 'X' ? '1' : '2'}`;
};

// Function to reset the game
const resetGame = () => {
    gameActive = true;
    currentPlayer = 'X';
    gameState = ['', '', '', '', '', '', '', '', ''];
    messageDisplay.innerHTML = "Who's Turn";
    turnInfoDisplay.innerHTML = "Player 1";
    turnInfoDisplay.style.visibility = 'visible';

    cells.forEach(cell => {
        cell.innerHTML = '';
        cell.classList.remove('x', 'o');
    });
};

// Add event listeners
cells.forEach(cell => cell.addEventListener('click', handleCellClick));
resetBtn.addEventListener('click', resetGame);

// Initial setup on page load
window.onload = () => {
    messageDisplay.innerHTML = "Who's Turn";
    turnInfoDisplay.innerHTML = "Player 1";
};