import 'react-native-get-random-values';
import { Buffer } from 'buffer';
(globalThis as any).Buffer = Buffer;

import React, { useState, useCallback } from 'react';
import { StatusBar } from 'expo-status-bar';
import { HomeScreen } from './src/screens/HomeScreen';
import { GameScreen } from './src/screens/GameScreen';
import { ResultScreen } from './src/screens/ResultScreen';
import { LobbyScreen } from './src/screens/LobbyScreen';
import { useMultiplayer } from './src/multiplayer/useMultiplayer';

type Screen = 'home' | 'lobby' | 'game' | 'result';

interface GameResult {
  score: number;
  coins: number;
  distance: number;
}

export default function App() {
  const [screen, setScreen] = useState<Screen>('home');
  const [lastResult, setLastResult] = useState<GameResult>({
    score: 0,
    coins: 0,
    distance: 0,
  });
  const [isMultiplayer, setIsMultiplayer] = useState(false);

  const multiplayer = useMultiplayer();

  // Solo play
  const handlePlay = useCallback(() => {
    setIsMultiplayer(false);
    setScreen('game');
  }, []);

  // Versus — go to lobby
  const handleVersus = useCallback(() => {
    setIsMultiplayer(true);
    setScreen('lobby');
  }, []);

  // Lobby ready → game
  // We watch the multiplayer phase to auto-transition from lobby to game
  React.useEffect(() => {
    if (screen === 'lobby' && multiplayer.phase === 'ready') {
      setScreen('game');
    }
  }, [screen, multiplayer.phase]);

  const handleGameOver = useCallback((score: number, coins: number, distance: number) => {
    setLastResult({ score, coins, distance });
    setScreen('result');
  }, []);

  const handleHome = useCallback(() => {
    multiplayer.reset();
    setIsMultiplayer(false);
    setScreen('home');
  }, [multiplayer]);

  // Rematch: solo = restart game, multiplayer = back to lobby (need new lobby)
  const handlePlayAgain = useCallback(() => {
    if (isMultiplayer) {
      multiplayer.reset();
      setScreen('lobby');
    } else {
      setScreen('game');
    }
  }, [isMultiplayer, multiplayer.reset]);

  const handleLobbyBack = useCallback(() => {
    multiplayer.reset();
    setIsMultiplayer(false);
    setScreen('home');
  }, [multiplayer]);

  return (
    <>
      <StatusBar style="light" />
      {screen === 'home' && (
        <HomeScreen onPlay={handlePlay} onVersus={handleVersus} />
      )}
      {screen === 'lobby' && (
        <LobbyScreen multiplayer={multiplayer} onBack={handleLobbyBack} />
      )}
      {screen === 'game' && (
        <GameScreen
          onGameOver={handleGameOver}
          seed={isMultiplayer ? (multiplayer.seed ?? undefined) : undefined}
          multiplayer={isMultiplayer ? multiplayer : undefined}
        />
      )}
      {screen === 'result' && (
        <ResultScreen
          score={lastResult.score}
          coins={lastResult.coins}
          distance={lastResult.distance}
          onPlayAgain={handlePlayAgain}
          onHome={handleHome}
          raceResult={isMultiplayer ? multiplayer.raceResult : undefined}
        />
      )}
    </>
  );
}
