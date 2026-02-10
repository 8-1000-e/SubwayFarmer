import { io, Socket } from 'socket.io-client';
import { OpponentState, RaceResult } from '../game/types';

// ====== CHANGE THIS to your computer's local IP ======
// Run `ipconfig getifaddr en0` in terminal to find it.
// Both devices must be on the same WiFi network.
const SERVER_IP = '192.168.0.251';
const SERVER_PORT = 3001;
// =====================================================

const SERVER_URL = `http://${SERVER_IP}:${SERVER_PORT}`;

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(SERVER_URL, { autoConnect: false });
  }
  return socket;
}

export function connect(url?: string) {
  if (socket) socket.disconnect();
  const target = url ?? SERVER_URL;
  console.log(`[socket] connecting to ${target}`);
  socket = io(target, {
    autoConnect: false,   // DON'T auto-connect — let caller attach listeners first, then call socket.connect()
    timeout: 5000,
    reconnectionAttempts: 3,
    transports: ['websocket'],
  });
  return socket;
}

export function disconnect() {
  socket?.disconnect();
  socket = null;
}

export function createLobby() {
  getSocket().emit('create_lobby');
}

export function joinLobby(code: string) {
  getSocket().emit('join_lobby', { code });
}

export function sendReady() {
  getSocket().emit('player_ready');
}

export function sendState(data: OpponentState) {
  getSocket().emit('player_state', data);
}

// Type-safe event listener helpers
export interface ServerEvents {
  lobby_created: (data: { code: string }) => void;
  lobby_joined: (data: { seed: number }) => void;
  lobby_error: (data: { message: string }) => void;
  lobby_ready: (data: { seed: number; isHost: boolean }) => void;
  race_countdown: (data: { count: number }) => void;
  race_start: (data: Record<string, never>) => void;
  opponent_state: (data: OpponentState) => void;
  race_result: (data: RaceResult) => void;
  opponent_disconnected: (data: Record<string, never>) => void;
}
