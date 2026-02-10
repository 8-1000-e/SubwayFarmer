import React from 'react';
import { useFrame } from '@react-three/fiber/native';
import { Player } from './Player';
import { Track } from './Track';
import { Obstacles } from './Obstacles';
import { Environment } from './Environment';
import { OpponentGhost } from './OpponentGhost';
import { CAMERA_OFFSET_Y, CAMERA_OFFSET_Z, CAMERA_LOOK_AHEAD, COLORS } from './constants';
import { GameState, ObstacleData, OpponentState } from './types';

interface SceneProps {
  state: GameState;
  obstacles: React.MutableRefObject<ObstacleData[]>;
  tick: (delta: number) => void;
  opponentState?: OpponentState | null;
}

function GameCamera() {
  useFrame(({ camera }) => {
    camera.position.set(0, CAMERA_OFFSET_Y, CAMERA_OFFSET_Z);
    camera.lookAt(0, 1, -CAMERA_LOOK_AHEAD);
  });
  return null;
}

function GameLoop({ tick }: { tick: (delta: number) => void }) {
  useFrame((_, delta) => {
    const clampedDelta = Math.min(delta, 0.05);
    tick(clampedDelta);
  });
  return null;
}

export function Scene({ state, obstacles, tick, opponentState }: SceneProps) {
  return (
    <>
      {/* Open-air trench lighting — dusk/twilight vibe */}
      <ambientLight intensity={0.6} color="#8a9aaa" />

      {/* Main sun — warm, from above-ahead */}
      <directionalLight
        position={[3, 10, -15]}
        intensity={1.0}
        color={COLORS.warmLight}
      />

      {/* Cool fill from the side */}
      <directionalLight
        position={[-5, 6, 5]}
        intensity={0.35}
        color="#aaccee"
      />

      {/* Hemisphere: twilight sky / dark earth */}
      <hemisphereLight
        args={['#4a6080', '#2a3a2a', 0.5]}
      />

      <GameCamera />

      {state.isPlaying && <GameLoop tick={tick} />}

      <Track distance={state.distance} />
      <Environment distance={state.distance} />

      <Player
        lane={state.currentLane}
        playerY={state.playerY}
        isSliding={state.isSliding}
        isPlaying={state.isPlaying}
      />

      <Obstacles obstacles={obstacles.current} distance={state.distance} />

      {opponentState && (
        <OpponentGhost opponentState={opponentState} myDistance={state.distance} />
      )}

      {/* Soft atmospheric fog — not too dense */}
      <fog attach="fog" args={['#2a3a3a', 40, 90]} />
    </>
  );
}
