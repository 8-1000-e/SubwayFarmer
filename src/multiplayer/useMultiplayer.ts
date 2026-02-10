import { useCallback, useEffect, useRef, useState } from 'react';
import { OpponentState, RaceResult } from '../game/types';
import * as Sock from './socket';

export type MultiplayerPhase =
  | 'idle'
  | 'creating'
  | 'waiting'    // host waiting for guest
  | 'joining'
  | 'ready'      // both in lobby, before player_ready
  | 'countdown'
  | 'racing'
  | 'finished';

export interface MultiplayerData {
  phase: MultiplayerPhase;
  lobbyCode: string | null;
  seed: number | null;
  isHost: boolean;
  countdownNum: number | null;
  opponentState: OpponentState | null;
  raceResult: RaceResult | null;
  error: string | null;
  createLobby: () => void;
  joinLobby: (code: string) => void;
  sendReady: () => void;
  sendState: (data: OpponentState) => void;
  reset: () => void;
}

export function useMultiplayer(): MultiplayerData {
  const [phase, setPhase] = useState<MultiplayerPhase>('idle');
  const [lobbyCode, setLobbyCode] = useState<string | null>(null);
  const [seed, setSeed] = useState<number | null>(null);
  const [isHost, setIsHost] = useState(false);
  const [countdownNum, setCountdownNum] = useState<number | null>(null);
  const [opponentState, setOpponentState] = useState<OpponentState | null>(null);
  const [raceResult, setRaceResult] = useState<RaceResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const socketRef = useRef<ReturnType<typeof Sock.connect> | null>(null);

  const cleanup = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.removeAllListeners();
      socketRef.current.disconnect();
      socketRef.current = null;
    }
  }, []);

  const setupListeners = useCallback((sock: ReturnType<typeof Sock.connect>) => {
    sock.on('connect_error', (err: Error) => {
      console.log('[multiplayer] connect_error:', err.message);
      setError(`Cannot reach server: ${err.message}`);
      setPhase('idle');
    });

    sock.on('disconnect', (reason: string) => {
      if (reason === 'io server disconnect' || reason === 'transport close') {
        console.log('[multiplayer] disconnected:', reason);
      }
    });

    sock.on('lobby_created', (data: { code: string }) => {
      setLobbyCode(data.code);
      setPhase('waiting');
    });

    sock.on('lobby_error', (data: { message: string }) => {
      setError(data.message);
    });

    sock.on('lobby_ready', (data: { seed: number; isHost: boolean }) => {
      setSeed(data.seed);
      setIsHost(data.isHost);
      setPhase('ready');
    });

    sock.on('race_countdown', (data: { count: number }) => {
      setPhase((prev) => {
        // Don't go back to countdown if we're already racing or finished
        if (prev === 'racing' || prev === 'finished') return prev;
        return 'countdown';
      });
      setCountdownNum(data.count);
    });

    sock.on('race_start', () => {
      setCountdownNum(null);
      setPhase('racing');
    });

    sock.on('opponent_state', (data: OpponentState) => {
      setOpponentState(data);
    });

    sock.on('race_result', (data: RaceResult) => {
      setRaceResult(data);
      setPhase('finished');
    });

    sock.on('opponent_disconnected', () => {
      setError('Opponent disconnected');
      setPhase('finished');
    });
  }, []);

  const createLobby = useCallback(() => {
    cleanup();
    setError(null);
    setPhase('creating');
    const sock = Sock.connect();       // autoConnect: false
    socketRef.current = sock;
    setupListeners(sock);               // attach all listeners FIRST
    sock.on('connect', () => {
      console.log('[multiplayer] connected, emitting create_lobby');
      Sock.createLobby();
    });
    sock.connect();                     // NOW connect
  }, [cleanup, setupListeners]);

  const joinLobby = useCallback((code: string) => {
    cleanup();
    setError(null);
    setPhase('joining');
    const sock = Sock.connect();       // autoConnect: false
    socketRef.current = sock;
    setupListeners(sock);               // attach all listeners FIRST
    sock.on('connect', () => {
      console.log('[multiplayer] connected, emitting join_lobby');
      Sock.joinLobby(code);
    });
    sock.connect();                     // NOW connect
  }, [cleanup, setupListeners]);

  const sendReady = useCallback(() => {
    Sock.sendReady();
  }, []);

  const sendState = useCallback((data: OpponentState) => {
    Sock.sendState(data);
  }, []);

  const reset = useCallback(() => {
    cleanup();
    setPhase('idle');
    setLobbyCode(null);
    setSeed(null);
    setIsHost(false);
    setCountdownNum(null);
    setOpponentState(null);
    setRaceResult(null);
    setError(null);
  }, [cleanup]);

  // Cleanup on unmount
  useEffect(() => cleanup, [cleanup]);

  return {
    phase,
    lobbyCode,
    seed,
    isHost,
    countdownNum,
    opponentState,
    raceResult,
    error,
    createLobby,
    joinLobby,
    sendReady,
    sendState,
    reset,
  };
}
