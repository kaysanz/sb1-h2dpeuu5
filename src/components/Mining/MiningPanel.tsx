import React, { useEffect, useMemo, useState } from 'react';
import { Rocket, Timer, Trophy } from 'lucide-react';
import { useAppState } from '../../context/AppState';

function formatTime(ms: number) {
  const totalSeconds = Math.max(0, Math.floor(ms / 1000));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

const MiningPanel: React.FC = () => {
  const { state, startMining, claimMiningReward } = useAppState();
  const [now, setNow] = useState(Date.now());

  useEffect(() => {
    const interval = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(interval);
  }, []);

  const timeLeftMs = useMemo(() => {
    if (!state.mining.endTimeMs) return 0;
    return Math.max(0, state.mining.endTimeMs - now);
  }, [now, state.mining.endTimeMs]);

  const canClaim = state.mining.isMining && timeLeftMs === 0 && !state.mining.hasClaimed;

  return (
    <div className="bg-slate-800/60 border border-slate-700 rounded-2xl p-6 backdrop-blur">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold">Mining</h2>
        <div className="text-sm text-slate-300">Boost: {state.boostMultiplier}x</div>
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        <div className="md:col-span-2">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-yellow-500/10 to-amber-500/10 border border-yellow-500/30 p-6">
            <div className="flex items-center gap-3">
              <Rocket className="text-yellow-300" />
              <p className="font-medium">One-click mining for 1 day yields 24 KW</p>
            </div>
            <div className="mt-6 flex items-center gap-6">
              <button
                onClick={() => startMining(1)}
                className="px-5 py-3 rounded-xl bg-yellow-400 text-slate-900 font-semibold hover:bg-yellow-300 transition disabled:opacity-60 disabled:cursor-not-allowed"
                disabled={state.mining.isMining && !canClaim}
              >
                Start 1-Day Mining
              </button>
              <div className="flex items-center gap-2 text-slate-300">
                <Timer size={16} />
                <span className="tabular-nums">{state.mining.isMining ? formatTime(timeLeftMs) : 'Not mining'}</span>
              </div>
            </div>
            <div className="mt-4 text-sm text-slate-300">
              Reward after period: <span className="text-yellow-300 font-semibold">{state.mining.rewardForPeriod} KW</span>
            </div>
          </div>
        </div>
        <div>
          <div className="h-full rounded-2xl bg-slate-900/60 border border-slate-700 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-slate-300">
                <Trophy size={16} className="text-yellow-300" />
                <span>Claim when timer ends</span>
              </div>
              <div className="mt-3 text-3xl font-bold text-yellow-300">{state.mining.rewardForPeriod} KW</div>
            </div>
            <button
              onClick={claimMiningReward}
              disabled={!canClaim}
              className="mt-6 px-4 py-2 rounded-lg bg-emerald-400 text-slate-900 font-semibold hover:bg-emerald-300 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Claim Reward
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MiningPanel;
