import React, { useState } from 'react';

const CompoundInterest = () => {
  const [principal, setPrincipal] = useState('10000');
  const [rate, setRate] = useState('5');
  const [time, setTime] = useState('10');
  const [compound, setCompound] = useState('12');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const p = parseFloat(principal);
    const r = parseFloat(rate) / 100;
    const t = parseFloat(time);
    const n = parseFloat(compound);

    const amount = p * Math.pow((1 + r/n), n * t);
    const interest = amount - p;

    setResult({ amount, interest });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">Principal Amount ($)</label>
          <input
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Annual Interest Rate (%)</label>
          <input
            type="number"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Time (years)</label>
          <input
            type="number"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Compound Frequency (per year)</label>
          <select
            value={compound}
            onChange={(e) => setCompound(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          >
            <option value="1">Annually</option>
            <option value="2">Semi-annually</option>
            <option value="4">Quarterly</option>
            <option value="12">Monthly</option>
            <option value="365">Daily</option>
          </select>
        </div>
      </div>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-slate-800 rounded-xl p-6">
            <div className="text-sm text-slate-400 mb-1">Total Amount</div>
            <div className="text-3xl font-bold text-green-400">
              ${result.amount.toFixed(2)}
            </div>
          </div>
          <div className="bg-slate-800 rounded-xl p-6">
            <div className="text-sm text-slate-400 mb-1">Interest Earned</div>
            <div className="text-3xl font-bold text-cyan-400">
              ${result.interest.toFixed(2)}
            </div>
          </div>
        </div>
      )}

      <button
        onClick={calculate}
        className="w-full px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 rounded-xl font-semibold text-white transition-all"
      >
        Calculate
      </button>
    </div>
  );
};

export default CompoundInterest;