import React, { useState } from 'react';

const RandomNumber = () => {
  const [min, setMin] = useState('1');
  const [max, setMax] = useState('100');
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);

  const generate = () => {
    const minNum = parseInt(min);
    const maxNum = parseInt(max);
    const random = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
    setResult(random);
    setHistory(prev => [random, ...prev].slice(0, 10));
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">Minimum</label>
          <input
            type="number"
            value={min}
            onChange={(e) => setMin(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Maximum</label>
          <input
            type="number"
            value={max}
            onChange={(e) => setMax(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {result !== null && (
        <div className="bg-gradient-to-br from-teal-600 to-green-600 rounded-xl p-12 text-center">
          <div className="text-sm text-teal-100 mb-2">Random Number</div>
          <div className="text-7xl font-bold text-white">{result}</div>
        </div>
      )}

      <button
        onClick={generate}
        className="w-full px-6 py-4 bg-gradient-to-r from-teal-600 to-green-600 hover:from-teal-700 hover:to-green-700 rounded-xl font-semibold text-white transition-all"
      >
        Generate Number
      </button>

      {history.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-slate-400 mb-3">History</h3>
          <div className="flex flex-wrap gap-2">
            {history.map((num, i) => (
              <div key={i} className="px-4 py-2 bg-slate-800 rounded-lg text-slate-300 font-mono">
                {num}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RandomNumber;