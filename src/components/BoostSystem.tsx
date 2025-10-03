import React from 'react';
import { motion } from 'framer-motion';
import { Zap, TrendingUp, CheckCircle, Lock } from 'lucide-react';
import { useGame } from '../context/GameContext';

export function BoostSystem() {
  const { state, purchaseBoost, getCurrentMiningRate } = useGame();

  const canAffordBoost = (price: number) => {
    return state.mining.coins >= price;
  };

  const formatCoins = (coins: number) => {
    return coins.toLocaleString('en-US', { maximumFractionDigits: 2 });
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-green-900 to-slate-900 p-6 rounded-2xl shadow-2xl border border-green-500/20">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center space-x-3 mb-6"
      >
        <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Mining Boosts</h2>
          <p className="text-green-200">Increase your mining speed</p>
        </div>
      </motion.div>

      {/* Current Mining Rate */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 mb-6 border border-slate-700/50"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-white font-semibold">Current Mining Rate</h3>
            <p className="text-slate-400 text-sm">Total multiplier from owned boosts</p>
          </div>
          <div className="text-3xl font-bold text-green-400">
            {getCurrentMiningRate()}x
          </div>
        </div>
      </motion.div>

      {/* Boost Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {state.boosts.map((boost, index) => (
          <motion.div
            key={boost.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className={`p-4 rounded-xl border transition-all duration-200 ${
              boost.owned
                ? 'bg-green-900/20 border-green-500/30'
                : canAffordBoost(boost.price)
                ? 'bg-slate-800/50 border-slate-700/50 hover:border-green-500/50 hover:bg-slate-800/70'
                : 'bg-slate-800/30 border-slate-700/30'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  boost.owned
                    ? 'bg-green-400 text-white'
                    : canAffordBoost(boost.price)
                    ? 'bg-green-400/20 text-green-400 border border-green-400/50'
                    : 'bg-slate-600 text-slate-400'
                }`}>
                  {boost.owned ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : canAffordBoost(boost.price) ? (
                    <Zap className="w-5 h-5" />
                  ) : (
                    <Lock className="w-5 h-5" />
                  )}
                </div>

                <div>
                  <h3 className={`font-semibold ${boost.owned ? 'text-green-400' : canAffordBoost(boost.price) ? 'text-white' : 'text-slate-400'}`}>
                    {boost.name}
                  </h3>
                  <p className={`text-sm ${boost.owned ? 'text-green-300' : canAffordBoost(boost.price) ? 'text-slate-400' : 'text-slate-500'}`}>
                    {boost.multiplier}x mining speed
                  </p>
                </div>
              </div>

              <div className="text-right">
                <div className={`text-xl font-bold ${boost.owned ? 'text-green-400' : canAffordBoost(boost.price) ? 'text-yellow-400' : 'text-slate-400'}`}>
                  {formatCoins(boost.price)}
                </div>
                <div className={`text-xs ${boost.owned ? 'text-green-300' : 'text-slate-400'}`}>
                  coins
                </div>
              </div>
            </div>

            {!boost.owned && (
              <motion.button
                whileHover={canAffordBoost(boost.price) ? { scale: 1.02 } : {}}
                whileTap={canAffordBoost(boost.price) ? { scale: 0.98 } : {}}
                onClick={() => purchaseBoost(boost.id)}
                disabled={!canAffordBoost(boost.price)}
                className={`w-full py-2 px-4 rounded-lg font-medium transition-all duration-200 ${
                  canAffordBoost(boost.price)
                    ? 'bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white'
                    : 'bg-slate-700 text-slate-400 cursor-not-allowed'
                }`}
              >
                {canAffordBoost(boost.price) ? 'Purchase' : 'Insufficient Coins'}
              </motion.button>
            )}

            {boost.owned && (
              <div className="w-full py-2 px-4 bg-green-900/30 text-green-300 rounded-lg font-medium text-center">
                Owned
              </div>
            )}
          </motion.div>
        ))}
      </div>

      {/* Boost Summary */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="p-4 bg-slate-800/30 rounded-xl border border-slate-700/50"
      >
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-white font-semibold">Total Investment</h3>
          <div className="text-lg font-bold text-yellow-400">
            {formatCoins(state.boosts.filter(boost => boost.owned).reduce((sum, boost) => sum + boost.price, 0))}
          </div>
        </div>
        <div className="flex items-center justify-between">
          <p className="text-slate-400 text-sm">Coins spent on boosts</p>
          <div className="text-sm text-slate-400">
            {state.boosts.filter(boost => boost.owned).length} boosts owned
          </div>
        </div>
      </motion.div>
    </div>
  );
}