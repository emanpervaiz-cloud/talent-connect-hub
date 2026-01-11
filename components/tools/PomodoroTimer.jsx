import React, { useState, useEffect } from 'react';

const PomodoroTimer = () => {
  const [minutes, setMinutes] = useState(25);
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [mode, setMode] = useState('work');
  const [sessions, setSessions] = useState(0);

  useEffect(() => {
    let interval;
    if (isRunning) {
      interval = setInterval(() => {
        if (seconds === 0) {
          if (minutes === 0) {
            setIsRunning(false);
            if (mode === 'work') {
              setSessions(s => s + 1);
              setMode('break');
              setMinutes(5);
            } else {
              setMode('work');
              setMinutes(25);
            }
            return;
          }
          setMinutes(m => m - 1);
          setSeconds(59);
        } else {
          setSeconds(s => s - 1);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, minutes, seconds, mode]);

  const start = () => setIsRunning(true);
  const pause = () => setIsRunning(false);
  const reset = () => {
    setIsRunning(false);
    setMinutes(mode === 'work' ? 25 : 5);
    setSeconds(0);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className={`inline-block px-6 py-2 rounded-full text-sm font-semibold mb-4 ${
          mode === 'work' ? 'bg-red-600/20 text-red-400' : 'bg-green-600/20 text-green-400'
        }`}>
          {mode === 'work' ? '🎯 Work Time' : '☕ Break Time'}
        </div>
      </div>

      <div className="bg-slate-800 rounded-xl p-12 text-center">
        <div className="text-8xl font-bold font-mono text-white mb-4">
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}
        </div>
        <div className="text-slate-400">Session {sessions + 1}</div>
      </div>

      <div className="flex gap-4">
        {!isRunning ? (
          <button
            onClick={start}
            className="flex-1 px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 rounded-xl font-semibold text-white transition-all"
          >
            Start
          </button>
        ) : (
          <button
            onClick={pause}
            className="flex-1 px-6 py-4 bg-gradient-to-r from-yellow-600 to-orange-600 hover:from-yellow-700 hover:to-orange-700 rounded-xl font-semibold text-white transition-all"
          >
            Pause
          </button>
        )}
        <button
          onClick={reset}
          className="flex-1 px-6 py-4 bg-slate-700 hover:bg-slate-600 rounded-xl font-semibold text-white transition-all"
        >
          Reset
        </button>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => { setMode('work'); setMinutes(25); setSeconds(0); setIsRunning(false); }}
          className="px-4 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
        >
          Work (25min)
        </button>
        <button
          onClick={() => { setMode('break'); setMinutes(5); setSeconds(0); setIsRunning(false); }}
          className="px-4 py-3 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
        >
          Break (5min)
        </button>
      </div>

      <div className="bg-slate-800 rounded-xl p-4">
        <h3 className="text-sm font-semibold text-slate-400 mb-2">Completed Sessions</h3>
        <div className="flex gap-2">
          {[...Array(Math.max(sessions, 4))].map((_, i) => (
            <div
              key={i}
              className={`w-8 h-8 rounded-full ${
                i < sessions ? 'bg-green-600' : 'bg-slate-700'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default PomodoroTimer;