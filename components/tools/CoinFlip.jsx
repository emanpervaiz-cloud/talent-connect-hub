import React, { useState } from 'react';

const CoinFlip = () => {
  const [result, setResult] = useState(null);
  const [isFlipping, setIsFlipping] = useState(false);
  const [history, setHistory] = useState([]);

  const flip = () => {
    setIsFlipping(true);
    setTimeout(() => {
      const outcome = Math.random() < 0.5 ? 'heads' : 'tails';
      setResult(outcome);
      setHistory(prev => [outcome, ...prev].slice(0, 10));
      setIsFlipping(false);
    }, 600);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 rounded-xl p-12 flex items-center justify-center">
        <div className={`w-48 h-48 rounded-full flex items-center justify-center text-6xl font-bold transition-all duration-500 ${
          isFlipping ? 'animate-spin' : ''
        } ${
          result === 'heads' ? 'bg-gradient-to-br from-yellow-500 to-amber-600' : 
          result === 'tails' ? 'bg-gradient-to-br from-slate-500 to-slate-600' : 
          'bg-gradient-to-br from-violet-500 to-fuchsia-600'
        }`}>
          {result === 'heads' ? '👑' : result === 'tails' ? '⚡' : '🪙'}
        </div>
      </div>

      <div className="text-center">
        <div className="text-3xl font-bold text-white mb-2">
          {result ? result.toUpperCase() : 'Ready to flip'}
        </div>
      </div>

      <button
        onClick={flip}
        disabled={isFlipping}
        className="w-full px-6 py-4 bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 disabled:opacity-50 rounded-xl font-semibold text-white transition-all"
      >
        {isFlipping ? 'Flipping...' : 'Flip Coin'}
      </button>

      {history.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-slate-400 mb-3">History</h3>
          <div className="flex flex-wrap gap-2">
            {history.map((h, i) => (
              <div
                key={i}
                className={`px-3 py-1 rounded-full text-sm font-medium ${
                  h === 'heads' ? 'bg-yellow-600/20 text-yellow-400' : 'bg-slate-600/20 text-slate-400'
                }`}
              >
                {h}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CoinFlip;