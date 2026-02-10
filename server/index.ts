import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';

const app = express();
const http = createServer(app);
const io = new Server(http, { cors: { origin: '*' } });

const PORT = Number(process.env.PORT) || 3001;

// --- Types ---

interface PlayerState {
  distance: number;
  lane: number;
  playerY: number;
  isSliding: boolean;
  isJumping: boolean;
  isGameOver: boolean;
}

interface Lobby {
  code: string;
  seed: number;
  hostId: string;
  guestId: string | null;
  players: Set<string>;
  readyPlayers: Set<string>;
  countdownStarted: boolean;
  finalStates: Map<string, PlayerState>;
  createdAt: number;
}

const lobbies = new Map<string, Lobby>();
const playerLobby = new Map<string, string>(); // socketId → lobbyCode

// --- Helpers ---

function generateCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code: string;
  do {
    code = '';
    for (let i = 0; i < 4; i++) code += chars[Math.floor(Math.random() * chars.length)];
  } while (lobbies.has(code));
  return code;
}

function cleanupLobby(code: string) {
  const lobby = lobbies.get(code);
  if (!lobby) return;
  console.log(`[lobby] cleanup ${code}`);
  for (const pid of lobby.players) playerLobby.delete(pid);
  lobbies.delete(code);
}

function resolveRace(lobby: Lobby) {
  const [idA, idB] = [...lobby.finalStates.keys()];
  const stateA = lobby.finalStates.get(idA)!;
  const stateB = lobby.finalStates.get(idB)!;

  for (const pid of lobby.players) {
    const myState = pid === idA ? stateA : stateB;
    const oppState = pid === idA ? stateB : stateA;

    let winner: 'you' | 'opponent' | 'draw';
    if (myState.distance > oppState.distance) winner = 'you';
    else if (myState.distance < oppState.distance) winner = 'opponent';
    else winner = 'draw';

    io.to(pid).emit('race_result', {
      winner,
      yourDistance: myState.distance,
      opponentDistance: oppState.distance,
    });
  }

  console.log(`[race] result: ${stateA.distance.toFixed(0)}m vs ${stateB.distance.toFixed(0)}m`);
  cleanupLobby(lobby.code);
}

// --- Auto-cleanup stale lobbies every 60s ---
setInterval(() => {
  const now = Date.now();
  for (const [code, lobby] of lobbies) {
    if (now - lobby.createdAt > 5 * 60 * 1000) cleanupLobby(code);
  }
}, 60_000);

// --- Socket.IO ---

io.on('connection', (socket) => {
  console.log(`[+] ${socket.id}`);

  socket.on('create_lobby', () => {
    const prev = playerLobby.get(socket.id);
    if (prev) cleanupLobby(prev);

    const code = generateCode();
    const seed = Math.floor(Math.random() * 2147483647);
    const lobby: Lobby = {
      code,
      seed,
      hostId: socket.id,
      guestId: null,
      players: new Set([socket.id]),
      readyPlayers: new Set(),
      countdownStarted: false,
      finalStates: new Map(),
      createdAt: Date.now(),
    };
    lobbies.set(code, lobby);
    playerLobby.set(socket.id, code);
    console.log(`[lobby] created ${code} by ${socket.id}`);
    socket.emit('lobby_created', { code });
  });

  socket.on('join_lobby', ({ code }: { code: string }) => {
    const upper = code.toUpperCase().trim();
    const lobby = lobbies.get(upper);
    console.log(`[lobby] join attempt ${upper} by ${socket.id} — exists=${!!lobby}`);

    if (!lobby) return socket.emit('lobby_error', { message: 'Lobby not found' });
    if (lobby.players.size >= 2) return socket.emit('lobby_error', { message: 'Lobby is full' });
    if (lobby.players.has(socket.id)) return socket.emit('lobby_error', { message: 'Already in lobby' });

    const prev = playerLobby.get(socket.id);
    if (prev) cleanupLobby(prev);

    lobby.guestId = socket.id;
    lobby.players.add(socket.id);
    playerLobby.set(socket.id, upper);

    console.log(`[lobby] ${upper} now has ${lobby.players.size} players`);
    for (const pid of lobby.players) {
      io.to(pid).emit('lobby_ready', { seed: lobby.seed, isHost: pid === lobby.hostId });
    }
  });

  socket.on('player_ready', () => {
    const code = playerLobby.get(socket.id);
    if (!code) { console.log(`[ready] ${socket.id} — no lobby found`); return; }
    const lobby = lobbies.get(code);
    if (!lobby) { console.log(`[ready] ${socket.id} — lobby ${code} gone`); return; }

    if (lobby.readyPlayers.has(socket.id)) return;
    lobby.readyPlayers.add(socket.id);
    console.log(`[ready] ${socket.id} in ${code} — ${lobby.readyPlayers.size}/${lobby.players.size}`);

    if (lobby.readyPlayers.size >= 2 && !lobby.countdownStarted) {
      lobby.countdownStarted = true;
      console.log(`[race] countdown start for ${code}`);
      let count = 3;
      const interval = setInterval(() => {
        for (const pid of lobby.players) io.to(pid).emit('race_countdown', { count });
        count--;
        if (count < 0) {
          clearInterval(interval);
          console.log(`[race] GO for ${code}`);
          for (const pid of lobby.players) io.to(pid).emit('race_start', {});
        }
      }, 1000);
    }
  });

  socket.on('player_state', (data: PlayerState) => {
    const code = playerLobby.get(socket.id);
    if (!code) return;
    const lobby = lobbies.get(code);
    if (!lobby) return;

    for (const pid of lobby.players) {
      if (pid !== socket.id) io.to(pid).emit('opponent_state', data);
    }

    if (data.isGameOver) {
      lobby.finalStates.set(socket.id, data);
      console.log(`[race] ${socket.id} died at ${data.distance.toFixed(0)}m — ${lobby.finalStates.size}/2 done`);
      if (lobby.finalStates.size === 2) {
        resolveRace(lobby);
      }
    }
  });

  socket.on('disconnect', () => {
    console.log(`[-] ${socket.id}`);
    const code = playerLobby.get(socket.id);
    if (!code) return;
    const lobby = lobbies.get(code);
    if (!lobby) return;

    for (const pid of lobby.players) {
      if (pid !== socket.id) io.to(pid).emit('opponent_disconnected', {});
    }
    cleanupLobby(code);
  });
});

app.get('/health', (_req, res) => res.json({ ok: true }));

http.listen(PORT, () => {
  console.log(`SubwayFarmer server listening on :${PORT}`);
});
