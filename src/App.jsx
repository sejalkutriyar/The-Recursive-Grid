import { useState, useCallback } from 'react';
import Grid from './components/Grid';
import { handleCellClick, createGrid, resetGrid, isLocked } from './logic/gameLogic';
import RulePanel from './components/RulePanel';

function App() {
  const [grid, setGrid] = useState(createGrid);
  const [moves, setMoves] = useState(0);
  const [history, setHistory] = useState([]);

  const lockedCount = grid.flat().filter(isLocked).length;
  const isGameOver = lockedCount === 9;

  const onCellClick = useCallback((row, col) => {
    if (isGameOver || isLocked(grid[row][col])) return;

    const newGrid = handleCellClick(grid, row, col);
    if (newGrid === grid) return;

    setHistory(prev => [...prev, { grid, moves }]);
    setGrid(newGrid);
    setMoves(prev => prev + 1);
  }, [grid, isGameOver, moves]);

  const onUndo = useCallback(() => {
    if (history.length === 0) return;
    const previousState = history[history.length - 1];
    setGrid(previousState.grid);
    setMoves(previousState.moves);
    setHistory(prev => prev.slice(0, -1));
  }, [history]);

  const onReset = useCallback(() => {
    setGrid(resetGrid());
    setMoves(0);
    setHistory([]);
  }, []);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-transparent">
      {/* Animated background layer via fixed position or parent container */}
      <div className="fixed inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900 via-gray-900 to-black pointer-events-none" />

      <h1 className="text-5xl font-bold mb-8 text-white drop-shadow-lg tracking-tight">
        The <span className="text-cyan-400">Recursive</span> Grid
      </h1>

      <div className="flex justify-between w-full max-w-[320px] mb-6 text-white text-lg font-bold tracking-wide">
        <div className="bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/20 shadow-md">
          Moves: <span className="text-cyan-400">{moves}</span>
        </div>
        <div className="bg-white/10 px-4 py-2 rounded-lg backdrop-blur-sm border border-white/20 shadow-md">
          Locked: <span className={lockedCount === 9 ? "text-green-400" : "text-yellow-400"}>{lockedCount}</span> / 9
        </div>
      </div>

      {isGameOver && (
        <div className="mb-6 px-6 py-3 bg-green-500/20 text-green-200 border border-green-500/50 rounded-lg shadow-[0_0_15px_rgba(34,197,94,0.3)] animate-bounce font-bold tracking-wider">
          Grid Stabilized — All Cells Locked
        </div>
      )}

      <div className="relative">
        <Grid
          grid={grid}
          onCellClick={onCellClick}
        />
      </div>

      <div className="flex gap-4 mt-8">
        <button
          onClick={onUndo}
          disabled={history.length === 0 || isGameOver}
          className={`px-6 py-3 font-bold rounded-lg border-2 shadow-[2px_2px_0px_black] text-lg transition-all duration-200
            ${history.length === 0 || isGameOver
              ? 'bg-gray-600 text-gray-400 border-gray-600 cursor-not-allowed shadow-none'
              : 'bg-yellow-100 text-yellow-900 border-yellow-900 hover:-translate-y-1 hover:shadow-[5px_5px_0px_rgba(0,0,0,1)] hover:bg-yellow-200 active:translate-y-[2px] active:shadow-none'}`}
        >
          Undo
        </button>

        <button
          onClick={onReset}
          className="px-6 py-3 bg-white text-indigo-900 font-bold rounded-lg border-2 border-indigo-900 shadow-[2px_2px_0px_black] hover:-translate-y-1 hover:shadow-[5px_5px_0px_rgba(0,0,0,1)] hover:bg-indigo-50 active:translate-y-[2px] active:shadow-none transition-all duration-200 text-lg"
        >
          Reset Grid
        </button>
      </div>

      <RulePanel />

      <footer className="mt-12 text-sm text-gray-400 opacity-60">
        Created by Sejal
      </footer>
    </div>
  );
}

export default App;
