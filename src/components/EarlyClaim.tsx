import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wallet, Unlock, CheckCircle, Copy, ExternalLink } from 'lucide-react';
import { useGame } from '../context/GameContext';
import { TON_WALLET_ADDRESS, EARLY_CLAIM_PRICE } from '../types';

export function EarlyClaim() {
  const { state, claimEarlyAccess } = useGame();
  const [isProcessing, setIsProcessing] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleClaimEarlyAccess = async () => {
    if (state.earlyClaimUnlocked || state.mining.coins < EARLY_CLAIM_PRICE) {
      return;
    }

    setIsProcessing(true);

    // Simulate payment processing
    setTimeout(() => {
      claimEarlyAccess();
      setIsProcessing(false);
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 2000);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(TON_WALLET_ADDRESS);
  };

  if (state.earlyClaimUnlocked) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 p-6 rounded-2xl shadow-2xl border border-emerald-500/30"
      >
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4"
          >
            <CheckCircle className="w-10 h-10 text-white" />
          </motion.div>

          <h2 className="text-2xl font-bold text-white mb-2">Early Access Unlocked!</h2>
          <p className="text-emerald-200 mb-4">
            Congratulations! You now have early access to all premium features.
          </p>

          <div className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
            <h3 className="text-white font-semibold mb-2">Benefits Unlocked:</h3>
            <ul className="text-sm text-slate-300 space-y-1">
              <li>• Priority access to new features</li>
              <li>• Exclusive airdrop opportunities</li>
              <li>• Premium mining bonuses</li>
              <li>• Direct support from the team</li>
            </ul>
          </div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className="bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 p-6 rounded-2xl shadow-2xl border border-emerald-500/20">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center space-x-3 mb-6"
      >
        <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-emerald-600 rounded-full flex items-center justify-center">
          <Unlock className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Early Access</h2>
          <p className="text-emerald-200">Unlock premium features</p>
        </div>
      </motion.div>

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 mb-6 border border-slate-700/50"
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-white font-semibold">Early Access Price</h3>
            <p className="text-slate-400 text-sm">One-time payment for premium access</p>
          </div>
          <div className="text-3xl font-bold text-emerald-400">
            ${EARLY_CLAIM_PRICE}
          </div>
        </div>

        <div className="text-sm text-slate-300 mb-4">
          Send exactly ${EARLY_CLAIM_PRICE} USDT to the TON wallet address below to unlock early access.
        </div>

        <div className="bg-slate-900/50 rounded-lg p-3 border border-slate-700/50">
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm text-slate-300 break-all">
              {TON_WALLET_ADDRESS}
            </span>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={copyToClipboard}
              className="ml-2 p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-colors duration-200"
            >
              <Copy className="w-4 h-4 text-slate-300" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      <div className="space-y-4">
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: state.mining.coins >= EARLY_CLAIM_PRICE ? 1.02 : 1 }}
          whileTap={{ scale: state.mining.coins >= EARLY_CLAIM_PRICE ? 0.98 : 1 }}
          onClick={handleClaimEarlyAccess}
          disabled={state.mining.coins < EARLY_CLAIM_PRICE || isProcessing}
          className={`w-full py-4 px-6 rounded-xl font-bold transition-all duration-200 flex items-center justify-center space-x-3 ${
            state.mining.coins >= EARLY_CLAIM_PRICE && !isProcessing
              ? 'bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800 text-white shadow-lg'
              : 'bg-slate-700 text-slate-400 cursor-not-allowed'
          }`}
        >
          <AnimatePresence mode="wait">
            {isProcessing ? (
              <motion.div
                key="processing"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center space-x-3"
              >
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
                <span>Processing Payment...</span>
              </motion.div>
            ) : (
              <motion.div
                key="default"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="flex items-center space-x-3"
              >
                <Wallet className="w-5 h-5" />
                <span>
                  {state.mining.coins >= EARLY_CLAIM_PRICE
                    ? `Claim Early Access ($${EARLY_CLAIM_PRICE})`
                    : `Need ${EARLY_CLAIM_PRICE - state.mining.coins} more coins`}
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <button className="text-emerald-400 hover:text-emerald-300 text-sm underline">
            Learn more about early access benefits
          </button>
        </motion.div>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute inset-0 bg-emerald-900/90 backdrop-blur-sm rounded-2xl flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              className="text-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
                className="w-16 h-16 bg-emerald-400 rounded-full flex items-center justify-center mx-auto mb-4"
              >
                <CheckCircle className="w-8 h-8 text-white" />
              </motion.div>
              <h3 className="text-xl font-bold text-white mb-2">Payment Successful!</h3>
              <p className="text-emerald-200">Early access unlocked!</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}