import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, Youtube, CheckCircle, ExternalLink, Gift } from 'lucide-react';
import { useGame } from '../context/GameContext';

export function AirdropTasks() {
  const { state, completeAirdropTask } = useGame();

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'twitter_connect':
      case 'twitter_follow':
        return <Twitter className="w-5 h-5" />;
      case 'youtube_subscribe':
      case 'youtube_like':
      case 'youtube_watch':
        return <Youtube className="w-5 h-5" />;
      default:
        return <Gift className="w-5 h-5" />;
    }
  };

  const getTaskColor = (type: string) => {
    switch (type) {
      case 'twitter_connect':
      case 'twitter_follow':
        return 'text-blue-400 border-blue-400/20 bg-blue-400/10';
      case 'youtube_subscribe':
      case 'youtube_like':
      case 'youtube_watch':
        return 'text-red-400 border-red-400/20 bg-red-400/10';
      default:
        return 'text-purple-400 border-purple-400/20 bg-purple-400/10';
    }
  };

  const handleTaskClick = (taskId: string, url?: string) => {
    if (url) {
      window.open(url, '_blank');
    }
    // Simulate task completion after a delay (in real app, this would be verified)
    setTimeout(() => {
      completeAirdropTask(taskId);
    }, 1000);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-6 rounded-2xl shadow-2xl border border-blue-500/20">
      <motion.div
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="flex items-center space-x-3 mb-6"
      >
        <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center">
          <Gift className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold text-white">Airdrop Tasks</h2>
          <p className="text-blue-200">Complete tasks to earn 50 coins each</p>
        </div>
      </motion.div>

      <div className="space-y-4">
        {state.airdropTasks.map((task, index) => (
          <motion.div
            key={task.id}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.1 }}
            className={`p-4 rounded-xl border transition-all duration-200 ${
              task.completed
                ? 'bg-green-900/20 border-green-500/30'
                : `bg-slate-800/50 border-slate-700/50 hover:border-slate-600/50 ${getTaskColor(task.type)}`
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center border-2 ${
                  task.completed
                    ? 'bg-green-400/20 border-green-400 text-green-400'
                    : `${getTaskColor(task.type)}`
                }`}>
                  {task.completed ? (
                    <CheckCircle className="w-6 h-6" />
                  ) : (
                    getTaskIcon(task.type)
                  )}
                </div>

                <div className="flex-1">
                  <h3 className={`font-semibold ${task.completed ? 'text-green-400' : 'text-white'}`}>
                    {task.name}
                  </h3>
                  <p className={`text-sm ${task.completed ? 'text-green-300' : 'text-slate-400'}`}>
                    {task.description}
                  </p>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className={`text-sm font-medium ${task.completed ? 'text-green-400' : 'text-yellow-400'}`}>
                      +{task.reward} coins
                    </span>
                    {task.completed && (
                      <span className="text-xs text-green-300 bg-green-400/20 px-2 py-1 rounded-full">
                        Completed
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {!task.completed && (
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => handleTaskClick(task.id, task.url)}
                  className="flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg transition-all duration-200"
                >
                  <span>Complete</span>
                  <ExternalLink className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="mt-6 p-4 bg-slate-800/30 rounded-xl border border-slate-700/50"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-white font-semibold">Total Earned from Tasks</h3>
            <p className="text-slate-400 text-sm">Coins earned from completed airdrop tasks</p>
          </div>
          <div className="text-2xl font-bold text-yellow-400">
            {state.airdropTasks.filter(task => task.completed).reduce((sum, task) => sum + task.reward, 0)}
          </div>
        </div>
      </motion.div>
    </div>
  );
}