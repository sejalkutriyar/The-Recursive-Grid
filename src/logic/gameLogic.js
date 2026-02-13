export const ROWS = 3;
export const COLS = 3;
export const LOCKED_THRESHOLD = 15;

/** 
 * Checks if value is strictly locked 
 * @param {number} value
 */
export const isLocked = (value) => {
    return value >= LOCKED_THRESHOLD;
};

const cloneGrid = (grid) => {
    return grid.map(row => [...row]);
};

export const applyRippleEffects = (grid, row, col) => {
    const newGrid = cloneGrid(grid);
    const newValue = newGrid[row][col];

    // Rule A (Divisible by 3) - Decrement RIGHT
    if (newValue > 0 && newValue % 3 === 0) {
        const targetCol = col + 1;
        if (targetCol < COLS) {
            if (!isLocked(newGrid[row][targetCol])) {
                newGrid[row][targetCol] = Math.max(0, newGrid[row][targetCol] - 1);
            }
        }
    }

    // Rule B (Divisible by 5) - Increment BELOW
    if (newValue > 0 && newValue % 5 === 0) {
        const targetRow = row + 1;
        if (targetRow < ROWS) {
            if (!isLocked(newGrid[targetRow][col])) {
                newGrid[targetRow][col] += 2;
            }
        }
    }
    return newGrid;
};

export const handleCellClick = (grid, row, col) => {
    if (isLocked(grid[row][col])) {
        return grid;
    }
    const intermediateGrid = cloneGrid(grid);
    intermediateGrid[row][col] += 1;
    return applyRippleEffects(intermediateGrid, row, col);
};

export const createGrid = () => {
    return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
};

export const resetGrid = createGrid;
