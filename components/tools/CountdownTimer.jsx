import React, { useState, useEffect } from 'react';

const CountdownTimer = () => {
  const [time, setTime] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [remaining, setRemaining] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [alarmEnabled, setAlarmEnabled] = useState(true);

  useEffect(() => {
    let interval;
    if (isRunning && remaining > 0) {
      interval = setInterval(() => {
        setRemaining(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            if (alarmEnabled) {
              const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSl+zPDTgjMGHm7A7+OZSA0PVqzn77BdGAg+ltzy0HwrBSiBzvLZiTYIGWi77uWcTwwQUKfj8LRjHAY5k9fyzHksBSd5yPDckEELFFy16OumWBML');
              audio.play().catch(e => console.log('Audio play failed:', e));
            }
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isRunning, remaining, alarmEnabled]);

  const startTimer = () => {
    const total = (time.hours * 3600) + (time.minutes * 60) + time.seconds;
    if (total > 0) {
      setRemaining(total);
      setIsRunning(true);
    }
  };

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">Hours</label>
          <input
            type="number"
            min="0"
            max="23"
            value={time.hours}
            onChange={(e) => setTime({...time, hours: parseInt(e.target.value) || 0})}
            disabled={isRunning}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white text-center text-2xl focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Minutes</label>
          <input
            type="number"
            min="0"
            max="59"
            value={time.minutes}
            onChange={(e) => setTime({...time, minutes: parseInt(e.target.value) || 0})}
            disabled={isRunning}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white text-center text-2xl focus:outline-none focus:border-violet-500"
          />
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">Seconds</label>
          <input
            type="number"
            min="0"
            max="59"
            value={time.seconds}
            onChange={(e) => setTime({...time, seconds: parseInt(e.target.value) || 0})}
            disabled={isRunning}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white text-center text-2xl focus:outline-none focus:border-violet-500"
          />
        </div>
      </div>

      {isRunning && (
        <div className="bg-slate-800 rounded-xl p-8 text-center">
          <div className="text-6xl font-mono font-bold text-violet-400">
            {formatTime(remaining)}
          </div>
        </div>
      )}

      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-slate-300">
          <input
            type="checkbox"
            checked={alarmEnabled}
            onChange={(e) => setAlarmEnabled(e.target.checked)}
            className="w-5 h-5 rounded bg-slate-800 border-slate-700"
          />
          Enable alarm sound
        </label>
      </div>

      <div className="flex gap-4">
        {!isRunning ? (
          <button
            onClick={startTimer}
            className="flex-1 px-6 py-4 bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-700 hover:to-fuchsia-700 rounded-xl font-semibold text-white transition-all"
          >
            Start Timer
          </button>
        ) : (
          <>
            <button
              onClick={() => setIsRunning(false)}
              className="flex-1 px-6 py-4 bg-slate-700 hover:bg-slate-600 rounded-xl font-semibold text-white transition-all"
            >
              Pause
            </button>
            <button
              onClick={() => { setIsRunning(false); setRemaining(0); }}
              className="flex-1 px-6 py-4 bg-red-600 hover:bg-red-700 rounded-xl font-semibold text-white transition-all"
            >
              Stop
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default CountdownTimer;