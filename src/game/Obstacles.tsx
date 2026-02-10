import React from 'react';
import { ObstacleData } from './types';
import { LANES, COLORS } from './constants';

interface ObstaclesProps {
  obstacles: ObstacleData[];
  distance: number;
}

function RootBarrier({ x, z }: { x: number; z: number }) {
  // LOW obstacle — overgrown roots and fallen pipe, JUMP over
  return (
    <group position={[x, 0, z]}>
      {/* Tangled root mass */}
      <mesh position={[0, 0.25, 0]}>
        <boxGeometry args={[1.6, 0.5, 0.5]} />
        <meshStandardMaterial color="#4a3520" roughness={0.95} />
      </mesh>
      {/* Root tendrils */}
      <mesh position={[-0.5, 0.15, 0.15]} rotation={[0, 0.3, 0.2]}>
        <cylinderGeometry args={[0.06, 0.04, 0.8, 5]} />
        <meshStandardMaterial color="#5a4530" roughness={0.9} />
      </mesh>
      <mesh position={[0.4, 0.15, -0.1]} rotation={[0, -0.2, -0.15]}>
        <cylinderGeometry args={[0.05, 0.03, 0.7, 5]} />
        <meshStandardMaterial color="#5a4530" roughness={0.9} />
      </mesh>
      {/* Moss growing on roots — glowing */}
      <mesh position={[0, 0.52, 0.1]}>
        <boxGeometry args={[1.0, 0.08, 0.3]} />
        <meshStandardMaterial
          color={COLORS.glowTeal}
          emissive={COLORS.glowTeal}
          emissiveIntensity={0.4}
          transparent
          opacity={0.7}
        />
      </mesh>
      {/* Fallen pipe */}
      <mesh position={[0, 0.45, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.08, 0.08, 1.4, 8]} />
        <meshStandardMaterial color="#5a5550" metalness={0.5} roughness={0.6} />
      </mesh>
      {/* Jump indicator — teal arrow up */}
      <mesh position={[0, 1.1, 0.01]}>
        <coneGeometry args={[0.18, 0.3, 3]} />
        <meshStandardMaterial
          color={COLORS.glowTeal}
          emissive={COLORS.glowTeal}
          emissiveIntensity={0.6}
        />
      </mesh>
    </group>
  );
}

function CollapsedBeam({ x, z }: { x: number; z: number }) {
  // HIGH obstacle — collapsed tunnel beam + hanging cables, SLIDE under
  return (
    <group position={[x, 0, z]}>
      {/* Left support — cracked concrete pillar */}
      <mesh position={[-0.9, 1.2, 0]}>
        <boxGeometry args={[0.2, 2.4, 0.2]} />
        <meshStandardMaterial color={COLORS.concrete} roughness={0.95} />
      </mesh>
      {/* Right support */}
      <mesh position={[0.9, 1.2, 0]}>
        <boxGeometry args={[0.2, 2.4, 0.2]} />
        <meshStandardMaterial color={COLORS.concrete} roughness={0.95} />
      </mesh>
      {/* Main beam — industrial yellow-brown */}
      <mesh position={[0, 1.6, 0]}>
        <boxGeometry args={[2.0, 0.8, 0.5]} />
        <meshStandardMaterial color={COLORS.cautionYellow} roughness={0.8} />
      </mesh>
      {/* Danger stripes */}
      <mesh position={[0, 1.6, 0.26]}>
        <boxGeometry args={[1.8, 0.6, 0.01]} />
        <meshStandardMaterial color={COLORS.tunnelDark} />
      </mesh>
      {/* Hanging cable bundles */}
      <mesh position={[-0.3, 1.15, 0.15]}>
        <cylinderGeometry args={[0.03, 0.02, 0.5, 4]} />
        <meshStandardMaterial color="#2a2a2a" roughness={0.8} />
      </mesh>
      <mesh position={[0.4, 1.1, -0.1]}>
        <cylinderGeometry args={[0.02, 0.015, 0.6, 4]} />
        <meshStandardMaterial color="#3a3a3a" roughness={0.8} />
      </mesh>
      {/* Slide indicator — amber arrow down */}
      <mesh position={[0, 0.5, 0.01]} rotation={[Math.PI, 0, 0]}>
        <coneGeometry args={[0.18, 0.3, 3]} />
        <meshStandardMaterial
          color={COLORS.seed}
          emissive={COLORS.seed}
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

function SealedDoor({ x, z }: { x: number; z: number }) {
  // FULL obstacle — sealed emergency door / rubble wall, must DODGE
  return (
    <group position={[x, 0, z]}>
      {/* Concrete rubble wall */}
      <mesh position={[0, 1.0, 0]}>
        <boxGeometry args={[1.6, 2.0, 0.6]} />
        <meshStandardMaterial color={COLORS.concrete} roughness={0.95} />
      </mesh>
      {/* Red emergency frame */}
      <mesh position={[0, 1.0, 0.31]}>
        <boxGeometry args={[1.5, 1.9, 0.01]} />
        <meshStandardMaterial color={COLORS.dangerRed} roughness={0.8} />
      </mesh>
      {/* X pattern — blocked passage */}
      <mesh position={[-0.3, 1.0, 0.32]} rotation={[0, 0, 0.7]}>
        <boxGeometry args={[0.1, 1.2, 0.01]} />
        <meshStandardMaterial
          color={COLORS.dangerRed}
          emissive={COLORS.dangerRed}
          emissiveIntensity={0.3}
        />
      </mesh>
      <mesh position={[0.3, 1.0, 0.32]} rotation={[0, 0, -0.7]}>
        <boxGeometry args={[0.1, 1.2, 0.01]} />
        <meshStandardMaterial
          color={COLORS.dangerRed}
          emissive={COLORS.dangerRed}
          emissiveIntensity={0.3}
        />
      </mesh>
      {/* Top rubble accent */}
      <mesh position={[0, 2.05, 0]}>
        <boxGeometry args={[1.7, 0.12, 0.7]} />
        <meshStandardMaterial color={COLORS.tunnelWall} roughness={1} />
      </mesh>
      {/* Vine growing over the rubble */}
      <mesh position={[0.6, 1.5, 0.35]}>
        <cylinderGeometry args={[0.02, 0.015, 1.0, 4]} />
        <meshStandardMaterial
          color={COLORS.vine}
          emissive={COLORS.glowTeal}
          emissiveIntensity={0.15}
        />
      </mesh>
    </group>
  );
}

function Obstacle({ data, distance }: { data: ObstacleData; distance: number }) {
  if (!data.active) return null;

  const x = LANES[data.lane];
  const worldZ = data.z + distance;

  if (worldZ > 5 || worldZ < -80) return null;

  switch (data.type) {
    case 'low':
      return <RootBarrier x={x} z={worldZ} />;
    case 'high':
      return <CollapsedBeam x={x} z={worldZ} />;
    case 'full':
    default:
      return <SealedDoor x={x} z={worldZ} />;
  }
}

export function Obstacles({ obstacles, distance }: ObstaclesProps) {
  return (
    <group>
      {obstacles.map((obs) => (
        <Obstacle key={obs.id} data={obs} distance={distance} />
      ))}
    </group>
  );
}
