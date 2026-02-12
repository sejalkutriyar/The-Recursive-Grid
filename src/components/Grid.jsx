import Cell from './Cell';
import { isLocked } from '../logic/gameLogic';

const Grid = ({ grid, onCellClick }) => {
    return (
        <div
            className="grid grid-cols-3 gap-4 p-4 bg-white/10 rounded-xl backdrop-blur-sm border border-white/20 shadow-2xl"
            style={{
                width: 'fit-content',
                margin: '0 auto',
            }}
        >
            {grid.map((row, rIndex) => (
                row.map((cellValue, cIndex) => (
                    <Cell
                        key={`${rIndex}-${cIndex}`}
                        row={rIndex}
                        col={cIndex}
                        value={cellValue}
                        onClick={onCellClick}
                        locked={isLocked(cellValue)}
                    />
                ))
            ))}
        </div>
    );
};

export default Grid;
