import React, { useState } from 'react';

const MindMap = () => {
  const [nodes, setNodes] = useState([
    { id: 1, text: 'Central Idea', x: 50, y: 50, parent: null }
  ]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [newText, setNewText] = useState('');

  const addNode = () => {
    if (!newText.trim() || selectedNode === null) return;
    
    const parent = nodes.find(n => n.id === selectedNode);
    const angle = Math.random() * Math.PI * 2;
    const distance = 20;
    
    setNodes([...nodes, {
      id: Date.now(),
      text: newText,
      x: parent.x + Math.cos(angle) * distance,
      y: parent.y + Math.sin(angle) * distance,
      parent: selectedNode
    }]);
    setNewText('');
  };

  const deleteNode = (id) => {
    if (id === 1) return; // Don't delete central node
    setNodes(nodes.filter(n => n.id !== id && n.parent !== id));
    if (selectedNode === id) setSelectedNode(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-800 rounded-xl p-4 h-96 relative overflow-hidden">
        <svg className="w-full h-full">
          {nodes.map(node => {
            const parent = nodes.find(n => n.id === node.parent);
            if (parent) {
              return (
                <line
                  key={`line-${node.id}`}
                  x1={`${parent.x}%`}
                  y1={`${parent.y}%`}
                  x2={`${node.x}%`}
                  y2={`${node.y}%`}
                  stroke="#4B5563"
                  strokeWidth="2"
                />
              );
            }
            return null;
          })}
          
          {nodes.map(node => (
            <g key={node.id}>
              <circle
                cx={`${node.x}%`}
                cy={`${node.y}%`}
                r="30"
                fill={selectedNode === node.id ? '#6366F1' : '#1E293B'}
                stroke={node.id === 1 ? '#8B5CF6' : '#4B5563'}
                strokeWidth="3"
                className="cursor-pointer hover:fill-slate-700 transition-colors"
                onClick={() => setSelectedNode(node.id)}
              />
              <text
                x={`${node.x}%`}
                y={`${node.y}%`}
                textAnchor="middle"
                dominantBaseline="middle"
                fill="white"
                fontSize="12"
                fontWeight="bold"
                className="pointer-events-none"
              >
                {node.text.length > 10 ? node.text.slice(0, 10) + '...' : node.text}
              </text>
              {node.id !== 1 && selectedNode === node.id && (
                <circle
                  cx={`${node.x + 5}%`}
                  cy={`${node.y - 5}%`}
                  r="8"
                  fill="#EF4444"
                  className="cursor-pointer"
                  onClick={(e) => { e.stopPropagation(); deleteNode(node.id); }}
                />
              )}
            </g>
          ))}
        </svg>
      </div>

      {selectedNode && (
        <div className="bg-slate-800 rounded-xl p-4">
          <div className="text-sm text-slate-400 mb-2">
            Add child to: {nodes.find(n => n.id === selectedNode)?.text}
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              value={newText}
              onChange={(e) => setNewText(e.target.value)}
              placeholder="New node text..."
              className="flex-1 px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-white focus:outline-none focus:border-violet-500"
              onKeyPress={(e) => e.key === 'Enter' && addNode()}
            />
            <button
              onClick={addNode}
              className="px-6 py-2 bg-violet-600 hover:bg-violet-700 rounded-lg text-white transition-colors"
            >
              Add
            </button>
          </div>
        </div>
      )}

      <div className="bg-slate-800 rounded-xl p-4 text-sm text-slate-400">
        💡 Click a node to select it, then add child nodes. Click the red circle to delete a node.
      </div>
    </div>
  );
};

export default MindMap;