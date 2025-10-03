import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, Gift, TrendingUp, Unlock, Menu, X } from 'lucide-react';
import { GameProvider } from './context/GameContext';
import { MiningInterface } from './components/MiningInterface';
import { AirdropTasks } from './components/AirdropTasks';
import { BoostSystem } from './components/BoostSystem';
import { EarlyClaim } from './components/EarlyClaim';

type TabType = 'mining' | 'tasks' | 'boosts' | 'early';

function AppContent() {
  const [activeTab, setActiveTab] = useState<TabType>('mining');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const tabs = [
    { id: 'mining' as TabType, name: 'Mining', icon: Coins, color: 'purple' },
    { id: 'tasks' as TabType, name: 'Tasks', icon: Gift, color: 'blue' },
    { id: 'boosts' as TabType, name: 'Boosts', icon: TrendingUp, color: 'green' },
    { id: 'early' as TabType, name: 'Early Access', icon: Unlock, color: 'emerald' },
  ];

  const getTabColor = (tabId: TabType, isActive: boolean) => {
    const tab = tabs.find(t => t.id === tabId);
    if (!tab) return '';

    const colors = {
      purple: isActive ? 'from-purple-600 to-purple-700' : 'from-purple-700/50 to-purple-800/50',
      blue: isActive ? 'from-blue-600 to-blue-700' : 'from-blue-700/50 to-blue-800/50',
      green: isActive ? 'from-green-600 to-green-700' : 'from-green-700/50 to-green-800/50',
      emerald: isActive ? 'from-emerald-600 to-emerald-700' : 'from-emerald-700/50 to-emerald-800/50',
    };

    return colors[tab.color as keyof typeof colors];
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'mining':
        return <MiningInterface />;
      case 'tasks':
        return <AirdropTasks />;
      case 'boosts':
        return <BoostSystem />;
      case 'early':
        return <EarlyClaim />;
      default:
        return <MiningInterface />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-50">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/20 via-transparent to-slate-800/20"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1)_0%,transparent_50%)]"></div>
      </div>

      {/* Header */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative z-10 p-6"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="flex items-center space-x-3"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-xl flex items-center justify-center shadow-lg">
                <Coins className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">KW Coin</h1>
                <p className="text-slate-400 text-sm">Mining & Rewards Platform</p>
              </div>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.nav
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="hidden md:flex items-center space-x-2 bg-slate-800/50 backdrop-blur-sm rounded-xl p-1"
            >
              {tabs.map((tab) => (
                <motion.button
                  key={tab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-200 ${
                    activeTab === tab.id
                      ? `bg-gradient-to-r ${getTabColor(tab.id, true)} text-white shadow-lg`
                      : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  <span className="hidden lg:inline">{tab.name}</span>
                </motion.button>
              ))}
            </motion.nav>

            {/* Mobile Menu Button */}
            <motion.button
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 bg-slate-800/50 backdrop-blur-sm rounded-lg text-white"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </motion.button>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.nav
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="md:hidden mt-4 bg-slate-800/50 backdrop-blur-sm rounded-xl overflow-hidden"
              >
                <div className="p-2 space-y-1">
                  {tabs.map((tab) => (
                    <motion.button
                      key={tab.id}
                      initial={{ x: -20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.1 * tabs.indexOf(tab) }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setIsMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-medium transition-all duration-200 ${
                        activeTab === tab.id
                          ? `bg-gradient-to-r ${getTabColor(tab.id, true)} text-white`
                          : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                      <span>{tab.name}</span>
                    </motion.button>
                  ))}
                </div>
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="relative z-10 p-6">
        <div className="max-w-6xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mb-8"
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="relative z-10 p-6 mt-12"
      >
        <div className="max-w-6xl mx-auto text-center">
          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50">
            <p className="text-slate-400 text-sm">
              KW Coin - A revolutionary mining platform. Mine coins, complete tasks, and unlock premium features.
            </p>
            <div className="mt-4 flex items-center justify-center space-x-6 text-xs text-slate-500">
              <span>© 2024 KW Coin</span>
              <span>•</span>
              <span>Powered by TON Blockchain</span>
              <span>•</span>
              <span>Decentralized Mining</span>
            </div>
          </div>
        </div>
      </motion.footer>
    </div>
  );
}

function App() {
  return (
    <GameProvider>
      <AppContent />
    </GameProvider>
  );
}

export default App;
