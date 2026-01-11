import React, { useState } from 'react';

const BMICalculator = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [unit, setUnit] = useState('metric');
  const [result, setResult] = useState(null);

  const calculate = () => {
    let h = parseFloat(height);
    let w = parseFloat(weight);

    if (unit === 'imperial') {
      h = h * 2.54; // inches to cm
      w = w * 0.453592; // lbs to kg
    }

    const heightM = h / 100;
    const bmi = w / (heightM * heightM);

    let category, color;
    if (bmi < 18.5) {
      category = 'Underweight';
      color = 'blue';
    } else if (bmi < 25) {
      category = 'Normal';
      color = 'green';
    } else if (bmi < 30) {
      category = 'Overweight';
      color = 'yellow';
    } else {
      category = 'Obese';
      color = 'red';
    }

    setResult({ bmi, category, color });
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm text-slate-400 mb-2">Unit System</label>
        <div className="flex gap-2">
          <button
            onClick={() => setUnit('metric')}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
              unit === 'metric' ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            Metric (cm, kg)
          </button>
          <button
            onClick={() => setUnit('imperial')}
            className={`flex-1 px-4 py-3 rounded-lg font-medium transition-colors ${
              unit === 'imperial' ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-300'
            }`}
          >
            Imperial (in, lbs)
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">
            Height ({unit === 'metric' ? 'cm' : 'inches'})
          </label>
          <input
            type="number"
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">
            Weight ({unit === 'metric' ? 'kg' : 'lbs'})
          </label>
          <input
            type="number"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {result && (
        <div className="bg-slate-800 rounded-xl p-8 text-center">
          <div className="text-sm text-slate-400 mb-2">Your BMI</div>
          <div className={`text-6xl font-bold text-${result.color}-400 mb-4`}>
            {result.bmi.toFixed(1)}
          </div>
          <div className={`inline-block px-6 py-2 rounded-full text-lg font-semibold bg-${result.color}-600/20 text-${result.color}-400`}>
            {result.category}
          </div>
        </div>
      )}

      <button
        onClick={calculate}
        className="w-full px-6 py-4 bg-gradient-to-r from-red-600 to-pink-600 hover:from-red-700 hover:to-pink-700 rounded-xl font-semibold text-white transition-all"
      >
        Calculate BMI
      </button>
    </div>
  );
};

export default BMICalculator;