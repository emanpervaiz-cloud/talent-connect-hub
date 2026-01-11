import React, { useState, useEffect } from 'react';

const WordCloud = () => {
  const [text, setText] = useState('');
  const [words, setWords] = useState([]);

  useEffect(() => {
    if (!text.trim()) {
      setWords([]);
      return;
    }

    const stopWords = new Set(['the', 'a', 'an', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for', 'of', 'with', 'by', 'from', 'as', 'is', 'was', 'are', 'were', 'be', 'been', 'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may', 'might', 'must', 'can', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she', 'it', 'we', 'they', 'what', 'which', 'who', 'when', 'where', 'why', 'how']);

    const wordCounts = {};
    text.toLowerCase()
      .replace(/[^\w\s]/g, '')
      .split(/\s+/)
      .forEach(word => {
        if (word && !stopWords.has(word)) {
          wordCounts[word] = (wordCounts[word] || 0) + 1;
        }
      });

    const sortedWords = Object.entries(wordCounts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 50)
      .map(([word, count]) => ({
        word,
        count,
        size: Math.min(12 + count * 4, 48)
      }));

    setWords(sortedWords);
  }, [text]);

  return (
    <div className="space-y-6">
      <div>
        <label className="block text-sm text-slate-400 mb-2">Enter text to generate word cloud</label>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste your text here..."
          rows="6"
          className="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-lg text-white focus:outline-none focus:border-violet-500 resize-none"
        />
      </div>

      {words.length > 0 && (
        <div className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border border-purple-600/30 rounded-xl p-8 min-h-96 flex flex-wrap items-center justify-center gap-4">
          {words.map((item, i) => (
            <span
              key={i}
              style={{
                fontSize: `${item.size}px`,
                opacity: 0.5 + (item.count / words[0].count) * 0.5
              }}
              className="font-bold text-white hover:text-purple-300 transition-colors cursor-default"
            >
              {item.word}
            </span>
          ))}
        </div>
      )}

      {words.length === 0 && text.trim() && (
        <div className="text-center py-12 text-slate-500">
          Not enough unique words to create a cloud
        </div>
      )}
    </div>
  );
};

export default WordCloud;