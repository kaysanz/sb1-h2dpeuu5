import React from 'react';
import { Zap as LightningBolt } from 'lucide-react';
import { useAppState } from '../../context/AppState';

type BoostOption = { label: string; multiplier: number; priceUsd: number };

const BOOSTS: BoostOption[] = [
  { label: '1x', multiplier: 1, priceUsd: 1 },
  { label: '2x', multiplier: 2, priceUsd: 2 },
  { label: '3x', multiplier: 3, priceUsd: 3 },
  { label: '5x', multiplier: 5, priceUsd: 5 },
];

const BoostStore: React.FC = () => {
  const { state, setBoostMultiplier } = useAppState();

  const handleBuy = (multiplier: number) => {
    setBoostMultiplier(multiplier);
  };

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2"><LightningBolt className="text-yellow-300" /> Boosts</h3>
        <p className="text-sm text-slate-300">Current: {state.boostMultiplier}x</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {BOOSTS.map(b => (
          <div key={b.multiplier} className={`p-4 rounded-xl border ${state.boostMultiplier === b.multiplier ? 'border-yellow-400 bg-yellow-500/10' : 'border-slate-700 bg-slate-900/60'}`}>
            <div className="text-xl font-bold">{b.label}</div>
            <div className="text-slate-300 text-sm">${b.priceUsd.toFixed(2)}</div>
            <button
              onClick={() => handleBuy(b.multiplier)}
              className="mt-3 w-full text-sm px-3 py-2 rounded-lg bg-yellow-400 text-slate-900 font-semibold hover:bg-yellow-300"
            >
              Activate
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BoostStore;
