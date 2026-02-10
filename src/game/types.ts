export interface GameState {
  isPlaying: boolean;
  isGameOver: boolean;
  score: number;
  distance: number;
  coins: number;
  speed: number;
  currentLane: number; // 0, 1, 2
  isJumping: boolean;
  isSliding: boolean;
  playerY: number;
}

export interface ObstacleData {
  id: number;
  lane: number;
  z: number;
  type: 'low' | 'high' | 'full';
  active: boolean;
}

export interface CoinData {
  id: number;
  lane: number;
  z: number;
  collected: boolean;
}

export interface OpponentState {
  distance: number;
  lane: number;
  playerY: number;
  isSliding: boolean;
  isJumping: boolean;
  isGameOver: boolean;
}

export interface RaceResult {
  winner: 'you' | 'opponent' | 'draw';
  yourDistance: number;
  opponentDistance: number;
}

export type SwipeDirection = 'left' | 'right' | 'up' | 'down';

export interface TouchState {
  startX: number;
  startY: number;
  startTime: number;
}
