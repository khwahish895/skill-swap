import React from 'react';
import { motion } from 'motion/react';
import { Cpu, Menu, User } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export function Navbar() {
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 z-50 px-4 py-6"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-3 glass-card neon-border">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold font-display cursor-pointer">
          <Cpu className="w-6 h-6 text-neon-blue" />
          <span className="hidden sm:block">SKILLSWAP</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link to="/marketplace" className={`${isActive('/marketplace') ? 'text-neon-blue' : 'text-white/60'} hover:text-neon-blue transition-colors`}>Marketplace</Link>
          <Link to="/network" className={`${isActive('/network') ? 'text-neon-blue' : 'text-white/60'} hover:text-neon-blue transition-colors`}>Network</Link>
          <Link to="/dashboard" className={`${isActive('/dashboard') ? 'text-neon-blue' : 'text-white/60'} hover:text-neon-blue transition-colors`}>Dashboard</Link>
          <Link to="/reviews" className={`${isActive('/reviews') ? 'text-neon-blue' : 'text-white/60'} hover:text-neon-blue transition-colors`}>Reviews</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link to="/marketplace" className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl bg-neon-blue/10 text-neon-blue border border-neon-blue/20 hover:bg-neon-blue hover:text-black transition-all font-bold text-sm">
            Connect Wallet
          </Link>
          <Link to="/profile" className={`w-10 h-10 rounded-xl bg-white/5 border ${isActive('/profile') ? 'border-neon-blue text-neon-blue' : 'border-white/10 text-white'} flex items-center justify-center cursor-pointer hover:bg-white/10 transition-colors`}>
            <User className="w-5 h-5" />
          </Link>
          <button className="md:hidden p-2">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </motion.nav>
  );
}
