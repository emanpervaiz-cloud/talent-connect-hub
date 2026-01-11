import React, { useState } from 'react';

const CameraSettings = () => {
  const [aperture, setAperture] = useState('f/5.6');
  const [shutter, setShutter] = useState('1/125');
  const [iso, setIso] = useState('400');
  const [scenario, setScenario] = useState('');

  const scenarios = {
    portrait: { aperture: 'f/2.8', shutter: '1/250', iso: '100', note: 'Wide aperture for shallow depth of field' },
    landscape: { aperture: 'f/11', shutter: '1/60', iso: '100', note: 'Small aperture for sharp foreground and background' },
    sports: { aperture: 'f/4', shutter: '1/1000', iso: '800', note: 'Fast shutter to freeze motion' },
    night: { aperture: 'f/2.8', shutter: '1/30', iso: '3200', note: 'High ISO and slow shutter for low light' },
    sunset: { aperture: 'f/8', shutter: '1/125', iso: '200', note: 'Balanced settings for rich colors' }
  };

  const applyScenario = (key) => {
    setScenario(key);
    const settings = scenarios[key];
    setAperture(settings.aperture);
    setShutter(settings.shutter);
    setIso(settings.iso);
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-semibold text-slate-400 mb-3">Quick Presets</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
          {Object.keys(scenarios).map(key => (
            <button
              key={key}
              onClick={() => applyScenario(key)}
              className={`px-4 py-3 rounded-lg font-medium transition-colors capitalize ${
                scenario === key ? 'bg-orange-600 text-white' : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {key}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-slate-800 rounded-xl p-6 text-center">
          <div className="text-sm text-slate-400 mb-2">Aperture</div>
          <div className="text-4xl font-bold text-orange-400 mb-4">{aperture}</div>
          <select
            value={aperture}
            onChange={(e) => setAperture(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm"
          >
            {['f/1.4', 'f/2', 'f/2.8', 'f/4', 'f/5.6', 'f/8', 'f/11', 'f/16', 'f/22'].map(f => (
              <option key={f} value={f}>{f}</option>
            ))}
          </select>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 text-center">
          <div className="text-sm text-slate-400 mb-2">Shutter Speed</div>
          <div className="text-4xl font-bold text-red-400 mb-4">{shutter}</div>
          <select
            value={shutter}
            onChange={(e) => setShutter(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm"
          >
            {['1/8000', '1/4000', '1/2000', '1/1000', '1/500', '1/250', '1/125', '1/60', '1/30', '1/15', '1/8', '1/4', '1/2', '1"'].map(s => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>

        <div className="bg-slate-800 rounded-xl p-6 text-center">
          <div className="text-sm text-slate-400 mb-2">ISO</div>
          <div className="text-4xl font-bold text-yellow-400 mb-4">{iso}</div>
          <select
            value={iso}
            onChange={(e) => setIso(e.target.value)}
            className="w-full px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white text-sm"
          >
            {['100', '200', '400', '800', '1600', '3200', '6400', '12800'].map(i => (
              <option key={i} value={i}>{i}</option>
            ))}
          </select>
        </div>
      </div>

      {scenario && (
        <div className="bg-slate-800 border border-slate-700 rounded-xl p-4">
          <div className="text-sm text-slate-400">💡 {scenarios[scenario].note}</div>
        </div>
      )}

      <div className="bg-slate-800 rounded-xl p-6">
        <h3 className="text-sm font-semibold text-slate-400 mb-3">Exposure Triangle</h3>
        <div className="space-y-2 text-sm text-slate-300">
          <p><strong className="text-orange-400">Aperture:</strong> Controls depth of field and light intake</p>
          <p><strong className="text-red-400">Shutter Speed:</strong> Controls motion blur and exposure time</p>
          <p><strong className="text-yellow-400">ISO:</strong> Controls sensor sensitivity and image noise</p>
        </div>
      </div>
    </div>
  );
};

export default CameraSettings;