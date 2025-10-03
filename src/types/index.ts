export interface MiningState {
  coins: number;
  miningLevel: number;
  isMining: boolean;
  miningStartTime: number | null;
  lastClaimTime: number | null;
  totalMined: number;
}

export interface Boost {
  id: string;
  name: string;
  multiplier: number;
  price: number;
  owned: boolean;
}

export interface AirdropTask {
  id: string;
  name: string;
  description: string;
  reward: number;
  completed: boolean;
  type: 'twitter_connect' | 'twitter_follow' | 'youtube_subscribe' | 'youtube_like' | 'youtube_watch';
  url?: string;
  verificationUrl?: string;
}

export interface GameState {
  mining: MiningState;
  boosts: Boost[];
  airdropTasks: AirdropTask[];
  earlyClaimUnlocked: boolean;
}

export const INITIAL_BOOSTS: Boost[] = [
  { id: '1x', name: '1X Speed', multiplier: 1, price: 1, owned: false },
  { id: '2x', name: '2X Speed', multiplier: 2, price: 2, owned: false },
  { id: '3x', name: '3X Speed', multiplier: 3, price: 3, owned: false },
  { id: '5x', name: '5X Speed', multiplier: 5, price: 5, owned: false },
  { id: '10x', name: '10X Speed', multiplier: 10, price: 10, owned: false },
];

export const INITIAL_AIRDROP_TASKS: AirdropTask[] = [
  {
    id: 'twitter_connect',
    name: 'Connect Twitter',
    description: 'Connect your Twitter account to verify ownership',
    reward: 50,
    completed: false,
    type: 'twitter_connect'
  },
  {
    id: 'twitter_follow',
    name: 'Follow KW Coin',
    description: 'Follow @KWcoin3 on Twitter',
    reward: 50,
    completed: false,
    type: 'twitter_follow',
    url: 'https://x.com/KWcoin3?t=x7PRxSqP7kl2M9nLBxLsLA&s=09'
  },
  {
    id: 'youtube_subscribe',
    name: 'Subscribe to Channel',
    description: 'Subscribe to our YouTube channel',
    reward: 50,
    completed: false,
    type: 'youtube_subscribe',
    url: 'https://youtube.com/@thysanz?si=AiIUvBu5LjXQWJJT'
  },
  {
    id: 'youtube_like',
    name: 'Like Video',
    description: 'Like our promotional video',
    reward: 50,
    completed: false,
    type: 'youtube_like',
    url: 'https://youtube.com/shorts/F1wN6VALriU?si=ZIt3JfafS1AMWTmN'
  },
  {
    id: 'youtube_watch',
    name: 'Watch 30s',
    description: 'Watch video for 30 seconds',
    reward: 50,
    completed: false,
    type: 'youtube_watch',
    url: 'https://youtube.com/shorts/F1wN6VALriU?si=ZIt3JfafS1AMWTmN'
  }
];

export const TON_WALLET_ADDRESS = 'UQCcr64IprZNtklVpLQzt-W1r8jpiiaQVy4kvDPAKCVIs66N';
export const EARLY_CLAIM_PRICE = 0.12;