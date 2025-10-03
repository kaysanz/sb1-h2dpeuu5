import React from 'react';
import { motion } from 'framer-motion';
import { Coins, Zap, TrendingUp } from 'lucide-react';
import { useGame } from '../context/GameContext';

export function MiningInterface() {
  const { state, mineForDay, getCurrentMiningRate, getTotalCoinsPerDay } = useGame();

  const formatCoins = (coins: number) => {
    return coins.toLocaleString('en-US', { maximumFractionDigits: 2 });
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-6 rounded-2xl shadow-2xl border border-purple-500/20">
      {/* Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full mb-4 shadow-lg"
        >
          <Coins className="w-10 h-10 text-white" />
        </motion.div>

        <motion.h1
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-3xl font-bold text-white mb-2"
        >
          KW Coin Miner
        </motion.h1>

        <motion.p
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-purple-200"
        >
          Mine coins and complete tasks to earn rewards
        </motion.p>
      </div>

      {/* Coin Display */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 mb-6 border border-slate-700/50"
      >
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
              <Coins className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Total Coins</h2>
              <p className="text-sm text-slate-400">Your current balance</p>
            </div>
          </div>

          <div className="text-right">
            <div className="text-3xl font-bold text-yellow-400">
              {formatCoins(state.mining.coins)}
            </div>
            <div className="text-sm text-slate-400">
              {formatCoins(state.mining.totalMined)} mined total
            </div>
          </div>
        </div>
      </motion.div>

      {/* Mining Stats */}
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="grid grid-cols-2 gap-4 mb-6"
      >
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center space-x-2 mb-2">
            <TrendingUp className="w-5 h-5 text-green-400" />
            <span className="text-sm font-medium text-slate-300">Mining Rate</span>
          </div>
          <div className="text-2xl font-bold text-green-400">
            {getCurrentMiningRate()}x
          </div>
          <div className="text-xs text-slate-400">
            {formatCoins(getTotalCoinsPerDay())} coins/day
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
          <div className="flex items-center space-x-2 mb-2">
            <Zap className="w-5 h-5 text-blue-400" />
            <span className="text-sm font-medium text-slate-300">Tasks Done</span>
          </div>
          <div className="text-2xl font-bold text-blue-400">
            {state.airdropTasks.filter(task => task.completed).length}/5
          </div>
          <div className="text-xs text-slate-400">
            {state.airdropTasks.filter(task => task.completed).reduce((sum, task) => sum + task.reward, 0)} coins earned
          </div>
        </div>
      </motion.div>

      {/* Mine Button */}
      <motion.button
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={mineForDay}
        className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white font-bold py-4 px-6 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center space-x-3"
      >
        <Coins className="w-6 h-6" />
        <span>Mine for 1 Day (+24 coins)</span>
      </motion.button>

      {/* Last Claim Info */}
      {state.mining.lastClaimTime && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-4 text-center text-sm text-slate-400"
        >
          Last mined: {new Date(state.mining.lastClaimTime).toLocaleTimeString()}
        </motion.div>
      )}
    </div>
  );
}