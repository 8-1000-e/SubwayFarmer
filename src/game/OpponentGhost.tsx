import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber/native';
import * as THREE from 'three';
import { LANES } from './constants';
import { OpponentState } from './types';

interface OpponentGhostProps {
  opponentState: OpponentState;
  myDistance: number;
}

export function OpponentGhost({ opponentState, myDistance }: OpponentGhostProps) {
  const groupRef = useRef<THREE.Group>(null);
  const targetXRef = useRef(LANES[opponentState.lane] ?? 0);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    targetXRef.current = LANES[opponentState.lane] ?? 0;
    const lerpSpeed = 1 - Math.pow(0.001, delta);
    const prevX = groupRef.current.position.x;
    groupRef.current.position.x += (targetXRef.current - prevX) * lerpSpeed;

    // Z-offset: negative = opponent ahead, positive = opponent behind
    const zOffset = -(opponentState.distance - myDistance);
    groupRef.current.position.z = zOffset;

    const baseY = opponentState.isSliding ? 0.3 : 0;
    groupRef.current.position.y = opponentState.playerY + baseY;

    const targetScaleY = opponentState.isSliding ? 0.4 : 1;
    groupRef.current.scale.y += (targetScaleY - groupRef.current.scale.y) * 0.25;
  });

  return (
    <group ref={groupRef} position={[LANES[1], 0, 0]}>
      {/* Head */}
      <mesh position={[0, 1.65, 0]}>
        <sphereGeometry args={[0.22, 8, 8]} />
        <meshStandardMaterial color="#00e5a0" transparent opacity={0.35} />
      </mesh>

      {/* Torso */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[0.5, 0.65, 0.3]} />
        <meshStandardMaterial color="#00e5a0" transparent opacity={0.35} />
      </mesh>

      {/* Left arm */}
      <mesh position={[-0.35, 1.17, 0]}>
        <boxGeometry args={[0.15, 0.55, 0.15]} />
        <meshStandardMaterial color="#00e5a0" transparent opacity={0.3} />
      </mesh>

      {/* Right arm */}
      <mesh position={[0.35, 1.17, 0]}>
        <boxGeometry args={[0.15, 0.55, 0.15]} />
        <meshStandardMaterial color="#00e5a0" transparent opacity={0.3} />
      </mesh>

      {/* Left leg */}
      <mesh position={[-0.13, 0.4, 0]}>
        <boxGeometry args={[0.18, 0.7, 0.18]} />
        <meshStandardMaterial color="#00e5a0" transparent opacity={0.3} />
      </mesh>

      {/* Right leg */}
      <mesh position={[0.13, 0.4, 0]}>
        <boxGeometry args={[0.18, 0.7, 0.18]} />
        <meshStandardMaterial color="#00e5a0" transparent opacity={0.3} />
      </mesh>
    </group>
  );
}
