import React from 'react';

const RulePanel = () => {
    return (
        <div className="mt-8 p-6 bg-white/5 backdrop-blur-md rounded-xl border border-white/10 shadow-lg max-w-md w-full text-center">
            <h3 className="text-xl font-bold text-white mb-4 border-b border-white/10 pb-2">
                Game Rules
            </h3>
            <ul className="text-gray-300 text-sm space-y-3 text-left">
                <li className="flex items-center">
                    <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 shadow-[0_0_8px_cyan]"></span>
                    <span>
                        <strong className="text-cyan-300">Divisible by 3:</strong> Decrements the <strong>RIGHT</strong> cell by 1.
                    </span>
                </li>
                <li className="flex items-center">
                    <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 shadow-[0_0_8px_purple]"></span>
                    <span>
                        <strong className="text-purple-300">Divisible by 5:</strong> Increments the <strong>BOTTOM</strong> cell by 2.
                    </span>
                </li>
                <li className="flex items-center">
                    <span className="w-2 h-2 bg-red-400 rounded-full mr-3 shadow-[0_0_8px_red]"></span>
                    <span>
                        <strong className="text-red-300">Value ≥ 15:</strong> Cell becomes <strong>LOCKED</strong>.
                    </span>
                </li>
            </ul>
        </div>
    );
};

export default RulePanel;