import React from 'react';
import { Coins } from 'lucide-react';
import { useAppState } from '../../context/AppState';

const Header: React.FC = () => {
  const { state } = useAppState();
  return (
    <header className="sticky top-0 z-20 bg-gradient-to-r from-slate-900 to-slate-800 border-b border-slate-700/60">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-yellow-400/20 border border-yellow-400/40 flex items-center justify-center">
            <Coins className="text-yellow-300" size={18} />
          </div>
          <div className="leading-tight">
            <p className="text-white font-semibold tracking-wide">KW Coin Miner</p>
            <p className="text-xs text-slate-400">Mine • Earn • Boost</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-700/40 rounded-full px-3 py-1.5">
          <Coins className="text-yellow-300" size={16} />
          <span className="text-yellow-300 font-semibold">{state.coinBalance}</span>
          <span className="text-slate-300 text-sm">KW</span>
        </div>
      </div>
    </header>
  );
};

export default Header;
