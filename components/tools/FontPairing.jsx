import React, { useState } from 'react';

const FontPairing = () => {
  const [currentPairing, setCurrentPairing] = useState(0);

  const pairings = [
    { heading: 'Playfair Display', body: 'Source Sans Pro', theme: 'Editorial Elegance' },
    { heading: 'Montserrat', body: 'Merriweather', theme: 'Modern Classic' },
    { heading: 'Oswald', body: 'Open Sans', theme: 'Bold & Clean' },
    { heading: 'Raleway', body: 'Lato', theme: 'Minimal Chic' },
    { heading: 'Bebas Neue', body: 'Roboto', theme: 'Strong Foundation' },
    { heading: 'Abril Fatface', body: 'Poppins', theme: 'Fashion Forward' }
  ];

  const current = pairings[currentPairing];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-violet-600 to-fuchsia-600 rounded-xl p-8 text-white">
        <div className="text-sm opacity-80 mb-2">{current.theme}</div>
        <h2 style={{ fontFamily: current.heading }} className="text-5xl font-bold mb-4">
          {current.heading}
        </h2>
        <p style={{ fontFamily: current.body }} className="text-lg opacity-90">
          {current.body}
        </p>
      </div>

      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-sm font-semibold text-slate-400 mb-4">Font Details</h3>
        <div className="space-y-3">
          <div>
            <div className="text-xs text-slate-500">Heading Font</div>
            <div className="text-lg font-semibold text-white">{current.heading}</div>
          </div>
          <div>
            <div className="text-xs text-slate-500">Body Font</div>
            <div className="text-lg font-semibold text-white">{current.body}</div>
          </div>
        </div>
      </div>

      <button
        onClick={() => setCurrentPairing((currentPairing + 1) % pairings.length)}
        className="w-full px-6 py-4 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-700 hover:to-purple-700 rounded-xl font-semibold text-white transition-all"
      >
        Show Next Pairing
      </button>
    </div>
  );
};

export default FontPairing;