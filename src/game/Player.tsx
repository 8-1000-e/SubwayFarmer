import React, { useRef, useEffect } from 'react';
import { useFrame } from '@react-three/fiber/native';
import * as THREE from 'three';
import { LANES, SLIDE_SCALE_Y, COLORS } from './constants';

interface PlayerProps {
  lane: number;
  playerY: number;
  isSliding: boolean;
  isPlaying: boolean;
}

export function Player({ lane, playerY, isSliding, isPlaying }: PlayerProps) {
  const groupRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const timeRef = useRef(0);
  const targetXRef = useRef(LANES[lane]);

  useEffect(() => {
    targetXRef.current = LANES[lane];
  }, [lane]);

  useFrame((_, delta) => {
    if (!groupRef.current) return;

    const prevX = groupRef.current.position.x;
    const targetX = targetXRef.current;

    const lerpSpeed = 1 - Math.pow(0.001, delta);
    groupRef.current.position.x += (targetX - prevX) * lerpSpeed;

    if (Math.abs(targetX - groupRef.current.position.x) < 0.01) {
      groupRef.current.position.x = targetX;
    }

    const velocity = groupRef.current.position.x - prevX;
    const targetLean = -velocity * 2.0;
    const maxLean = 0.3;
    const clampedLean = Math.max(-maxLean, Math.min(maxLean, targetLean));
    groupRef.current.rotation.z += (clampedLean - groupRef.current.rotation.z) * 0.12;

    const baseY = isSliding ? 0.3 : 0;
    groupRef.current.position.y = playerY + baseY;

    const targetScaleY = isSliding ? SLIDE_SCALE_Y : 1;
    groupRef.current.scale.y +=
      (targetScaleY - groupRef.current.scale.y) * 0.25;

    if (isPlaying) {
      timeRef.current += delta * 12;
      const swing = Math.sin(timeRef.current) * 0.6;

      if (leftArmRef.current) leftArmRef.current.rotation.x = swing;
      if (rightArmRef.current) rightArmRef.current.rotation.x = -swing;
      if (leftLegRef.current) leftLegRef.current.rotation.x = -swing;
      if (rightLegRef.current) rightLegRef.current.rotation.x = swing;
    }
  });

  return (
    <group ref={groupRef} position={[LANES[1], 0, 0]}>
      {/* Head */}
      <mesh position={[0, 1.65, 0]}>
        <sphereGeometry args={[0.22, 12, 12]} />
        <meshStandardMaterial color={COLORS.skin} />
      </mesh>

      {/* Orange beanie */}
      <mesh position={[0, 1.78, -0.02]}>
        <sphereGeometry args={[0.24, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
        <meshStandardMaterial color={COLORS.beanie} />
      </mesh>
      {/* Beanie rim */}
      <mesh position={[0, 1.72, 0]}>
        <cylinderGeometry args={[0.25, 0.24, 0.06, 12]} />
        <meshStandardMaterial color="#e07020" />
      </mesh>

      {/* Green hoodie torso */}
      <mesh position={[0, 1.2, 0]}>
        <boxGeometry args={[0.5, 0.65, 0.3]} />
        <meshStandardMaterial color={COLORS.hoodie} />
      </mesh>
      {/* Hood behind head */}
      <mesh position={[0, 1.55, -0.12]}>
        <boxGeometry args={[0.35, 0.3, 0.15]} />
        <meshStandardMaterial color={COLORS.hoodieAccent} />
      </mesh>
      {/* Hoodie front pocket */}
      <mesh position={[0, 1.0, 0.155]}>
        <boxGeometry args={[0.35, 0.2, 0.01]} />
        <meshStandardMaterial color={COLORS.hoodieAccent} />
      </mesh>

      {/* Backpack */}
      <mesh position={[0, 1.15, -0.2]}>
        <boxGeometry args={[0.35, 0.4, 0.18]} />
        <meshStandardMaterial color={COLORS.backpack} />
      </mesh>

      {/* Belt */}
      <mesh position={[0, 0.85, 0]}>
        <boxGeometry args={[0.52, 0.06, 0.32]} />
        <meshStandardMaterial color="#5a4a3a" />
      </mesh>

      {/* Left arm — green sleeve + skin hand */}
      <group ref={leftArmRef} position={[-0.35, 1.35, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[0.15, 0.35, 0.15]} />
          <meshStandardMaterial color={COLORS.hoodie} />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color={COLORS.skin} />
        </mesh>
      </group>

      {/* Right arm */}
      <group ref={rightArmRef} position={[0.35, 1.35, 0]}>
        <mesh position={[0, -0.18, 0]}>
          <boxGeometry args={[0.15, 0.35, 0.15]} />
          <meshStandardMaterial color={COLORS.hoodie} />
        </mesh>
        <mesh position={[0, -0.4, 0]}>
          <sphereGeometry args={[0.08, 8, 8]} />
          <meshStandardMaterial color={COLORS.skin} />
        </mesh>
      </group>

      {/* Left leg — blue jeans + white sneaker */}
      <group ref={leftLegRef} position={[-0.13, 0.75, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <boxGeometry args={[0.18, 0.4, 0.18]} />
          <meshStandardMaterial color={COLORS.jeans} />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <boxGeometry args={[0.16, 0.25, 0.16]} />
          <meshStandardMaterial color={COLORS.jeans} />
        </mesh>
        {/* White sneaker */}
        <mesh position={[0, -0.68, 0.05]}>
          <boxGeometry args={[0.2, 0.12, 0.3]} />
          <meshStandardMaterial color={COLORS.sneakers} />
        </mesh>
        <mesh position={[0, -0.73, 0.05]}>
          <boxGeometry args={[0.22, 0.02, 0.32]} />
          <meshStandardMaterial color={COLORS.sneakerSole} />
        </mesh>
      </group>

      {/* Right leg — blue jeans + white sneaker */}
      <group ref={rightLegRef} position={[0.13, 0.75, 0]}>
        <mesh position={[0, -0.2, 0]}>
          <boxGeometry args={[0.18, 0.4, 0.18]} />
          <meshStandardMaterial color={COLORS.jeans} />
        </mesh>
        <mesh position={[0, -0.5, 0]}>
          <boxGeometry args={[0.16, 0.25, 0.16]} />
          <meshStandardMaterial color={COLORS.jeans} />
        </mesh>
        {/* White sneaker */}
        <mesh position={[0, -0.68, 0.05]}>
          <boxGeometry args={[0.2, 0.12, 0.3]} />
          <meshStandardMaterial color={COLORS.sneakers} />
        </mesh>
        <mesh position={[0, -0.73, 0.05]}>
          <boxGeometry args={[0.22, 0.02, 0.32]} />
          <meshStandardMaterial color={COLORS.sneakerSole} />
        </mesh>
      </group>
    </group>
  );
}
