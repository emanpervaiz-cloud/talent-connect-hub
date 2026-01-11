import React, { useState, useEffect } from 'react';

const UnitConverter = () => {
  const [category, setCategory] = useState('length');
  const [fromUnit, setFromUnit] = useState('meter');
  const [toUnit, setToUnit] = useState('feet');
  const [fromValue, setFromValue] = useState('');
  const [result, setResult] = useState('');

  const units = {
    length: {
      meter: 1,
      kilometer: 0.001,
      centimeter: 100,
      millimeter: 1000,
      mile: 0.000621371,
      yard: 1.09361,
      feet: 3.28084,
      inch: 39.3701
    },
    weight: {
      kilogram: 1,
      gram: 1000,
      milligram: 1000000,
      pound: 2.20462,
      ounce: 35.274
    },
    temperature: {
      celsius: { toBase: c => c, fromBase: c => c },
      fahrenheit: { toBase: f => (f - 32) * 5/9, fromBase: c => c * 9/5 + 32 },
      kelvin: { toBase: k => k - 273.15, fromBase: c => c + 273.15 }
    },
    volume: {
      liter: 1,
      milliliter: 1000,
      gallon: 0.264172,
      quart: 1.05669,
      pint: 2.11338,
      cup: 4.22675,
      tablespoon: 67.628,
      teaspoon: 202.884
    }
  };

  useEffect(() => {
    if (fromValue && !isNaN(fromValue)) {
      const value = parseFloat(fromValue);
      let converted;

      if (category === 'temperature') {
        const baseTemp = units[category][fromUnit].toBase(value);
        converted = units[category][toUnit].fromBase(baseTemp);
      } else {
        const baseValue = value / units[category][fromUnit];
        converted = baseValue * units[category][toUnit];
      }

      setResult(converted.toFixed(4));
    } else {
      setResult('');
    }
  }, [fromValue, fromUnit, toUnit, category]);

  const currentUnits = Object.keys(units[category]);

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm text-slate-400 mb-2">Category</label>
        <select
          value={category}
          onChange={(e) => {
            setCategory(e.target.value);
            const newUnits = Object.keys(units[e.target.value]);
            setFromUnit(newUnits[0]);
            setToUnit(newUnits[1] || newUnits[0]);
          }}
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
        >
          {Object.keys(units).map(cat => (
            <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">From</label>
          <select
            value={fromUnit}
            onChange={(e) => setFromUnit(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500 mb-3"
          >
            {currentUnits.map(unit => (
              <option key={unit} value={unit}>{unit.charAt(0).toUpperCase() + unit.slice(1)}</option>
            ))}
          </select>
          <input
            type="number"
            value={fromValue}
            onChange={(e) => setFromValue(e.target.value)}
            placeholder="Enter value"
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          />
        </div>

        <div>
          <label className="block text-sm text-slate-400 mb-2">To</label>
          <select
            value={toUnit}
            onChange={(e) => setToUnit(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500 mb-3"
          >
            {currentUnits.map(unit => (
              <option key={unit} value={unit}>{unit.charAt(0).toUpperCase() + unit.slice(1)}</option>
            ))}
          </select>
          <div className="px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg text-white font-mono text-lg">
            {result || '0'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnitConverter;