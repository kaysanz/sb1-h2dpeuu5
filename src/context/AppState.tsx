import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

type MiningSession = {
  isMining: boolean;
  startTimeMs: number | null;
  endTimeMs: number | null;
  rewardForPeriod: number; // coins awarded when session completes (already includes boost)
  hasClaimed: boolean;
};

type TaskStatus = 'pending' | 'opened' | 'verified' | 'completed';

export type Task = {
  id: string;
  title: string;
  description?: string;
  href?: string;
  reward: number;
  status: TaskStatus;
};

type AppState = {
  coinBalance: number;
  boostMultiplier: number; // 1x, 2x, ...
  mining: MiningSession;
  tasks: Task[];
};

type AppContextValue = {
  state: AppState;
  startMining: (days?: number) => void;
  claimMiningReward: () => void;
  setBoostMultiplier: (multiplier: number) => void;
  openTaskLink: (taskId: string) => void;
  verifyTask: (taskId: string) => void;
  completeTask: (taskId: string) => void;
  resetAll: () => void;
};

const STORAGE_KEY = 'kwcoin_app_state_v1';

const DEFAULT_TASKS: Task[] = [
  {
    id: 'connect-twitter',
    title: 'Connect with Twitter',
    description: 'Connect your Twitter account',
    reward: 50,
    status: 'pending',
  },
  {
    id: 'follow-twitter',
    title: 'Follow KW on X',
    href: 'https://x.com/KWcoin3?t=x7PRxSqP7kl2M9nLBxLsLA&s=09',
    reward: 50,
    status: 'pending',
  },
  {
    id: 'subscribe-youtube',
    title: 'Subscribe on YouTube',
    href: 'https://youtube.com/@thysanz?si=AiIUvBu5LjXQWJJT',
    reward: 50,
    status: 'pending',
  },
  {
    id: 'like-video',
    title: 'Like the YouTube Short',
    href: 'https://youtube.com/shorts/F1wN6VALriU?si=ZIt3JfafS1AMWTmN',
    reward: 50,
    status: 'pending',
  },
  {
    id: 'watch-video-30s',
    title: 'Watch video for 30s',
    href: 'https://youtube.com/shorts/F1wN6VALriU?si=ZIt3JfafS1AMWTmN',
    reward: 50,
    status: 'pending',
  },
];

const oneDayMs = 24 * 60 * 60 * 1000;

const defaultState: AppState = {
  coinBalance: 0,
  boostMultiplier: 1,
  mining: {
    isMining: false,
    startTimeMs: null,
    endTimeMs: null,
    rewardForPeriod: 0,
    hasClaimed: false,
  },
  tasks: DEFAULT_TASKS,
};

const AppStateContext = createContext<AppContextValue | undefined>(undefined);

function loadState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed: AppState = JSON.parse(raw);
    // Defensive defaults for schema evolution
    return {
      ...defaultState,
      ...parsed,
      mining: { ...defaultState.mining, ...parsed.mining },
      tasks: parsed.tasks?.length ? parsed.tasks : DEFAULT_TASKS,
    };
  } catch {
    return defaultState;
  }
}

function saveState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<AppState>(() => loadState());

  useEffect(() => {
    saveState(state);
  }, [state]);

  const startMining = useCallback((days: number = 1) => {
    const start = Date.now();
    const end = start + days * oneDayMs;
    const baseRewardPerDay = 24; // 1 day => 24 coins
    const totalReward = baseRewardPerDay * days * state.boostMultiplier;
    setState(prev => ({
      ...prev,
      mining: {
        isMining: true,
        startTimeMs: start,
        endTimeMs: end,
        rewardForPeriod: totalReward,
        hasClaimed: false,
      },
    }));
  }, [state.boostMultiplier]);

  const claimMiningReward = useCallback(() => {
    setState(prev => {
      if (!prev.mining.isMining || prev.mining.hasClaimed) return prev;
      const now = Date.now();
      const canClaim = prev.mining.endTimeMs !== null && now >= prev.mining.endTimeMs;
      if (!canClaim) return prev;
      return {
        ...prev,
        coinBalance: prev.coinBalance + prev.mining.rewardForPeriod,
        mining: {
          ...prev.mining,
          isMining: false,
          hasClaimed: true,
        },
      };
    });
  }, []);

  const setBoostMultiplier = useCallback((multiplier: number) => {
    setState(prev => ({ ...prev, boostMultiplier: multiplier }));
  }, []);

  const modifyTask = useCallback((taskId: string, mutate: (t: Task) => Task) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t => (t.id === taskId ? mutate(t) : t)),
    }));
  }, []);

  const openTaskLink = useCallback((taskId: string) => {
    modifyTask(taskId, t => ({ ...t, status: t.status === 'pending' ? 'opened' : t.status }));
  }, [modifyTask]);

  const verifyTask = useCallback((taskId: string) => {
    modifyTask(taskId, t => ({ ...t, status: t.status === 'opened' ? 'verified' : t.status }));
  }, [modifyTask]);

  const completeTask = useCallback((taskId: string) => {
    setState(prev => {
      const task = prev.tasks.find(t => t.id === taskId);
      if (!task || task.status === 'completed') return prev;
      const newTasks = prev.tasks.map(t => (t.id === taskId ? { ...t, status: 'completed' } : t));
      return { ...prev, coinBalance: prev.coinBalance + (task?.reward ?? 0), tasks: newTasks };
    });
  }, []);

  const resetAll = useCallback(() => setState(defaultState), []);

  const value = useMemo<AppContextValue>(() => ({
    state,
    startMining,
    claimMiningReward,
    setBoostMultiplier,
    openTaskLink,
    verifyTask,
    completeTask,
    resetAll,
  }), [state, startMining, claimMiningReward, setBoostMultiplier, openTaskLink, verifyTask, completeTask, resetAll]);

  return <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>;
};

export function useAppState(): AppContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState must be used within AppStateProvider');
  return ctx;
}
