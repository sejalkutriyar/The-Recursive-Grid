import React from 'react';

const Cell = React.memo(({ value, row, col, onClick, locked }) => {
    // Base classes
    let classes = "w-24 h-24 rounded flex items-center justify-center text-3xl font-bold cursor-pointer transition-all duration-200 select-none shadow-[2px_2px_0px_black] border border-black group";

    if (locked) {
        classes += " bg-red-600 text-white cursor-not-allowed";
    } else if (value % 2 === 0) {
        // EVEN
        classes += " bg-[#e0e0e0] text-black";
    } else {
        // ODD
        classes += " bg-[#1a237e] text-white";
    }

    return (
        <div
            onClick={() => !locked && onClick(row, col)}
            className={`${classes} relative active:translate-x-[2px] active:translate-y-[2px] active:shadow-none hover:-translate-y-1 hover:shadow-[4px_4px_0px_black]`}
            role="button"
            aria-label={`Cell at row ${row}, col ${col}, value ${value}`}
        >
            {locked && <span className="absolute top-1 right-1 text-xs">🔒</span>}
            <span className="text-4xl">{value}</span>

        </div>
    );
});

export default Cell;
