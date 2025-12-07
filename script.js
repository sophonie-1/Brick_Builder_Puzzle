// Game Configuration
const GRID_SIZE = 10;
const BRICK_COLORS = [
    '#FF6B6B', '#4ECDC4', '#45B7D1', '#FFA07A', 
    '#98D8C8', '#F7DC6F', '#BB8FCE', '#85C1E2'
];

// Brick Shapes Definition
const BRICK_SHAPES = [
    {
        name: 'Single',
        shape: [[1]],
        color: BRICK_COLORS[0]
    },
    {
        name: 'Line 2',
        shape: [[1, 1]],
        color: BRICK_COLORS[1]
    },
    {
        name: 'Line 3',
        shape: [[1, 1, 1]],
        color: BRICK_COLORS[2]
    },
    {
        name: 'Square',
        shape: [[1, 1], [1, 1]],
        color: BRICK_COLORS[3]
    },
    {
        name: 'L-Shape',
        shape: [[1, 0], [1, 1]],
        color: BRICK_COLORS[4]
    },
    {
        name: 'T-Shape',
        shape: [[1, 1, 1], [0, 1, 0]],
        color: BRICK_COLORS[5]
    },
    {
        name: 'Z-Shape',
        shape: [[1, 1, 0], [0, 1, 1]],
        color: BRICK_COLORS[6]
    },
    {
        name: 'Corner',
        shape: [[1, 1], [1, 0]],
        color: BRICK_COLORS[7]
    }
];

// Level Definitions
const LEVELS = [
    {
        target: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 1, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 1, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        availableBricks: [0, 1, 2, 3]
    },
    {
        target: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
            [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
            [0, 0, 1, 1, 1, 1, 1, 1, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        availableBricks: [0, 1, 2, 3, 4]
    },
    {
        target: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
            [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
            [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
            [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
            [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
            [0, 0, 0, 1, 1, 1, 1, 0, 0, 0],
            [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
            [0, 1, 1, 0, 0, 0, 0, 1, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        availableBricks: [0, 1, 2, 3, 4, 5, 6]
    },
    {
        target: [
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
            [0, 1, 0, 1, 1, 1, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 0, 0, 1, 0, 1, 0],
            [0, 1, 0, 1, 1, 1, 1, 0, 1, 0],
            [0, 1, 0, 0, 0, 0, 0, 0, 1, 0],
            [0, 1, 1, 1, 1, 1, 1, 1, 1, 0],
            [0, 0, 0, 0, 0, 0, 0, 0, 0, 0]
        ],
        availableBricks: [0, 1, 2, 3, 4, 5, 6, 7]
    }
];

// Game State
let gameState = {
    grid: [],
    target: [],
    currentLevel: 0,
    score: 0,
    moves: 0,
    selectedBrick: null,
    previewCells: []
};

// Initialize Game
function initGame() {
    gameState.currentLevel = 0;
    gameState.score = 0;
    loadLevel(0);
    setupEventListeners();
}

// Load Level
function loadLevel(levelIndex) {
    if (levelIndex >= LEVELS.length) {
        alert('Congratulations! You completed all levels!');
        return;
    }

    const level = LEVELS[levelIndex];
    gameState.currentLevel = levelIndex;
    gameState.moves = 0;
    gameState.selectedBrick = null;
    gameState.previewCells = [];
    
    // Initialize grid
    gameState.grid = Array(GRID_SIZE).fill(null).map(() => Array(GRID_SIZE).fill(0));
    gameState.target = level.target.map(row => [...row]);
    
    updateDisplay();
    renderGameBoard();
    renderBrickPalette(level.availableBricks);
    updateUI();
}

// Render Game Board
function renderGameBoard() {
    const board = document.getElementById('game-board');
    board.innerHTML = '';
    board.style.gridTemplateColumns = `repeat(${GRID_SIZE}, 1fr)`;
    
    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            const cell = document.createElement('div');
            cell.className = 'cell';
            cell.dataset.row = row;
            cell.dataset.col = col;
            
            if (gameState.target[row][col] === 1) {
                cell.classList.add('target');
            }
            
            if (gameState.grid[row][col] !== 0) {
                cell.classList.add('filled');
                cell.style.backgroundColor = gameState.grid[row][col];
            }
            
            cell.addEventListener('click', () => handleCellClick(row, col));
            cell.addEventListener('mouseenter', () => handleCellHover(row, col));
            cell.addEventListener('mouseleave', () => clearPreview());
            
            board.appendChild(cell);
        }
    }
}

// Render Brick Palette
function renderBrickPalette(availableBrickIndices) {
    const container = document.getElementById('brick-palette-container');
    container.innerHTML = '';
    
    availableBrickIndices.forEach(brickIndex => {
        const brick = BRICK_SHAPES[brickIndex];
        const brickItem = document.createElement('div');
        brickItem.className = 'brick-item';
        brickItem.dataset.brickIndex = brickIndex;
        
        const preview = document.createElement('div');
        preview.className = 'brick-preview';
        preview.style.gridTemplateColumns = `repeat(${brick.shape[0].length}, 1fr)`;
        
        brick.shape.forEach(row => {
            row.forEach(cell => {
                if (cell === 1) {
                    const brickCell = document.createElement('div');
                    brickCell.className = 'brick-cell';
                    brickCell.style.backgroundColor = brick.color;
                    preview.appendChild(brickCell);
                } else {
                    const emptyCell = document.createElement('div');
                    emptyCell.className = 'brick-cell';
                    emptyCell.style.backgroundColor = 'transparent';
                    preview.appendChild(emptyCell);
                }
            });
        });
        
        const name = document.createElement('div');
        name.className = 'brick-name';
        name.textContent = brick.name;
        
        brickItem.appendChild(preview);
        brickItem.appendChild(name);
        brickItem.addEventListener('click', () => selectBrick(brickIndex));
        
        container.appendChild(brickItem);
    });
}

// Select Brick
function selectBrick(brickIndex) {
    // Remove previous selection
    document.querySelectorAll('.brick-item').forEach(item => {
        item.classList.remove('selected');
    });
    
    // Select new brick
    const brickItem = document.querySelector(`[data-brick-index="${brickIndex}"]`);
    if (brickItem) {
        brickItem.classList.add('selected');
        gameState.selectedBrick = brickIndex;
    }
}

// Handle Cell Click
function handleCellClick(row, col) {
    if (gameState.selectedBrick === null) return;
    
    const brick = BRICK_SHAPES[gameState.selectedBrick];
    if (canPlaceBrick(brick, row, col)) {
        placeBrick(brick, row, col);
        gameState.moves++;
        updateUI();
        clearPreview();
        
        if (checkWin()) {
            showWinModal();
        }
    }
}

// Handle Cell Hover
function handleCellHover(row, col) {
    if (gameState.selectedBrick === null) return;
    
    const brick = BRICK_SHAPES[gameState.selectedBrick];
    showPreview(brick, row, col);
}

// Show Preview
function showPreview(brick, startRow, startCol) {
    clearPreview();
    
    const cells = [];
    brick.shape.forEach((row, r) => {
        row.forEach((cell, c) => {
            if (cell === 1) {
                const gridRow = startRow + r;
                const gridCol = startCol + c;
                
                if (gridRow >= 0 && gridRow < GRID_SIZE && 
                    gridCol >= 0 && gridCol < GRID_SIZE) {
                    const cellElement = document.querySelector(
                        `[data-row="${gridRow}"][data-col="${gridCol}"]`
                    );
                    if (cellElement) {
                        const isValid = canPlaceBrick(brick, startRow, startCol);
                        cellElement.classList.add('preview');
                        if (!isValid) {
                            cellElement.classList.add('invalid');
                        }
                        cells.push(cellElement);
                    }
                }
            }
        });
    });
    
    gameState.previewCells = cells;
}

// Clear Preview
function clearPreview() {
    gameState.previewCells.forEach(cell => {
        cell.classList.remove('preview', 'invalid');
    });
    gameState.previewCells = [];
}

// Check if Brick Can Be Placed
function canPlaceBrick(brick, startRow, startCol) {
    const shape = brick.shape;
    
    for (let r = 0; r < shape.length; r++) {
        for (let c = 0; c < shape[r].length; c++) {
            if (shape[r][c] === 1) {
                const gridRow = startRow + r;
                const gridCol = startCol + c;
                
                // Check bounds
                if (gridRow < 0 || gridRow >= GRID_SIZE || 
                    gridCol < 0 || gridCol >= GRID_SIZE) {
                    return false;
                }
                
                // Check if cell is already filled
                if (gameState.grid[gridRow][gridCol] !== 0) {
                    return false;
                }
                
                // Check if cell is a target cell
                if (gameState.target[gridRow][gridCol] !== 1) {
                    return false;
                }
            }
        }
    }
    
    return true;
}

// Place Brick
function placeBrick(brick, startRow, startCol) {
    const shape = brick.shape;
    
    shape.forEach((row, r) => {
        row.forEach((cell, c) => {
            if (cell === 1) {
                const gridRow = startRow + r;
                const gridCol = startCol + c;
                gameState.grid[gridRow][gridCol] = brick.color;
            }
        });
    });
    
    renderGameBoard();
}

// Check Win Condition
function checkWin() {
    // Check if all target cells are filled
    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            if (gameState.target[row][col] === 1) {
                if (gameState.grid[row][col] === 0) {
                    return false;
                }
            }
        }
    }
    
    // Check if no non-target cells are filled
    for (let row = 0; row < GRID_SIZE; row++) {
        for (let col = 0; col < GRID_SIZE; col++) {
            if (gameState.target[row][col] === 0) {
                if (gameState.grid[row][col] !== 0) {
                    return false;
                }
            }
        }
    }
    
    return true;
}

// Calculate Score
function calculateScore() {
    const baseScore = 1000;
    const movePenalty = gameState.moves * 10;
    const levelBonus = (gameState.currentLevel + 1) * 100;
    return Math.max(0, baseScore - movePenalty + levelBonus);
}

// Show Win Modal
function showWinModal() {
    const score = calculateScore();
    gameState.score += score;
    
    document.getElementById('win-moves').textContent = gameState.moves;
    document.getElementById('win-score').textContent = score;
    document.getElementById('win-modal').classList.add('show');
}

// Update UI
function updateUI() {
    document.getElementById('level-display').textContent = gameState.currentLevel + 1;
    document.getElementById('score-display').textContent = gameState.score;
    document.getElementById('moves-display').textContent = gameState.moves;
}

// Update Display
function updateDisplay() {
    updateUI();
}

// Setup Event Listeners
function setupEventListeners() {
    // Reset button
    document.getElementById('reset-btn').addEventListener('click', () => {
        loadLevel(gameState.currentLevel);
    });
    
    // Next level button
    document.getElementById('next-level-btn').addEventListener('click', () => {
        document.getElementById('win-modal').classList.remove('show');
        loadLevel(gameState.currentLevel + 1);
    });
    
    // Replay button
    document.getElementById('replay-btn').addEventListener('click', () => {
        document.getElementById('win-modal').classList.remove('show');
        loadLevel(gameState.currentLevel);
    });
    
    // Instructions button
    document.getElementById('instructions-btn').addEventListener('click', () => {
        document.getElementById('instructions-modal').classList.add('show');
    });
    
    // Close instructions
    document.getElementById('close-instructions-btn').addEventListener('click', () => {
        document.getElementById('instructions-modal').classList.remove('show');
    });
    
    // Close modal on background click
    document.getElementById('win-modal').addEventListener('click', (e) => {
        if (e.target.id === 'win-modal') {
            document.getElementById('win-modal').classList.remove('show');
        }
    });
    
    document.getElementById('instructions-modal').addEventListener('click', (e) => {
        if (e.target.id === 'instructions-modal') {
            document.getElementById('instructions-modal').classList.remove('show');
        }
    });
    
    // Hint button (simple implementation)
    document.getElementById('hint-btn').addEventListener('click', () => {
        alert('Hint: Try to place larger bricks first, then fill in the gaps with smaller ones!');
    });
}

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', initGame);

