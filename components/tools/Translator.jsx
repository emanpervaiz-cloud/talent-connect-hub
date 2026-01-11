import React, { useState } from 'react';

const Translator = () => {
  const [text, setText] = useState('');
  const [fromLang, setFromLang] = useState('en');
  const [toLang, setToLang] = useState('es');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const languages = {
    en: 'English',
    es: 'Spanish',
    fr: 'French',
    de: 'German',
    it: 'Italian',
    pt: 'Portuguese',
    ru: 'Russian',
    ja: 'Japanese',
    ko: 'Korean',
    zh: 'Chinese',
    ar: 'Arabic',
    hi: 'Hindi'
  };

  const translate = async () => {
    if (!text.trim()) return;
    
    setLoading(true);
    try {
      const res = await fetch('/api/translate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, from: fromLang, to: toLang }),
      });
      const data = await res.json();
      if (!res.ok) {
        setResult(`Error: ${data.error || JSON.stringify(data)}`);
      } else {
        setResult(data.translated || '[No translation received]');
      }
    } catch (err) {
      setResult(`Request failed: ${String(err)}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm text-slate-400 mb-2">From</label>
          <select
            value={fromLang}
            onChange={(e) => setFromLang(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          >
            {Object.entries(languages).map(([code, name]) => (
              <option key={code} value={code}>{name}</option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm text-slate-400 mb-2">To</label>
          <select
            value={toLang}
            onChange={(e) => setToLang(e.target.value)}
            className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
          >
            {Object.entries(languages).map(([code, name]) => (
              <option key={code} value={code}>{name}</option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm text-slate-400 mb-2">Text to translate</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text to translate..."
          rows="6"
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500 resize-none"
        />
      </div>

      <button
        onClick={translate}
        disabled={loading || !text.trim()}
        className="w-full px-6 py-4 bg-gradient-to-r from-green-600 to-teal-600 hover:from-green-700 hover:to-teal-700 disabled:opacity-50 rounded-xl font-semibold text-white transition-all"
      >
        {loading ? 'Translating...' : 'Translate'}
      </button>

      {result && (
        <div>
          <label className="block text-sm text-slate-400 mb-2">Translation</label>
          <div className="px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white min-h-32">
            {result}
          </div>
        </div>
      )}

      <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-400">
        <strong className="text-slate-300">Note:</strong> This is a demo interface. In production, integrate with services like Google Translate API, DeepL, or similar translation services.
      </div>
    </div>
  );
};

export default Translator;