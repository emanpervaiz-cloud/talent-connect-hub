import React, { useState } from 'react';

const CreditCardCalc = () => {
  const [balance, setBalance] = useState('');
  const [apr, setApr] = useState('');
  const [payment, setPayment] = useState('');
  const [result, setResult] = useState(null);

  const calculate = () => {
    const b = parseFloat(balance);
    const r = parseFloat(apr) / 100 / 12;
    const p = parseFloat(payment);

    if (p <= b * r) {
      setResult({ error: 'Payment must be greater than monthly interest!' });
      return;
    }

    let months = 0;
    let currentBalance = b;
    let totalPaid = 0;

    while (currentBalance > 0 && months < 600) {
      const interest = currentBalance * r;
      currentBalance = currentBalance + interest - p;
      totalPaid += p;
      months++;
    }

    const totalInterest = totalPaid - b;

    setResult({ months, totalPaid, totalInterest });
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">Credit Card Balance ($)</label>
          <input
            type="number"
            value={balance}
            onChange={(e) => setBalance(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">APR (%)</label>
          <input
            type="number"
            value={apr}
            onChange={(e) => setApr(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Monthly Payment ($)</label>
          <input
            type="number"
            value={payment}
            onChange={(e) => setPayment(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {result && (
        result.error ? (
          <div className="bg-red-600/20 border border-red-600/50 rounded-xl p-4 text-red-400">
            {result.error}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-slate-800 rounded-xl p-4 text-center">
              <div className="text-sm text-slate-400 mb-1">Months to Pay Off</div>
              <div className="text-3xl font-bold text-yellow-400">{result.months}</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-4 text-center">
              <div className="text-sm text-slate-400 mb-1">Total Paid</div>
              <div className="text-3xl font-bold text-green-400">${result.totalPaid.toFixed(2)}</div>
            </div>
            <div className="bg-slate-800 rounded-xl p-4 text-center">
              <div className="text-sm text-slate-400 mb-1">Total Interest</div>
              <div className="text-3xl font-bold text-red-400">${result.totalInterest.toFixed(2)}</div>
            </div>
          </div>
        )
      )}

      <button
        onClick={calculate}
        className="w-full px-6 py-4 bg-gradient-to-r from-yellow-600 to-amber-600 hover:from-yellow-700 hover:to-amber-700 rounded-xl font-semibold text-white transition-all"
      >
        Calculate
      </button>
    </div>
  );
};

export default CreditCardCalc;