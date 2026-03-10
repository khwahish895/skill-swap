import React from 'react';
import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { SKILLS } from '../constants';
import { SkillSphere } from './SkillSphere';
import { ArrowRight, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
          <ambientLight intensity={0.5} />
          <pointLight position={[10, 10, 10]} intensity={1} />
          {SKILLS.map((skill, i) => {
            const angle = (i / SKILLS.length) * Math.PI * 2;
            const radius = 6;
            return (
              <SkillSphere
                key={skill.id}
                skill={skill}
                position={[
                  Math.cos(angle) * radius,
                  Math.sin(angle) * radius,
                  (Math.random() - 0.5) * 2
                ]}
              />
            );
          })}
        </Canvas>
      </div>

      <div className="relative z-10 text-center max-w-4xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-neon-blue/10 border border-neon-blue/20 text-neon-blue text-sm font-medium mb-6">
            <Sparkles className="w-4 h-4" />
            <span>The Future of Human Capital</span>
          </div>
          <h1 className="text-6xl md:text-8xl font-bold font-display tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-neon-blue to-neon-purple">
            SKILLSWAP
          </h1>
          <p className="text-xl md:text-2xl text-white/60 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
            Exchange your expertise in a decentralized 3D ecosystem. No currency, just pure growth.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/marketplace" className="group relative px-8 py-4 bg-neon-blue text-black font-bold rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95">
              <span className="relative z-10 flex items-center gap-2">
                Start Skill Swap <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity" />
            </Link>
            <Link to="/marketplace" className="px-8 py-4 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-full transition-all hover:scale-105 active:scale-95">
              Explore Skills
            </Link>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-xs uppercase tracking-widest text-white/40">Scroll to Explore</span>
        <div className="w-px h-12 bg-gradient-to-b from-neon-blue to-transparent" />
      </motion.div>
    </section>
  );
}
