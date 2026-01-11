import React, { useState, useEffect, useRef, Suspense } from 'react';
import { Clock, Coins, Dices, Calculator, Lock, Percent, Activity, Hash, Calendar, CreditCard, Wifi, Palette, Type, Contrast, Image, QrCode, Camera, FileText, Cloud, Languages, Timer, GitBranch } from 'lucide-react';

const AwesomeToolHub = ({ compact = false }) => {
  const [activeTool, setActiveTool] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');

  const tools = [
    // Random Tools
    { id: 'countdown', name: 'Countdown Timer', icon: Clock, color: 'from-pink-500 to-rose-500' },
    { id: 'coinflip', name: 'Coin Flip', icon: Coins, color: 'from-amber-500 to-orange-500' },
    { id: 'dice', name: 'Dice Roller', icon: Dices, color: 'from-blue-500 to-indigo-500' },
    { id: 'unitconverter', name: 'Unit Converter', icon: Calculator, color: 'from-green-500 to-emerald-500' },
    { id: 'password', name: 'Password Generator', icon: Lock, color: 'from-purple-500 to-violet-500' },
    { id: 'interest', name: 'Compound Interest', icon: Percent, color: 'from-cyan-500 to-blue-500' },
    { id: 'bmi', name: 'BMI Calculator', icon: Activity, color: 'from-red-500 to-pink-500' },
    { id: 'randomnum', name: 'Random Number', icon: Hash, color: 'from-teal-500 to-green-500' },
    { id: 'datediff', name: 'Date Difference', icon: Calendar, color: 'from-indigo-500 to-purple-500' },
    { id: 'creditcard', name: 'Credit Card Calc', icon: CreditCard, color: 'from-yellow-500 to-amber-500' },
    { id: 'ping', name: 'Ping Test', icon: Wifi, color: 'from-lime-500 to-green-500' },
    
    // Design Tools
    { id: 'rgbhex', name: 'RGB to HEX', icon: Palette, color: 'from-fuchsia-500 to-pink-500' },
    { id: 'fontpair', name: 'Font Pairing', icon: Type, color: 'from-violet-500 to-purple-500' },
    { id: 'contrast', name: 'Color Contrast', icon: Contrast, color: 'from-sky-500 to-blue-500' },
    { id: 'logo', name: 'Logo Generator', icon: Image, color: 'from-rose-500 to-red-500' },
    { id: 'qrcode', name: 'QR Code', icon: QrCode, color: 'from-emerald-500 to-teal-500' },
    { id: 'camera', name: 'Camera Settings', icon: Camera, color: 'from-orange-500 to-red-500' },
    
    // Text Tools
    { id: 'wordcount', name: 'Word Count', icon: FileText, color: 'from-blue-500 to-cyan-500' },
    { id: 'wordcloud', name: 'Word Cloud', icon: Cloud, color: 'from-purple-500 to-pink-500' },
    { id: 'translator', name: 'Translator', icon: Languages, color: 'from-green-500 to-teal-500' },
    
    // Productivity Tools
    { id: 'pomodoro', name: 'Pomodoro Timer', icon: Timer, color: 'from-red-500 to-orange-500' },
    { id: 'mindmap', name: 'Mind Map', icon: GitBranch, color: 'from-indigo-500 to-blue-500' }
  ];

  const handleRandomTool = () => {
    const randomIndex = Math.floor(Math.random() * tools.length);
    setActiveTool(tools[randomIndex]);
    setSearchQuery('');
  };

  const filteredTools = tools.filter(tool => {
    return searchQuery === '' || tool.name.toLowerCase().includes(searchQuery.toLowerCase());
  });

  // Automatically select the tool if there's only one exact match
  useEffect(() => {
    if (searchQuery && filteredTools.length === 1) {
      setActiveTool(filteredTools[0]);
    }
  }, [searchQuery, filteredTools]);

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero / Compact Search */}
      {!compact ? (
        <div className="relative overflow-hidden border-b border-slate-800">
          <div className="absolute inset-0 bg-gradient-to-r from-violet-600/10 via-fuchsia-600/10 to-cyan-600/10" />
          <div className="max-w-7xl mx-auto px-6 py-16 relative">
            <div className="text-center space-y-4">
              <h1 className="text-7xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 mb-4">
                OneTiny Tool
              </h1>
              <p className="text-slate-400 text-xl font-light tracking-wide">
                Your ultimate collection of powerful utilities
              </p>
            </div>

            {/* Search Bar and Random Tool Button */}
            <div className="mt-10 max-w-2xl mx-auto flex gap-4">
              <input
                type="text"
                placeholder="Search tools..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveTool(null); // Clear active tool when searching
                }}
                className="flex-grow px-6 py-4 rounded-2xl bg-slate-800/50 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500 transition-all"
              />
              <button
                onClick={handleRandomTool}
                className="px-6 py-4 rounded-2xl font-semibold whitespace-nowrap bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 transition-all"
              >
                🎲 Random Tool
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div className="max-w-xl mx-auto px-6 py-20 text-center">
          <h1 className="text-4xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400">
            OneTiny Tool
          </h1>
          <div className="flex gap-4 justify-center">
            <input
              type="text"
              placeholder="Search tools..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setActiveTool(null);
              }}
              className="w-72 px-4 py-3 rounded-2xl bg-slate-800/40 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
            />
            <button
              onClick={handleRandomTool}
              className="px-4 py-3 rounded-2xl font-semibold bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700"
            >
              🎲
            </button>
          </div>
          <p className="mt-4 text-slate-400">Type a tool name to open it, or pick a random tool.</p>
        </div>
      )}

      {/* Tool Display Area */}
      <div className="max-w-7xl mx-auto px-6 py-12">
        {activeTool ? (
          <ToolView tool={activeTool} onClose={() => setActiveTool(null)} />
        ) : (
          <div className="space-y-6">
            {searchQuery === '' ? (
              <p className="text-center text-slate-400 text-xl">Type a tool name to open it, or click 'Random Tool'.</p>
            ) : (
              filteredTools.length === 0 ? (
                <p className="text-center py-20 text-slate-500 text-xl">No tools found matching "{searchQuery}".</p>
              ) : (
                <p className="text-center py-10 text-slate-400">Multiple matches found — refine your search to open a specific tool.</p>
              )
            )}
          </div>
        )}
      </div>
    </div>
  );
};

// Tool Components

const ToolCard = ({ tool, index, onClick }) => {
  const Icon = tool.icon;
  
  return (
    <div
      onClick={onClick}
      className="group cursor-pointer"
      style={{ animationDelay: `${index * 50}ms` }}
    >
      <div className="relative h-full bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-6 border border-slate-700 hover:border-slate-600 transition-all duration-300 hover:scale-105 hover:shadow-2xl hover:shadow-violet-500/10">
        <div className={`absolute inset-0 bg-gradient-to-br ${tool.color} opacity-0 group-hover:opacity-10 rounded-2xl transition-opacity duration-300`} />
        
        <div className="relative">
          <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${tool.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
            <Icon className="w-7 h-7 text-white" />
          </div>
          
          <h3 className="text-lg font-bold text-white mb-2">{tool.name}</h3>
          <p className="text-slate-400 text-sm">Click to open tool</p>
        </div>
      </div>
    </div>
  );
};

const ToolView = ({ tool, onClose }) => {
  const components = {
    countdown: React.lazy(() => import('./tools/CountdownTimer')),
    coinflip: React.lazy(() => import('./tools/CoinFlip')),
    dice: React.lazy(() => import('./tools/DiceRoller')),
    unitconverter: React.lazy(() => import('./tools/UnitConverter')),
    password: React.lazy(() => import('./tools/PasswordGenerator')),
    interest: React.lazy(() => import('./tools/CompoundInterest')),
    bmi: React.lazy(() => import('./tools/BMICalculator')),
    randomnum: React.lazy(() => import('./tools/RandomNumber')),
    datediff: React.lazy(() => import('./tools/DateDifference')),
    creditcard: React.lazy(() => import('./tools/CreditCardCalc')),
    ping: React.lazy(() => import('./tools/PingTest')),
    rgbhex: React.lazy(() => import('./tools/RGBtoHEX')),
    fontpair: React.lazy(() => import('./tools/FontPairing')),
    contrast: React.lazy(() => import('./tools/ColorContrast')),
    logo: React.lazy(() => import('./tools/LogoGenerator')),
    qrcode: React.lazy(() => import('./tools/QRCode')),
    camera: React.lazy(() => import('./tools/CameraSettings')),
    wordcount: React.lazy(() => import('./tools/WordCount')),
    wordcloud: React.lazy(() => import('./tools/WordCloud')),
    translator: React.lazy(() => import('./tools/Translator')),
    pomodoro: React.lazy(() => import('./tools/PomodoroTimer')),
    mindmap: React.lazy(() => import('./tools/MindMap')),
  };

  const ToolComponent = components[tool.id];
  const Icon = tool.icon;

  return (
    <div className="max-w-4xl mx-auto">
      <button
        onClick={onClose}
        className="mb-6 px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-slate-300 transition-colors"
      >
        ← Back to Tools
      </button>
      
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-slate-700 overflow-hidden">
        <div className={`bg-gradient-to-r ${tool.color} p-6`}>
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <Icon className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-3xl font-bold text-white">{tool.name}</h2>
              <p className="text-white/80 mt-1">Full-featured tool</p>
            </div>
          </div>
        </div>
        
        <div className="p-8">
          <Suspense fallback={<div className="text-slate-400">Loading tool...</div>}>
            {ToolComponent ? <ToolComponent /> : <div className="text-slate-400">Tool coming soon!</div>}
          </Suspense>
        </div>
      </div>
    </div>
  );
};
export default AwesomeToolHub;
