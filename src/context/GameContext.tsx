import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { GameState, INITIAL_BOOSTS, INITIAL_AIRDROP_TASKS, Boost, AirdropTask } from '../types';

interface GameContextType {
  state: GameState;
  mineForDay: () => void;
  purchaseBoost: (boostId: string) => void;
  completeAirdropTask: (taskId: string) => void;
  claimEarlyAccess: () => void;
  getCurrentMiningRate: () => number;
  getTotalCoinsPerDay: () => number;
}

type GameAction =
  | { type: 'MINE_FOR_DAY' }
  | { type: 'PURCHASE_BOOST'; payload: string }
  | { type: 'COMPLETE_AIRDROP_TASK'; payload: string }
  | { type: 'CLAIM_EARLY_ACCESS' }
  | { type: 'LOAD_STATE'; payload: GameState };

const initialState: GameState = {
  mining: {
    coins: 0,
    miningLevel: 0,
    isMining: false,
    miningStartTime: null,
    lastClaimTime: null,
    totalMined: 0,
  },
  boosts: INITIAL_BOOSTS,
  airdropTasks: INITIAL_AIRDROP_TASKS,
  earlyClaimUnlocked: false,
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'MINE_FOR_DAY':
      const now = Date.now();
      const coinsToAdd = 24; // 24 coins per day
      return {
        ...state,
        mining: {
          ...state.mining,
          coins: state.mining.coins + coinsToAdd,
          totalMined: state.mining.totalMined + coinsToAdd,
          lastClaimTime: now,
        },
      };

    case 'PURCHASE_BOOST':
      return {
        ...state,
        boosts: state.boosts.map(boost =>
          boost.id === action.payload
            ? { ...boost, owned: true }
            : boost
        ),
        mining: {
          ...state.mining,
          coins: Math.max(0, state.mining.coins - state.boosts.find(b => b.id === action.payload)!.price),
        },
      };

    case 'COMPLETE_AIRDROP_TASK':
      return {
        ...state,
        airdropTasks: state.airdropTasks.map(task =>
          task.id === action.payload
            ? { ...task, completed: true }
            : task
        ),
        mining: {
          ...state.mining,
          coins: state.mining.coins + state.airdropTasks.find(t => t.id === action.payload)!.reward,
        },
      };

    case 'CLAIM_EARLY_ACCESS':
      return {
        ...state,
        earlyClaimUnlocked: true,
        mining: {
          ...state.mining,
          coins: Math.max(0, state.mining.coins - 0.12),
        },
      };

    case 'LOAD_STATE':
      return action.payload;

    default:
      return state;
  }
}

const GameContext = createContext<GameContextType | undefined>(undefined);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Load state from localStorage on mount
  useEffect(() => {
    const savedState = localStorage.getItem('kw-coin-game-state');
    if (savedState) {
      try {
        const parsedState = JSON.parse(savedState);
        dispatch({ type: 'LOAD_STATE', payload: parsedState });
      } catch (error) {
        console.error('Failed to load saved state:', error);
      }
    }
  }, []);

  // Save state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('kw-coin-game-state', JSON.stringify(state));
  }, [state]);

  const mineForDay = () => {
    dispatch({ type: 'MINE_FOR_DAY' });
  };

  const purchaseBoost = (boostId: string) => {
    const boost = state.boosts.find(b => b.id === boostId);
    if (boost && !boost.owned && state.mining.coins >= boost.price) {
      dispatch({ type: 'PURCHASE_BOOST', payload: boostId });
    }
  };

  const completeAirdropTask = (taskId: string) => {
    const task = state.airdropTasks.find(t => t.id === taskId);
    if (task && !task.completed) {
      dispatch({ type: 'COMPLETE_AIRDROP_TASK', payload: taskId });
    }
  };

  const claimEarlyAccess = () => {
    if (!state.earlyClaimUnlocked && state.mining.coins >= 0.12) {
      dispatch({ type: 'CLAIM_EARLY_ACCESS' });
    }
  };

  const getCurrentMiningRate = () => {
    const ownedBoosts = state.boosts.filter(boost => boost.owned);
    const totalMultiplier = ownedBoosts.reduce((sum, boost) => sum + boost.multiplier, 0);
    return totalMultiplier;
  };

  const getTotalCoinsPerDay = () => {
    return 24 * getCurrentMiningRate();
  };

  return (
    <GameContext.Provider value={{
      state,
      mineForDay,
      purchaseBoost,
      completeAirdropTask,
      claimEarlyAccess,
      getCurrentMiningRate,
      getTotalCoinsPerDay,
    }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (context === undefined) {
    throw new Error('useGame must be used within a GameProvider');
  }
  return context;
}