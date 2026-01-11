import React, { useState, useEffect } from 'react';

const ColorContrast = () => {
  const [fg, setFg] = useState('#000000');
  const [bg, setBg] = useState('#FFFFFF');
  const [ratio, setRatio] = useState(21);

  useEffect(() => {
    const getLuminance = (hex) => {
      const rgb = parseInt(hex.slice(1), 16);
      const r = ((rgb >> 16) & 0xff) / 255;
      const g = ((rgb >> 8) & 0xff) / 255;
      const b = (rgb & 0xff) / 255;
      
      const [rs, gs, bs] = [r, g, b].map(c => 
        c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4)
      );
      
      return 0.2126 * rs + 0.7152 * gs + 0.0722 * bs;
    };

    const l1 = getLuminance(fg);
    const l2 = getLuminance(bg);
    const lighter = Math.max(l1, l2);
    const darker = Math.min(l1, l2);
    const contrastRatio = (lighter + 0.05) / (darker + 0.05);
    
    setRatio(contrastRatio.toFixed(2));
  }, [fg, bg]);

  const passes = {
    AALarge: ratio >= 3,
    AA: ratio >= 4.5,
    AAALarge: ratio >= 4.5,
    AAA: ratio >= 7
  };

  return (
    <div className="space-y-6">
      <div 
        className="h-48 rounded-xl flex items-center justify-center text-4xl font-bold"
        style={{ backgroundColor: bg, color: fg }}
      >
        Sample Text
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">Foreground Color</label>
          <input
            type="color"
            value={fg}
            onChange={(e) => setFg(e.target.value)}
            className="w-full h-12 rounded-lg cursor-pointer"
          />
          <input
            type="text"
            value={fg}
            onChange={(e) => setFg(e.target.value)}
            className="w-full mt-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Background Color</label>
          <input
            type="color"
            value={bg}
            onChange={(e) => setBg(e.target.value)}
            className="w-full h-12 rounded-lg cursor-pointer"
          />
          <input
            type="text"
            value={bg}
            onChange={(e) => setBg(e.target.value)}
            className="w-full mt-2 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-6">
        <div className="text-center mb-4">
          <div className="text-sm text-slate-400">Contrast Ratio</div>
          <div className="text-5xl font-bold text-white">{ratio}:1</div>
        </div>
        
        <div className="grid grid-cols-2 gap-3 mt-4">
          <div className={`p-3 rounded-lg text-center ${passes.AALarge ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
            <div className="font-semibold">AA Large</div>
            <div className="text-xs">{passes.AALarge ? '✓ Pass' : '✗ Fail'}</div>
          </div>
          <div className={`p-3 rounded-lg text-center ${passes.AA ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
            <div className="font-semibold">AA Normal</div>
            <div className="text-xs">{passes.AA ? '✓ Pass' : '✗ Fail'}</div>
          </div>
          <div className={`p-3 rounded-lg text-center ${passes.AAALarge ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
            <div className="font-semibold">AAA Large</div>
            <div className="text-xs">{passes.AAALarge ? '✓ Pass' : '✗ Fail'}</div>
          </div>
          <div className={`p-3 rounded-lg text-center ${passes.AAA ? 'bg-green-600/20 text-green-400' : 'bg-red-600/20 text-red-400'}`}>
            <div className="font-semibold">AAA Normal</div>
            <div className="text-xs">{passes.AAA ? '✓ Pass' : '✗ Fail'}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ColorContrast;