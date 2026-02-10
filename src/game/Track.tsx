import React from 'react';
import {
  TRACK_SEGMENT_LENGTH,
  TRACK_WIDTH,
  TRACK_SEGMENTS_VISIBLE,
  LANE_WIDTH,
  COLORS,
} from './constants';

interface TrackProps {
  distance: number;
}

function TrackSegment({ z }: { z: number }) {
  return (
    <group position={[0, -0.05, z]}>
      {/* Main track surface — cracked dark concrete */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[TRACK_WIDTH, TRACK_SEGMENT_LENGTH]} />
        <meshStandardMaterial color={COLORS.track} roughness={0.95} />
      </mesh>

      {/* Moss growing between lanes — bioluminescent glow */}
      {[-LANE_WIDTH / 2, LANE_WIDTH / 2].map((x, i) => (
        <group key={i}>
          {Array.from({ length: 4 }).map((_, j) => (
            <mesh
              key={j}
              position={[x, 0.01, -TRACK_SEGMENT_LENGTH / 2 + j * 5 + 1]}
              rotation={[-Math.PI / 2, 0, 0]}
            >
              <planeGeometry args={[0.3, 2.0]} />
              <meshStandardMaterial
                color={COLORS.glowTeal}
                emissive={COLORS.glowTeal}
                emissiveIntensity={0.4}
                transparent
                opacity={0.6}
              />
            </mesh>
          ))}
        </group>
      ))}

      {/* Edge rails — old subway rails, rusted */}
      {[-TRACK_WIDTH / 2 + 0.5, TRACK_WIDTH / 2 - 0.5].map((x, i) => (
        <mesh
          key={`rail-${i}`}
          position={[x, 0.05, 0]}
        >
          <boxGeometry args={[0.1, 0.12, TRACK_SEGMENT_LENGTH]} />
          <meshStandardMaterial color={COLORS.trackRail} metalness={0.6} roughness={0.5} />
        </mesh>
      ))}

      {/* Sleepers / ties — weathered wood */}
      {Array.from({ length: 8 }).map((_, j) => (
        <mesh
          key={`tie-${j}`}
          position={[0, 0.01, -TRACK_SEGMENT_LENGTH / 2 + j * 2.5 + 0.5]}
        >
          <boxGeometry args={[TRACK_WIDTH + 0.5, 0.04, 0.25]} />
          <meshStandardMaterial color={COLORS.trackTie} roughness={1} />
        </mesh>
      ))}

      {/* Center rail — with faint moss glow */}
      <mesh position={[0, 0.03, 0]}>
        <boxGeometry args={[0.06, 0.06, TRACK_SEGMENT_LENGTH]} />
        <meshStandardMaterial
          color={COLORS.trackRail}
          metalness={0.5}
          roughness={0.6}
        />
      </mesh>

      {/* Edge glow strips — bioluminescent moss along rail edges */}
      {[-TRACK_WIDTH / 2 + 0.2, TRACK_WIDTH / 2 - 0.2].map((x, i) => (
        <mesh
          key={`glow-${i}`}
          position={[x, 0.005, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.15, TRACK_SEGMENT_LENGTH]} />
          <meshStandardMaterial
            color={COLORS.glowTeal}
            emissive={COLORS.glowTeal}
            emissiveIntensity={0.3}
            transparent
            opacity={0.35}
          />
        </mesh>
      ))}
    </group>
  );
}

export function Track({ distance }: TrackProps) {
  const baseZ =
    -Math.floor(distance / TRACK_SEGMENT_LENGTH) * TRACK_SEGMENT_LENGTH;

  return (
    <group>
      {Array.from({ length: TRACK_SEGMENTS_VISIBLE }).map((_, i) => {
        const segZ = baseZ - i * TRACK_SEGMENT_LENGTH + distance;
        return <TrackSegment key={i} z={segZ} />;
      })}
    </group>
  );
}
