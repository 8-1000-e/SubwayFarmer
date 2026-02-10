import React from 'react';
import { TRACK_WIDTH, COLORS } from './constants';

const WALL_X = TRACK_WIDTH / 2 + 1.5;

// --- Low retaining walls (open-air trench, no ceiling) ---

function RetainingWall({ x, z, height }: { x: number; z: number; height: number }) {
  const side = x > 0 ? 1 : -1;
  return (
    <group position={[x, 0, z]}>
      {/* Main concrete wall */}
      <mesh position={[side * 0.4, height / 2, 0]}>
        <boxGeometry args={[0.8, height, 18]} />
        <meshStandardMaterial color={COLORS.tunnelWall} roughness={0.95} />
      </mesh>
      {/* Wall top edge / cap */}
      <mesh position={[side * 0.4, height + 0.05, 0]}>
        <boxGeometry args={[0.9, 0.1, 18]} />
        <meshStandardMaterial color={COLORS.concreteLight} roughness={0.85} />
      </mesh>
      {/* Grime line at base */}
      <mesh position={[side * 0.4, 0.2, 0]}>
        <boxGeometry args={[0.82, 0.4, 18]} />
        <meshStandardMaterial color={COLORS.tunnelDark} roughness={1} />
      </mesh>
    </group>
  );
}

// --- Mushroom clusters (emissive only, no pointLight) ---

function MushroomCluster({
  x,
  z,
  scale = 1,
  color = COLORS.glowViolet,
}: {
  x: number;
  z: number;
  scale?: number;
  color?: string;
}) {
  return (
    <group position={[x, 0, z]} scale={[scale, scale, scale]}>
      {/* Large mushroom */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.06, 0.08, 0.8, 6]} />
        <meshStandardMaterial color="#8a7a6a" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.85, 0]}>
        <sphereGeometry args={[0.25, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
        />
      </mesh>
      {/* Medium mushroom */}
      <mesh position={[0.2, 0.25, 0.1]}>
        <cylinderGeometry args={[0.04, 0.05, 0.5, 6]} />
        <meshStandardMaterial color="#7a6a5a" roughness={0.9} />
      </mesh>
      <mesh position={[0.2, 0.55, 0.1]}>
        <sphereGeometry args={[0.15, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.7}
        />
      </mesh>
      {/* Small mushroom */}
      <mesh position={[-0.15, 0.15, -0.08]}>
        <cylinderGeometry args={[0.03, 0.04, 0.3, 6]} />
        <meshStandardMaterial color="#6a5a4a" roughness={0.9} />
      </mesh>
      <mesh position={[-0.15, 0.32, -0.08]}>
        <sphereGeometry args={[0.1, 8, 6, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.6}
        />
      </mesh>
    </group>
  );
}

// --- Vine (emissive only, no pointLight) ---

function GlowingVine({ x, z, height }: { x: number; z: number; height: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, height / 2, 0]}>
        <cylinderGeometry args={[0.03, 0.02, height, 4]} />
        <meshStandardMaterial
          color={COLORS.vine}
          emissive={COLORS.glowTeal}
          emissiveIntensity={0.5}
        />
      </mesh>
      {Array.from({ length: Math.floor(height / 1.2) }).map((_, i) => (
        <mesh
          key={i}
          position={[0.08 * (i % 2 === 0 ? 1 : -1), 0.6 + i * 1.2, 0.05]}
          rotation={[0, 0, (i % 2 === 0 ? 0.3 : -0.3)]}
        >
          <boxGeometry args={[0.15, 0.08, 0.02]} />
          <meshStandardMaterial
            color={COLORS.vine}
            emissive={COLORS.glowTeal}
            emissiveIntensity={0.4}
          />
        </mesh>
      ))}
    </group>
  );
}

// --- Water patch (simple, cheap) ---

function WaterPatch({ x, z }: { x: number; z: number }) {
  return (
    <mesh position={[x, -0.03, z]} rotation={[-Math.PI / 2, 0, 0]}>
      <circleGeometry args={[0.6, 8]} />
      <meshStandardMaterial
        color="#1a3a3a"
        metalness={0.9}
        roughness={0.05}
        transparent
        opacity={0.5}
      />
    </mesh>
  );
}

// --- Abandoned sign ---

function AbandonedSign({ x, z, side }: { x: number; z: number; side: number }) {
  return (
    <group position={[x, 0, z]}>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 2.4, 4]} />
        <meshStandardMaterial color="#5a5a5a" metalness={0.5} roughness={0.6} />
      </mesh>
      <mesh position={[side * 0.15, 2.0, 0]} rotation={[0, 0, side * 0.15]}>
        <boxGeometry args={[0.8, 0.4, 0.04]} />
        <meshStandardMaterial color={COLORS.concreteLight} roughness={0.8} />
      </mesh>
    </group>
  );
}

// --- Overgrown bush/shrub along wall tops ---

function WallShrub({ x, z }: { x: number; z: number }) {
  return (
    <group position={[x, 3.1, z]}>
      <mesh>
        <sphereGeometry args={[0.5, 6, 5]} />
        <meshStandardMaterial
          color="#2a6a3a"
          emissive={COLORS.glowTealDim}
          emissiveIntensity={0.15}
          roughness={0.95}
        />
      </mesh>
      <mesh position={[0.3, -0.1, 0.2]}>
        <sphereGeometry args={[0.35, 6, 5]} />
        <meshStandardMaterial
          color="#3a7a4a"
          roughness={0.95}
        />
      </mesh>
    </group>
  );
}

// --- Scrolling helper ---

function getScrolledPositions(distance: number, count: number, spacing: number) {
  const baseIndex = Math.floor(distance / spacing);
  const results: { z: number; worldIndex: number }[] = [];
  for (let i = 0; i < count; i++) {
    const worldIndex = baseIndex + i;
    const worldZ = worldIndex * spacing;
    const z = worldZ - distance;
    results.push({ z: -z, worldIndex });
  }
  return results;
}

// --- Main Environment ---

export function Environment({ distance }: { distance: number }) {
  const wallHeight = 3;
  const wallSpacing = 18;

  return (
    <group>
      {/* Ground — dark earth extending beyond the trench */}
      <mesh position={[0, -0.12, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[80, 300]} />
        <meshStandardMaterial color="#1a2a1a" />
      </mesh>

      {/* Retaining walls — low, open air above */}
      {getScrolledPositions(distance, 10, wallSpacing).map(({ z, worldIndex }) => (
        <React.Fragment key={`walls-${worldIndex}`}>
          <RetainingWall x={-WALL_X} z={z} height={wallHeight} />
          <RetainingWall x={WALL_X} z={z} height={wallHeight} />
        </React.Fragment>
      ))}

      {/* Mushroom clusters — at base of walls */}
      {getScrolledPositions(distance, 8, 23).map(({ z, worldIndex }) => {
        const side = worldIndex % 2 === 0 ? -1 : 1;
        const wallBase = side * (WALL_X - 0.3);
        const color = worldIndex % 3 === 0 ? COLORS.glowTeal : COLORS.glowViolet;
        const scale = 0.7 + Math.sin(worldIndex * 4.1) * 0.4;
        return (
          <MushroomCluster
            key={`mush-${worldIndex}`}
            x={wallBase}
            z={z}
            scale={scale}
            color={color}
          />
        );
      })}

      {/* Glowing vines — climbing retaining walls */}
      {getScrolledPositions(distance, 6, 25).map(({ z, worldIndex }) => {
        const side = worldIndex % 2 === 0 ? -1 : 1;
        const wallFace = side * (WALL_X - 0.8);
        const height = 1.5 + Math.sin(worldIndex * 3.7) * 1.0;
        return (
          <GlowingVine
            key={`vine-${worldIndex}`}
            x={wallFace}
            z={z}
            height={height}
          />
        );
      })}

      {/* Shrubs growing over the wall tops */}
      {getScrolledPositions(distance, 6, 28).map(({ z, worldIndex }) => {
        const side = worldIndex % 2 === 0 ? -1 : 1;
        return (
          <WallShrub
            key={`shrub-${worldIndex}`}
            x={side * WALL_X}
            z={z}
          />
        );
      })}

      {/* Water patches on the ground */}
      {getScrolledPositions(distance, 5, 30).map(({ z, worldIndex }) => {
        const x = Math.sin(worldIndex * 7.1) * 3;
        return <WaterPatch key={`water-${worldIndex}`} x={x} z={z} />;
      })}

      {/* Abandoned subway signs */}
      {getScrolledPositions(distance, 3, 50).map(({ z, worldIndex }) => {
        const side = worldIndex % 2 === 0 ? -1 : 1;
        return (
          <AbandonedSign
            key={`sign-${worldIndex}`}
            x={side * (WALL_X - 0.5)}
            z={z}
            side={side}
          />
        );
      })}
    </group>
  );
}
