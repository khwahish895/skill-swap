import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Line, Sphere, Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { USERS, SKILLS } from '../constants';

function NetworkNode({ position, user, color }: { position: [number, number, number], user: any, color: string }) {
  const meshRef = useRef<THREE.Mesh>(null!);
  
  return (
    <group position={position}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
        <Sphere ref={meshRef} args={[0.3, 32, 32]}>
          <meshStandardMaterial 
            color={color} 
            emissive={color} 
            emissiveIntensity={2} 
          />
        </Sphere>
        <Text
          position={[0, -0.6, 0]}
          fontSize={0.2}
          color="white"
          font="https://fonts.gstatic.com/s/spacegrotesk/v15/V8mQoQDjQSkFtoMM3T6r8E7mF71Q-g.woff"
        >
          {user.name}
        </Text>
      </Float>
    </group>
  );
}

function Connections() {
  const connections = useMemo(() => {
    const lines = [];
    const positions = USERS.map((_, i) => {
      const angle = (i / USERS.length) * Math.PI * 2;
      return [Math.cos(angle) * 5, Math.sin(angle) * 5, 0] as [number, number, number];
    });

    for (let i = 0; i < positions.length; i++) {
      for (let j = i + 1; j < positions.length; j++) {
        if (Math.random() > 0.3) {
          lines.push({
            start: positions[i],
            end: positions[j],
            color: Math.random() > 0.5 ? '#00f3ff' : '#bc13fe'
          });
        }
      }
    }
    return { positions, lines };
  }, []);

  return (
    <group>
      {connections.lines.map((line, i) => (
        <Line
          key={i}
          points={[line.start, line.end]}
          color={line.color}
          lineWidth={1}
          transparent
          opacity={0.3}
        />
      ))}
      {USERS.map((user, i) => {
        const skill = SKILLS.find(s => user.skills.includes(s.id));
        return (
          <NetworkNode 
            key={user.id} 
            position={connections.positions[i]} 
            user={user} 
            color={skill?.color || '#ffffff'} 
          />
        );
      })}
    </group>
  );
}

export function VisualizationGraph() {
  return (
    <section className="py-24 px-4">
      <div className="max-w-7xl mx-auto mb-12 text-center">
        <h2 className="text-4xl font-bold font-display mb-4">The Skill Network</h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Explore the real-time connections between users and skills across the globe.
        </p>
      </div>
      
      <div className="h-[600px] w-full glass-card neon-border overflow-hidden relative">
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          <Connections />
        </Canvas>
        
        <div className="absolute bottom-6 left-6 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-neon-blue shadow-[0_0_10px_#00f3ff]" />
            <span className="text-xs text-white/60">Active Swaps</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-neon-purple shadow-[0_0_10px_#bc13fe]" />
            <span className="text-xs text-white/60">Completed Swaps</span>
          </div>
        </div>
      </div>
    </section>
  );
}
