import { useState, useCallback } from 'react';
import Grid from './components/Grid';
import { handleCellClick, createGrid, resetGrid } from './logic/gameLogic';

function App() {
  const [grid, setGrid] = useState(createGrid);

  const onCellClick = useCallback((row, col) => {
    setGrid(currentGrid => {
      const newGrid = handleCellClick(currentGrid, row, col);
      return newGrid;
    });
  }, []);

  const onReset = useCallback(() => {
    setGrid(resetGrid());
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-transparent">
      {/* Animated background layer via fixed position or parent container */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-gray-900 to-black pointer-events-none" />

      <h1 className="text-5xl font-bold mb-8 text-white drop-shadow-lg tracking-tight">
        The <span className="text-cyan-400">Recursive</span> Grid
      </h1>

      <div className="relative">
        <Grid
          grid={grid}
          onCellClick={onCellClick}
        />
      </div>

      <button
        onClick={onReset}
        className="mt-8 px-8 py-3 bg-white text-indigo-900 font-bold rounded-lg border-2 border-indigo-900 shadow-[2px_2px_0px_black] hover:-translate-y-1 hover:shadow-[5px_5px_0px_rgba(0,0,0,1)] hover:bg-indigo-50 active:translate-y-[2px] active:shadow-none transition-all duration-200 text-lg"
      >
        Reset Grid
      </button>

      <footer className="mt-12 text-sm text-gray-400 opacity-60">
        Created by Sejal
      </footer>
    </div>
  );
}

export default App;
