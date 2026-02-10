import { useCallback, useRef, useState } from 'react';
import { GameState, ObstacleData } from './types';
import {
  BASE_SPEED,
  DEFAULT_LANE,
  LANE_COUNT,
  OBSTACLE_SPAWN_INTERVAL,
  MAX_SPEED,
  SPEED_INCREMENT,
  LANES,
  JUMP_HEIGHT,
  JUMP_DURATION,
  SLIDE_DURATION,
} from './constants';
import { mulberry32 } from './seededRandom';

const INITIAL_STATE: GameState = {
  isPlaying: false,
  isGameOver: false,
  score: 0,
  distance: 0,
  coins: 0,
  speed: BASE_SPEED,
  currentLane: DEFAULT_LANE,
  isJumping: false,
  isSliding: false,
  playerY: 0,
};

let nextObstacleId = 0;

export function useGameState(seed?: number) {
  const [state, setState] = useState<GameState>({ ...INITIAL_STATE });
  const stateRef = useRef(state);
  stateRef.current = state;

  const obstaclesRef = useRef<ObstacleData[]>([]);
  const jumpTimerRef = useRef(0);
  const slideTimerRef = useRef(0);
  const lastSpawnDistRef = useRef(0);
  const rngRef = useRef<(() => number) | null>(null);

  const startGame = useCallback(() => {
    nextObstacleId = 0;
    obstaclesRef.current = [];
    jumpTimerRef.current = 0;
    slideTimerRef.current = 0;
    lastSpawnDistRef.current = 0;
    rngRef.current = seed != null ? mulberry32(seed) : null;
    setState({ ...INITIAL_STATE, isPlaying: true });
  }, [seed]);

  const endGame = useCallback(() => {
    setState((prev) => ({ ...prev, isPlaying: false, isGameOver: true }));
  }, []);

  const moveLeft = useCallback(() => {
    setState((prev) => {
      if (!prev.isPlaying || prev.currentLane <= 0) return prev;
      return { ...prev, currentLane: prev.currentLane - 1 };
    });
  }, []);

  const moveRight = useCallback(() => {
    setState((prev) => {
      if (!prev.isPlaying || prev.currentLane >= LANE_COUNT - 1) return prev;
      return { ...prev, currentLane: prev.currentLane + 1 };
    });
  }, []);

  const jump = useCallback(() => {
    setState((prev) => {
      if (!prev.isPlaying || prev.isJumping || prev.isSliding) return prev;
      jumpTimerRef.current = JUMP_DURATION;
      return { ...prev, isJumping: true };
    });
  }, []);

  const slide = useCallback(() => {
    setState((prev) => {
      if (!prev.isPlaying || prev.isJumping || prev.isSliding) return prev;
      slideTimerRef.current = SLIDE_DURATION;
      return { ...prev, isSliding: true };
    });
  }, []);

  const tick = useCallback((delta: number) => {
    const s = stateRef.current;
    if (!s.isPlaying) return;

    const newDistance = s.distance + s.speed * delta;
    const newSpeed = Math.min(s.speed + SPEED_INCREMENT * delta, MAX_SPEED);

    // Jump physics
    let newPlayerY = s.playerY;
    let isJumping = s.isJumping;
    if (isJumping) {
      jumpTimerRef.current -= delta;
      if (jumpTimerRef.current <= 0) {
        isJumping = false;
        newPlayerY = 0;
      } else {
        const t = 1 - jumpTimerRef.current / JUMP_DURATION;
        newPlayerY = JUMP_HEIGHT * Math.sin(t * Math.PI);
      }
    }

    // Slide timer
    let isSliding = s.isSliding;
    if (isSliding) {
      slideTimerRef.current -= delta;
      if (slideTimerRef.current <= 0) {
        isSliding = false;
      }
    }

    // Spawn obstacles — difficulty scales with distance
    const rand = rngRef.current ?? Math.random;
    const spawnInterval = Math.max(4, OBSTACLE_SPAWN_INTERVAL - newDistance / 200);
    if (newDistance - lastSpawnDistRef.current > spawnInterval) {
      lastSpawnDistRef.current = newDistance;
      const types: ObstacleData['type'][] = ['low', 'high', 'full'];

      const lane = Math.floor(rand() * LANE_COUNT);
      const type = types[Math.floor(rand() * types.length)];
      obstaclesRef.current.push({
        id: nextObstacleId++,
        lane,
        z: -(newDistance + 60),
        type,
        active: true,
      });

      // Second obstacle — more likely as game progresses
      const doubleChance = Math.min(0.8, 0.4 + newDistance / 500);
      if (rand() < doubleChance) {
        let lane2 = Math.floor(rand() * LANE_COUNT);
        while (lane2 === lane) lane2 = Math.floor(rand() * LANE_COUNT);
        obstaclesRef.current.push({
          id: nextObstacleId++,
          lane: lane2,
          z: -(newDistance + 60),
          type: types[Math.floor(rand() * types.length)],
          active: true,
        });
      }

      // After 300m, occasionally spawn obstacles in quick succession
      if (newDistance > 300 && rand() < 0.3) {
        const burstLane = Math.floor(rand() * LANE_COUNT);
        obstaclesRef.current.push({
          id: nextObstacleId++,
          lane: burstLane,
          z: -(newDistance + 68),
          type: types[Math.floor(rand() * types.length)],
          active: true,
        });
      }
    }

    // Check collisions with obstacles
    const playerX = LANES[s.currentLane];
    let hit = false;

    for (const obs of obstaclesRef.current) {
      if (!obs.active) continue;
      const obsWorldZ = obs.z + newDistance;
      if (Math.abs(obsWorldZ) < 1.2) {
        const obsX = LANES[obs.lane];
        if (Math.abs(playerX - obsX) < 1.5) {
          if (obs.type === 'low' && isJumping) continue;
          if (obs.type === 'high' && isSliding) continue;
          hit = true;
          break;
        }
      }
    }

    // Clean up passed objects
    obstaclesRef.current = obstaclesRef.current.filter(
      (o) => o.z + newDistance < 5
    );

    const newScore = Math.floor(newDistance);

    setState({
      isPlaying: !hit,
      isGameOver: hit,
      score: newScore,
      distance: newDistance,
      coins: 0,
      speed: newSpeed,
      currentLane: s.currentLane,
      isJumping,
      isSliding,
      playerY: newPlayerY,
    });
  }, []);

  return {
    state,
    obstacles: obstaclesRef,
    startGame,
    endGame,
    moveLeft,
    moveRight,
    jump,
    slide,
    tick,
  };
}
