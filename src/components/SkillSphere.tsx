import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, MeshDistortMaterial, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import { Skill } from '../types';

interface SkillSphereProps {
  skill: Skill;
  position: [number, number, number];
}

export function SkillSphere({ skill, position }: SkillSphereProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = time * 0.5;
      meshRef.current.rotation.z = time * 0.3;
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <group position={position}>
        <Sphere
          ref={meshRef}
          args={[1, 64, 64]}
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        >
          <MeshDistortMaterial
            color={skill.color}
            speed={hovered ? 5 : 2}
            distort={hovered ? 0.4 : 0.2}
            radius={1}
            emissive={skill.color}
            emissiveIntensity={hovered ? 2 : 0.5}
          />
        </Sphere>
        <Text
          position={[0, -1.5, 0]}
          fontSize={0.3}
          color="white"
          font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mQoQDjQSkFtoMM3T6r8E7mF71Q-g.woff"
        >
          {skill.name}
        </Text>
      </group>
    </Float>
  );
}
