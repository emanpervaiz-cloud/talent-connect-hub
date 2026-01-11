import React, { useState } from 'react';

const PasswordGenerator = () => {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(16);
  const [options, setOptions] = useState({
    uppercase: true,
    lowercase: true,
    numbers: true,
    symbols: true
  });

  const generate = () => {
    let charset = '';
    if (options.uppercase) charset += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    if (options.lowercase) charset += 'abcdefghijklmnopqrstuvwxyz';
    if (options.numbers) charset += '0123456789';
    if (options.symbols) charset += '!@#$%^&*()_+-=[]{}|;:,.<>?';

    if (charset === '') {
      setPassword('');
      return;
    }

    let result = '';
    for (let i = 0; i < length; i++) {
      result += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(result);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(password);
  };

  const strength = () => {
    if (!password) return { text: 'None', color: 'slate' };
    if (password.length < 8) return { text: 'Weak', color: 'red' };
    if (password.length < 12) return { text: 'Medium', color: 'yellow' };
    if (password.length < 16) return { text: 'Strong', color: 'green' };
    return { text: 'Very Strong', color: 'emerald' };
  };

  const strengthInfo = strength();

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 rounded-xl p-6">
        <div className="font-mono text-2xl text-white break-all mb-4">
          {password || 'Click generate to create password'}
        </div>
        {password && (
          <div className="flex items-center justify-between">
            <div className={`text-sm font-medium text-${strengthInfo.color}-400`}>
              Strength: {strengthInfo.text}
            </div>
            <button
              onClick={copyToClipboard}
              className="px-4 py-2 bg-violet-600 hover:bg-violet-700 rounded-lg text-white text-sm transition-colors"
            >
              Copy
            </button>
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm text-slate-400 mb-2">Length: {length}</label>
        <input
          type="range"
          min="8"
          max="32"
          value={length}
          onChange={(e) => setLength(parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="space-y-3">
        <label className="flex items-center gap-3 text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={options.uppercase}
            onChange={(e) => setOptions({...options, uppercase: e.target.checked})}
            className="w-5 h-5 rounded bg-slate-800 border-slate-700"
          />
          Include Uppercase Letters (A-Z)
        </label>
        <label className="flex items-center gap-3 text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={options.lowercase}
            onChange={(e) => setOptions({...options, lowercase: e.target.checked})}
            className="w-5 h-5 rounded bg-slate-800 border-slate-700"
          />
          Include Lowercase Letters (a-z)
        </label>
        <label className="flex items-center gap-3 text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={options.numbers}
            onChange={(e) => setOptions({...options, numbers: e.target.checked})}
            className="w-5 h-5 rounded bg-slate-800 border-slate-700"
          />
          Include Numbers (0-9)
        </label>
        <label className="flex items-center gap-3 text-slate-300 cursor-pointer">
          <input
            type="checkbox"
            checked={options.symbols}
            onChange={(e) => setOptions({...options, symbols: e.target.checked})}
            className="w-5 h-5 rounded bg-slate-800 border-slate-700"
          />
          Include Symbols (!@#$%...)
        </label>
      </div>

      <button
        onClick={generate}
        className="w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 rounded-xl font-semibold text-white transition-all"
      >
        Generate Password
      </button>
    </div>
  );
};

export default PasswordGenerator;