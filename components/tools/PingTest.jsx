import React, { useState } from 'react';

const PingTest = () => {
  const [url, setUrl] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const ping = async () => {
    if (!url) return;
    setLoading(true);
    
    const start = Date.now();
    try {
      const response = await fetch(url.startsWith('http') ? url : `https://${url}`, {
        mode: 'no-cors'
      });
      const time = Date.now() - start;
      setResult({ success: true, time, status: 'reachable' });
    } catch (error) {
      setResult({ success: false, error: error.message });
    }
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm text-slate-400 mb-2">URL or Domain</label>
        <input
          type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="example.com or https://example.com"
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500"
        />
      </div>

      {result && (
        <div className={`rounded-xl p-6 ${result.success ? 'bg-green-600/20 border border-green-600/50' : 'bg-red-600/20 border border-red-600/50'}`}>
          {result.success ? (
            <div>
              <div className="text-green-400 font-semibold mb-2">✓ URL is reachable</div>
              <div className="text-green-300">Response time: ~{result.time}ms</div>
            </div>
          ) : (
            <div>
              <div className="text-red-400 font-semibold mb-2">✗ Unable to reach URL</div>
              <div className="text-red-300 text-sm">{result.error}</div>
            </div>
          )}
        </div>
      )}

      <button
        onClick={ping}
        disabled={loading || !url}
        className="w-full px-6 py-4 bg-gradient-to-r from-lime-600 to-green-600 hover:from-lime-700 hover:to-green-700 disabled:opacity-50 rounded-xl font-semibold text-white transition-all"
      >
        {loading ? 'Testing...' : 'Test URL'}
      </button>

      <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-400">
        <strong className="text-slate-300">Note:</strong> Due to browser security restrictions, this tool provides limited ping functionality. Response times are approximate.
      </div>
    </div>
  );
};

export default PingTest;