import React, { useState } from 'react';

const LogoGenerator = () => {
  const [text, setText] = useState('LOGO');
  const [style, setStyle] = useState('modern');
  const [color, setColor] = useState('#6366F1');

  const styles = {
    modern: { fontFamily: 'sans-serif', fontWeight: 'bold', letterSpacing: '0.1em' },
    classic: { fontFamily: 'serif', fontWeight: 'normal', letterSpacing: '0.05em' },
    playful: { fontFamily: 'cursive', fontWeight: 'bold', letterSpacing: '0em' },
    tech: { fontFamily: 'monospace', fontWeight: 'bold', letterSpacing: '0.2em' }
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-12 flex items-center justify-center min-h-64">
        <div 
          style={{ 
            ...styles[style],
            color: color,
            fontSize: '4rem',
            textTransform: 'uppercase'
          }}
        >
          {text || 'LOGO'}
        </div>
      </div>

      <div>
        <label className="block text-sm text-slate-400 mb-2">Logo Text</label>
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter logo text"
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
        />
      </div>

      <div>
        <label className="block text-sm text-slate-400 mb-2">Style</label>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
          {Object.keys(styles).map(s => (
            <button
              key={s}
              onClick={() => setStyle(s)}
              className={`px-4 py-3 rounded-lg font-medium transition-colors capitalize ${
                style === s ? 'bg-violet-600 text-white' : 'bg-slate-800 text-slate-300'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm text-slate-400 mb-2">Color</label>
        <div className="flex gap-4">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="h-12 w-20 rounded-lg cursor-pointer"
          />
          <input
            type="text"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="flex-1 px-4 py-2 bg-slate-800 border border-slate-700 rounded-lg text-white font-mono focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      <button
        className="w-full px-6 py-4 bg-gradient-to-r from-rose-600 to-red-600 hover:from-rose-700 hover:to-red-700 rounded-xl font-semibold text-white transition-all"
      >
        Download Logo (SVG)
      </button>
    </div>
  );
};

export default LogoGenerator;