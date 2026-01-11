import React, { useState, useEffect, useRef } from 'react';

const QRCode = () => {
  const [text, setText] = useState('');
  const [size, setSize] = useState(200);
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!text || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Simple QR code visualization (not a real QR code generator)
    const modules = 21;
    const moduleSize = size / modules;
    
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, size, size);
    
    ctx.fillStyle = '#000000';
    for (let i = 0; i < modules; i++) {
      for (let j = 0; j < modules; j++) {
        // Create a pattern based on text hash
        const hash = (text.charCodeAt(i % text.length) * i * j) % 2;
        if (hash === 0 || i < 7 && j < 7 || i < 7 && j > modules - 8 || i > modules - 8 && j < 7) {
          ctx.fillRect(j * moduleSize, i * moduleSize, moduleSize, moduleSize);
        }
      }
    }
  }, [text, size]);

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl p-8 flex items-center justify-center">
        {text ? (
          <canvas ref={canvasRef} width={size} height={size} className="border-4 border-slate-200" />
        ) : (
          <div className="text-slate-400 text-center py-12">
            Enter text or URL to generate QR code
          </div>
        )}
      </div>

      <div>
        <label className="block text-sm text-slate-400 mb-2">Text or URL</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text or URL to encode..."
          rows="3"
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500 resize-none"
        />
      </div>

      <div>
        <label className="block text-sm text-slate-400 mb-2">Size: {size}px</label>
        <input
          type="range"
          min="100"
          max="400"
          value={size}
          onChange={(e) => setSize(parseInt(e.target.value))}
          className="w-full"
        />
      </div>

      <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-400">
        <strong className="text-slate-300">Note:</strong> This is a simplified QR code visualization for demonstration. For production use, integrate a proper QR code library.
      </div>
    </div>
  );
};

export default QRCode;