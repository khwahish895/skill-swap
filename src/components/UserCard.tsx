import React, { useState } from 'react';
import { motion } from 'motion/react';
import { User, Skill } from '../types';
import { SKILLS } from '../constants';
import { Star, Zap, Clock, MapPin, BadgeCheck, CheckCircle } from 'lucide-react';
import { cn } from '../lib/utils';

interface UserCardProps {
  user: User;
  index: number;
}

export function UserCard({ user, index }: UserCardProps) {
  const [requested, setRequested] = useState(false);
  const userSkills = SKILLS.filter(s => user.skills.includes(s.id));
  const wantedSkills = SKILLS.filter(s => user.wantedSkills.includes(s.id));

  const handleRequest = () => {
    setRequested(true);
    setTimeout(() => setRequested(false), 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
      className="group relative"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-neon-blue/20 to-neon-purple/20 rounded-[32px] blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative glass-card p-6 h-full flex flex-col neon-border overflow-hidden">
        <div className="flex items-start justify-between mb-6">
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-white/10 group-hover:border-neon-blue transition-colors">
              <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
            </div>
            <div className="absolute -bottom-2 -right-2 bg-neon-blue text-black p-1 rounded-lg">
              <BadgeCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-yellow-400 font-bold">
              <Star className="w-4 h-4 fill-current" />
              <span>{user.rating}</span>
            </div>
            <span className="text-xs text-white/40 uppercase tracking-wider">{user.level}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold mb-1 group-hover:text-neon-blue transition-colors">{user.name}</h3>
        <div className="flex items-center gap-2 text-white/40 text-sm mb-6">
          <Clock className="w-4 h-4" />
          <span>{user.availability}</span>
        </div>

        <div className="space-y-4 flex-grow">
          <div>
            <span className="text-[10px] uppercase tracking-widest text-white/30 mb-2 block">Offers</span>
            <div className="flex flex-wrap gap-2">
              {userSkills.map(skill => (
                <div 
                  key={skill.id}
                  className="px-3 py-1 rounded-full text-xs font-medium border border-white/10 bg-white/5 flex items-center gap-1"
                  style={{ borderColor: `${skill.color}40`, color: skill.color }}
                >
                  <Zap className="w-3 h-3" />
                  {skill.name}
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 py-2">
            <div className="h-px flex-grow bg-white/10" />
            <div className="text-[10px] uppercase tracking-widest text-white/30">Wants</div>
            <div className="h-px flex-grow bg-white/10" />
          </div>

          <div>
            <div className="flex flex-wrap gap-2">
              {wantedSkills.map(skill => (
                <div 
                  key={skill.id}
                  className="px-3 py-1 rounded-full text-xs font-medium border border-white/10 bg-white/5"
                >
                  {skill.name}
                </div>
              ))}
            </div>
          </div>
        </div>

        <button 
          onClick={handleRequest}
          disabled={requested}
          className={cn(
            "mt-8 w-full py-3 rounded-xl border transition-all font-bold text-sm flex items-center justify-center gap-2",
            requested 
              ? "bg-emerald-500/20 border-emerald-500 text-emerald-500" 
              : "bg-white/5 border-white/10 hover:bg-neon-blue hover:text-black hover:border-neon-blue"
          )}
        >
          {requested ? (
            <>
              <CheckCircle className="w-4 h-4" />
              Request Sent
            </>
          ) : (
            "Request Swap"
          )}
        </button>
      </div>
    </motion.div>
  );
}
