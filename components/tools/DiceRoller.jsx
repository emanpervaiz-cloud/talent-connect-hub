import React, { useState } from 'react';

const DiceRoller = () => {
  const [dice, setDice] = useState([6]);
  const [results, setResults] = useState([]);
  const [isRolling, setIsRolling] = useState(false);

  const roll = () => {
    setIsRolling(true);
    setTimeout(() => {
      const newResults = dice.map(sides => Math.floor(Math.random() * sides) + 1);
      setResults(newResults);
      setIsRolling(false);
    }, 500);
  };

  const addDie = (sides) => {
    setDice([...dice, sides]);
  };

  const removeDie = (index) => {
    setDice(dice.filter((_, i) => i !== index));
    setResults(results.filter((_, i) => i !== index));
  };

  const total = results.reduce((sum, val) => sum + val, 0);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-slate-400 mb-3">Add Dice</h3>
        <div className="flex gap-2 flex-wrap">
          {[4, 6, 8, 10, 12, 20].map(sides => (
            <button
              key={sides}
              onClick={() => addDie(sides)}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
            >
              D{sides}
            </button>
          ))}
        </div>
      </div>

      {dice.length > 0 && (
        <div className="bg-slate-800 rounded-xl p-6">
          <h3 className="text-sm font-semibold text-slate-400 mb-4">Your Dice</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {dice.map((sides, i) => (
              <div key={i} className="relative">
                <div className={`aspect-square rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 flex flex-col items-center justify-center ${isRolling ? 'animate-bounce' : ''}`}>
                  <div className="text-4xl font-bold text-white">
                    {results[i] || '?'}
                  </div>
                  <div className="text-sm text-blue-200 mt-1">D{sides}</div>
                </div>
                <button
                  onClick={() => removeDie(i)}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-red-600 hover:bg-red-700 rounded-full text-white text-xs transition-colors"
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {results.length > 0 && (
        <div className="bg-slate-800 rounded-xl p-4 text-center">
          <div className="text-sm text-slate-400">Total</div>
          <div className="text-4xl font-bold text-violet-400 mt-1">{total}</div>
        </div>
      )}

      <button
        onClick={roll}
        disabled={dice.length === 0 || isRolling}
        className="w-full px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 disabled:opacity-50 rounded-xl font-semibold text-white transition-all"
      >
        {isRolling ? 'Rolling...' : 'Roll Dice'}
      </button>
    </div>
  );
};

export default DiceRoller;