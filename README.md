# SubwayFarmer

3D endless runner built with React Native, Expo, and Three.js (R3F). Target platform: Solana Seeker / dApp Store.

## Stack

- **React Native + Expo** (custom dev build)
- **Three.js** via `@react-three/fiber/native`
- **Socket.IO** for real-time multiplayer
- **TypeScript**

## Getting Started

```bash
# Install client dependencies
npm install --legacy-peer-deps

# Install server dependencies
cd server && npm install && cd ..

# Start the game server (required for multiplayer)
cd server && npx ts-node index.ts

# Start the app (separate terminal)
npx expo run:ios
# or
npx expo run:android
```

## Game Modes

### Solo
Tap **SOLO** on the home screen. Swipe to dodge obstacles and survive as long as possible.

### Versus (1v1 Multiplayer)
1. Both players must be on the same WiFi network
2. Start the game server: `cd server && npx ts-node index.ts`
3. Update `SERVER_IP` in `src/multiplayer/socket.ts` to your machine's local IP
4. Player 1: **VERSUS** → **CREATE LOBBY** → share the 4-letter code
5. Player 2: **VERSUS** → **JOIN LOBBY** → enter the code
6. Both players get the same procedurally generated track (seeded RNG)
7. Winner = whoever survives the longest

## Controls

- **Swipe left/right** — switch lanes
- **Swipe up** — jump (dodge low obstacles)
- **Swipe down** — slide (dodge high obstacles)

## Project Structure

```
App.tsx                     # Navigation state machine
src/
  game/
    Scene.tsx               # 3D scene (camera, lighting, fog)
    Player.tsx              # Animated player character
    Track.tsx               # Infinite scrolling track
    Obstacles.tsx           # Obstacle rendering
    Environment.tsx         # Scenery (walls, plants, lights)
    OpponentGhost.tsx       # Semi-transparent ghost for multiplayer
    useGameState.ts         # Game loop, physics, collision
    seededRandom.ts         # Deterministic PRNG (mulberry32)
    constants.ts            # Game tuning values
    types.ts                # TypeScript interfaces
    useInput.ts             # Swipe gesture detection
  screens/
    HomeScreen.tsx          # Solo / Versus menu
    LobbyScreen.tsx         # Create / Join lobby
    GameScreen.tsx          # R3F Canvas + HUD
    ResultScreen.tsx        # Score / Win-Lose display
  multiplayer/
    socket.ts               # Socket.IO client singleton
    useMultiplayer.ts       # Multiplayer state machine hook
server/
  index.ts                  # Express + Socket.IO game server
```

## Multiplayer Architecture

```
Mobile Client (RN + Expo)          Game Server (Node.js)
┌─────────────────────┐           ┌─────────────────────┐
│ Seeded PRNG ensures │  Socket.IO│ Lobby management    │
│ identical tracks    │◄─────────►│ State relay (~10Hz) │
│ Ghost shows opponent│  WebSocket│ Race result judge   │
└─────────────────────┘           └─────────────────────┘
```

Both clients generate the same obstacle sequence from a shared seed. Each client sends its player state to the server at 10Hz, which relays it to the opponent. The server determines the winner when both players die.
