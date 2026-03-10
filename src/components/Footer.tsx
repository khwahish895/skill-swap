import React from 'react';
import { motion } from 'motion/react';
import { Github, Twitter, Linkedin, Mail, Cpu } from 'lucide-react';

export function Footer() {
  return (
    <footer className="relative py-24 px-4 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-neon-blue/5 to-transparent -z-10" />
      
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 text-2xl font-bold font-display mb-6">
              <Cpu className="w-8 h-8 text-neon-blue" />
              <span>SKILLSWAP</span>
            </div>
            <p className="text-white/40 max-w-sm leading-relaxed">
              Empowering the next generation of creators through decentralized knowledge exchange. Join the revolution of human capital.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/60">Platform</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><a href="#" className="hover:text-neon-blue transition-colors">Marketplace</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">Skill Network</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">Community</a></li>
              <li><a href="#" className="hover:text-neon-blue transition-colors">Governance</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6 uppercase tracking-widest text-xs text-white/60">Connect</h4>
            <div className="flex gap-4">
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-neon-blue hover:text-black transition-all">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-neon-blue hover:text-black transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-white/5 hover:bg-neon-blue hover:text-black transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-white/20 uppercase tracking-widest">
          <p>© 2026 SkillSwap Protocol. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
