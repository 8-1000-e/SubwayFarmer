import React, { useCallback, useEffect, useRef } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Canvas } from '@react-three/fiber/native';
import { Scene } from '../game/Scene';
import { useGameState } from '../game/useGameState';
import { useInput } from '../game/useInput';
import { SwipeDirection } from '../game/types';
import { MultiplayerData } from '../multiplayer/useMultiplayer';

interface GameScreenProps {
  onGameOver: (score: number, coins: number, distance: number) => void;
  seed?: number;
  multiplayer?: MultiplayerData;
}

export function GameScreen({ onGameOver, seed, multiplayer }: GameScreenProps) {
  const { state, obstacles, startGame, moveLeft, moveRight, jump, slide, tick } =
    useGameState(seed);

  const isMultiplayer = !!multiplayer;
  const sendIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const hasStartedRef = useRef(false);

  const handleSwipe = useCallback(
    (dir: SwipeDirection) => {
      switch (dir) {
        case 'left':
          moveLeft();
          break;
        case 'right':
          moveRight();
          break;
        case 'up':
          jump();
          break;
        case 'down':
          slide();
          break;
      }
    },
    [moveLeft, moveRight, jump, slide]
  );

  const { onTouchStart, onTouchEnd } = useInput(handleSwipe);

  // Solo mode: start immediately
  useEffect(() => {
    if (!isMultiplayer) {
      startGame();
    }
  }, [isMultiplayer, startGame]);

  // Multiplayer: send ready ONCE when mounted
  const hasSentReadyRef = useRef(false);
  useEffect(() => {
    if (isMultiplayer && multiplayer && !hasSentReadyRef.current) {
      hasSentReadyRef.current = true;
      multiplayer.sendReady();
    }
  }, [isMultiplayer]);

  // Start game when racing phase begins
  useEffect(() => {
    if (isMultiplayer && multiplayer?.phase === 'racing' && !hasStartedRef.current) {
      hasStartedRef.current = true;
      startGame();
    }
  }, [isMultiplayer, multiplayer?.phase, startGame]);

  // Send state to server every 100ms during multiplayer racing
  useEffect(() => {
    if (!isMultiplayer || !multiplayer) return;

    if (multiplayer.phase === 'racing') {
      sendIntervalRef.current = setInterval(() => {
        multiplayer.sendState({
          distance: state.distance,
          lane: state.currentLane,
          playerY: state.playerY,
          isSliding: state.isSliding,
          isJumping: state.isJumping,
          isGameOver: state.isGameOver,
        });
      }, 100);
    }

    return () => {
      if (sendIntervalRef.current) {
        clearInterval(sendIntervalRef.current);
        sendIntervalRef.current = null;
      }
    };
  }, [isMultiplayer, multiplayer?.phase]);

  // Send final state on game over in multiplayer
  useEffect(() => {
    if (isMultiplayer && multiplayer && state.isGameOver) {
      multiplayer.sendState({
        distance: state.distance,
        lane: state.currentLane,
        playerY: state.playerY,
        isSliding: state.isSliding,
        isJumping: state.isJumping,
        isGameOver: true,
      });
    }
  }, [isMultiplayer, state.isGameOver]);

  // Solo mode: transition to result after delay
  useEffect(() => {
    if (state.isGameOver && !isMultiplayer) {
      const timer = setTimeout(() => {
        onGameOver(state.score, 0, state.distance);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [state.isGameOver, state.score, state.distance, onGameOver, isMultiplayer]);

  // Multiplayer: transition when race_result arrives
  useEffect(() => {
    if (isMultiplayer && multiplayer?.phase === 'finished') {
      const timer = setTimeout(() => {
        onGameOver(state.score, 0, state.distance);
      }, 800);
      return () => clearTimeout(timer);
    }
  }, [isMultiplayer, multiplayer?.phase, state.score, state.distance, onGameOver]);

  const mpPhase = multiplayer?.phase;
  const showCountdown = isMultiplayer && mpPhase === 'countdown';
  const waitingToStart = isMultiplayer && !hasStartedRef.current && mpPhase !== 'countdown';

  return (
    <View
      style={styles.container}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <Canvas
        style={styles.canvas}
        camera={{ fov: 60, near: 0.1, far: 100 }}
        gl={{ antialias: false }}
      >
        <color attach="background" args={['#1a2a30']} />
        <Scene
          state={state}
          obstacles={obstacles}
          tick={tick}
          opponentState={isMultiplayer ? multiplayer?.opponentState : undefined}
        />
      </Canvas>

      {/* HUD */}
      <View style={styles.hud} pointerEvents="none">
        <View style={styles.hudRow}>
          <View style={styles.hudItem}>
            <Text style={styles.hudValue}>{Math.floor(state.distance)}m</Text>
          </View>
          {isMultiplayer && multiplayer?.opponentState && (
            <View style={styles.hudItemOpponent}>
              <Text style={styles.hudValueOpponent}>
                {Math.floor(multiplayer.opponentState.distance)}m
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* Countdown overlay */}
      {showCountdown && multiplayer?.countdownNum != null && (
        <View style={styles.countdownOverlay}>
          <Text style={styles.countdownText}>{multiplayer.countdownNum}</Text>
        </View>
      )}

      {/* Waiting overlay */}
      {waitingToStart && (
        <View style={styles.countdownOverlay}>
          <Text style={styles.waitingText}>Waiting for opponent...</Text>
        </View>
      )}

      {state.isGameOver && !isMultiplayer && (
        <View style={styles.gameOverOverlay}>
          <Text style={styles.gameOverText}>GAME OVER</Text>
        </View>
      )}

      {state.isGameOver && isMultiplayer && mpPhase !== 'finished' && (
        <View style={styles.gameOverOverlay}>
          <Text style={styles.gameOverText}>WAITING FOR OPPONENT...</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a2a30',
  },
  canvas: {
    flex: 1,
  },
  hud: {
    position: 'absolute',
    top: 50,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  hudRow: {
    flexDirection: 'row',
    gap: 12,
  },
  hudItem: {
    backgroundColor: 'rgba(0, 0, 0, 0.35)',
    borderRadius: 8,
    paddingHorizontal: 20,
    paddingVertical: 6,
  },
  hudValue: {
    fontSize: 22,
    color: '#ffffff',
    fontWeight: '800',
    fontFamily: 'Courier',
  },
  hudItemOpponent: {
    backgroundColor: 'rgba(0, 229, 160, 0.2)',
    borderRadius: 8,
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderWidth: 1,
    borderColor: 'rgba(0, 229, 160, 0.3)',
  },
  hudValueOpponent: {
    fontSize: 22,
    color: '#00e5a0',
    fontWeight: '800',
    fontFamily: 'Courier',
  },
  countdownOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  countdownText: {
    fontSize: 96,
    fontWeight: '900',
    color: '#00e5a0',
    textShadowColor: 'rgba(0, 229, 160, 0.5)',
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 30,
  },
  waitingText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#7d8590',
    fontFamily: 'Courier',
    letterSpacing: 2,
  },
  gameOverOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0, 0, 0, 0.4)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  gameOverText: {
    fontSize: 42,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: 6,
  },
});
