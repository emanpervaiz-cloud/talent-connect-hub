import React, { useState, useEffect } from 'react';

const RGBtoHEX = () => {
  const [r, setR] = useState(128);
  const [g, setG] = useState(128);
  const [b, setB] = useState(128);
  const [hex, setHex] = useState('#808080');

  useEffect(() => {
    const hexValue = '#' + [r, g, b].map(x => {
      const hex = x.toString(16);
      return hex.length === 1 ? '0' + hex : hex;
    }).join('');
    setHex(hexValue);
  }, [r, g, b]);

  const handleHexChange = (value) => {
    setHex(value);
    if (value.match(/^#[0-9A-F]{6}$/i)) {
      const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(value);
      if (result) {
        setR(parseInt(result[1], 16));
        setG(parseInt(result[2], 16));
        setB(parseInt(result[3], 16));
      }
    }
  };

  return (
    <div className="space-y-6">
      <div 
        className="h-48 rounded-xl border-4 border-white shadow-2xl"
        style={{ backgroundColor: hex }}
      />

      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">Red ({r})</label>
          <input
            type="range"
            min="0"
            max="255"
            value={r}
            onChange={(e) => setR(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Green ({g})</label>
          <input
            type="range"
            min="0"
            max="255"
            value={g}
            onChange={(e) => setG(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Blue ({b})</label>
          <input
            type="range"
            min="0"
            max="255"
            value={b}
            onChange={(e) => setB(parseInt(e.target.value))}
            className="w-full"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">RGB</label>
          <div className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono">
            rgb({r}, {g}, {b})
          </div>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">HEX</label>
          <input
            type="text"
            value={hex}
            onChange={(e) => handleHexChange(e.target.value.toUpperCase())}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      <button
        onClick={() => navigator.clipboard.writeText(hex)}
        className="w-full px-6 py-4 bg-gradient-to-r from-fuchsia-600 to-pink-600 hover:from-fuchsia-700 hover:to-pink-700 rounded-xl font-semibold text-white transition-all"
      >
        Copy HEX Code
      </button>
    </div>
  );
};

export default RGBtoHEX;