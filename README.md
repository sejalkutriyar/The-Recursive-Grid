# The Recursive Grid

The Recursive Grid is an interactive 3x3 logic puzzle game built with React. The objective is to manipulate grid values through strategic clicks, triggering ripple effects based on specific divisibility rules. Clicks increment a cell's value, which may propagate changes to adjacent cells. If a value is divisible by 3, its right neighbor decrements. If divisible by 5, its bottom neighbor increments. The game challenges users to manage these cascading effects while tracking moves and avoiding locked states. The interface features a specialized Move Counter, Locked Cell tracker, and a history-based Undo system, all styled with a modern, glassmorphism-inspired UI using Tailwind CSS.

## Features

- Interactive 3x3 grid with dynamic state updates.
- Recursive ripple logic based on mathematical rules.
- Real-time Move Counter and Locked Cells tracker.
- Undo functionality with state history stack.
- Game Over detection when all cells are stabilized.
- Responsive and modern UI design.

## Edge Case Handling

- **Negative Value Prevention**: Logic strictly clamps decreasing values to a minimum of 0 to prevent invalid states.
- **Boundary Checks**: Ripple effects respect grid boundaries (e.g., last column does not trigger right-side effects).
- **Locked Guard**: Cells with values ≥ 15 become locked and cannot be clicked directly, though they can be modified by neighbor ripples.

## Tech Stack

- React (JavaScript)
- Vite
- Tailwind CSS

## How to Run Locally

1.  Clone the repository and navigate to the project directory:
    ```bash
    git clone <my repo url>
    cd "The Recursive Grid"
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Start the development server:
    ```bash
    npm run dev
    ```

## Deployment

This project is optimized for deployment on Vercel. Connect your repository to Vercel and it will automatically detect the Vite configuration for a seamless build process.
