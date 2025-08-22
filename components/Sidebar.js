import { useState } from 'react';

export default function Sidebar({ onSelect }) {
  const [active, setActive] = useState('macro');

  const menu = [
    { id: 'macro', label: '📊 Macro' },
    { id: 'fx', label: '💱 FX' },
    { id: 'crypto', label: '₿ Crypto' },
    { id: 'charts', label: '📈 Charts' }
  ];

  return (
    <div className="h-screen bg-gradient-to-b from-indigo-600 to-purple-700 text-white flex flex-col w-64 fixed">
      <div className="p-5 text-xl font-bold border-b border-purple-400/50">
        Smart Money Radar
      </div>
      <div className="flex-1 overflow-y-auto">
        {menu.map(item => (
          <button
            key={item.id}
            onClick={() => { setActive(item.id); onSelect(item.id); }}
            className={`w-full text-left p-4 hover:bg-purple-800/40 transition ${
              active === item.id ? 'bg-purple-900/50 font-semibold' : ''
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="p-3 small text-center opacity-75">Realtime demo • Netlify ready</div>
    </div>
  );
}
