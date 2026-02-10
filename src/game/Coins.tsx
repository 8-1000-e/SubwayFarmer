import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber/native';
import * as THREE from 'three';
import { CoinData } from './types';
import { LANES, COIN_RADIUS, COLORS } from './constants';

interface CoinsProps {
  coins: CoinData[];
  distance: number;
}

function Seed({ data, distance }: { data: CoinData; distance: number }) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      // Slow rotation + gentle floating bob
      meshRef.current.rotation.y += delta * 3;
      meshRef.current.position.y = 1.2 + Math.sin(Date.now() * 0.003 + data.z) * 0.1;
    }
  });

  if (data.collected) return null;

  const x = LANES[data.lane];
  const worldZ = data.z + distance;

  if (worldZ > 5 || worldZ < -80) return null;

  return (
    <group ref={meshRef} position={[x, 1.2, worldZ]}>
      {/* Seed body — organic teardrop shape approximated with sphere */}
      <mesh>
        <sphereGeometry args={[COIN_RADIUS * 0.7, 8, 8]} />
        <meshStandardMaterial
          color={COLORS.seed}
          emissive={COLORS.seed}
          emissiveIntensity={0.8}
          metalness={0.2}
          roughness={0.6}
        />
      </mesh>
      {/* Inner glow core */}
      <mesh>
        <sphereGeometry args={[COIN_RADIUS * 0.4, 8, 8]} />
        <meshStandardMaterial
          color={COLORS.seedGlow}
          emissive={COLORS.seedGlow}
          emissiveIntensity={1.0}
          transparent
          opacity={0.6}
        />
      </mesh>
      {/* Small leaf / sprout on top */}
      <mesh position={[0, COIN_RADIUS * 0.6, 0]} rotation={[0.3, 0, 0.2]}>
        <boxGeometry args={[0.06, 0.15, 0.02]} />
        <meshStandardMaterial
          color={COLORS.vine}
          emissive={COLORS.glowTeal}
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh position={[0.03, COIN_RADIUS * 0.65, 0]} rotation={[-0.2, 0, -0.3]}>
        <boxGeometry args={[0.05, 0.12, 0.02]} />
        <meshStandardMaterial
          color={COLORS.vine}
          emissive={COLORS.glowTeal}
          emissiveIntensity={0.25}
        />
      </mesh>
    </group>
  );
}

export function Coins({ coins, distance }: CoinsProps) {
  return (
    <group>
      {coins.map((coin) => (
        <Seed key={coin.id} data={coin} distance={distance} />
      ))}
    </group>
  );
}
