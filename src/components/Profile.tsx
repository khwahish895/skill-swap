import React from 'react';
import { motion } from 'motion/react';
import { USERS, SKILLS } from '../constants';
import { Star, Shield, Award, Clock, MapPin, Mail, Github, Twitter } from 'lucide-react';

export function Profile() {
  const user = USERS[0]; // Current user
  const userSkills = SKILLS.filter(s => user.skills.includes(s.id));
  const wantedSkills = SKILLS.filter(s => user.wantedSkills.includes(s.id));

  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: 3D Avatar Card */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="glass-card p-8 neon-border sticky top-32">
            <div className="relative mb-8">
              <div className="w-full aspect-square rounded-3xl overflow-hidden border-2 border-white/10 group-hover:border-neon-blue transition-colors">
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 px-6 py-2 bg-neon-blue text-black font-bold rounded-full shadow-[0_0_20px_#00f3ff]">
                {user.level}
              </div>
            </div>

            <div className="text-center mb-8">
              <h1 className="text-3xl font-bold font-display mb-2">{user.name}</h1>
              <div className="flex items-center justify-center gap-4 text-white/40 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span>{user.rating} Rating</span>
                </div>
                <div className="flex items-center gap-1">
                  <Shield className="w-4 h-4 text-neon-cyan" />
                  <span>Verified</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button className="w-full py-4 bg-neon-blue text-black font-bold rounded-2xl hover:scale-105 transition-transform">
                Edit Identity
              </button>
              <div className="flex gap-4">
                <button className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex justify-center">
                  <Github className="w-5 h-5" />
                </button>
                <button className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex justify-center">
                  <Twitter className="w-5 h-5" />
                </button>
                <button className="flex-1 p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors flex justify-center">
                  <Mail className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right: Info Panels */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-2 space-y-8"
        >
          <div className="glass-card p-8 neon-border">
            <h2 className="text-2xl font-bold font-display mb-6 flex items-center gap-2">
              <Award className="w-6 h-6 text-neon-blue" />
              Skill Identity
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <span className="text-xs uppercase tracking-widest text-white/30 mb-4 block">Mastered Skills</span>
                <div className="grid grid-cols-1 gap-4">
                  {userSkills.map(skill => (
                    <div key={skill.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-between group hover:border-neon-blue transition-all">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${skill.color}20`, color: skill.color }}>
                          <Award className="w-5 h-5" />
                        </div>
                        <span className="font-bold">{skill.name}</span>
                      </div>
                      <span className="text-xs text-white/40">Level 10</span>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <span className="text-xs uppercase tracking-widest text-white/30 mb-4 block">Learning Goals</span>
                <div className="grid grid-cols-1 gap-4">
                  {wantedSkills.map(skill => (
                    <div key={skill.id} className="p-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-white/40">
                        <Clock className="w-5 h-5" />
                      </div>
                      <span className="font-bold">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card p-8 neon-border">
            <h2 className="text-2xl font-bold font-display mb-6">Recent Activity</h2>
            <div className="space-y-4">
              {[1, 2, 3].map(i => (
                <div key={i} className="flex items-center justify-between py-4 border-b border-white/5 last:border-0">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-neon-blue">
                      <Repeat className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium">Swapped Coding for Design</p>
                      <p className="text-xs text-white/40">With Sarah Chen • 2 days ago</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 text-yellow-400">
                    <Star className="w-3 h-3 fill-current" />
                    <span className="text-xs font-bold">5.0</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function Repeat(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m17 2 4 4-4 4" />
      <path d="M3 11v-1a4 4 0 0 1 4-4h14" />
      <path d="m7 22-4-4 4-4" />
      <path d="M21 13v1a4 4 0 0 1-4 4H3" />
    </svg>
  );
}
