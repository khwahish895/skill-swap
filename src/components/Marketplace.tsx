import React, { useState } from 'react';
import { motion } from 'motion/react';
import { USERS, SKILLS } from '../constants';
import { UserCard } from './UserCard';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';

export function Marketplace() {
  const [search, setSearch] = useState('');

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
        <div>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold font-display mb-4"
          >
            Skill Marketplace
          </motion.h2>
          <p className="text-white/60 max-w-md">
            Discover experts ready to trade their knowledge. Filter by category, level, or availability.
          </p>
        </div>

        <div className="flex flex-wrap gap-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30" />
            <input 
              type="text" 
              placeholder="Search skills..."
              className="pl-12 pr-6 py-3 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-neon-blue transition-colors w-full md:w-64"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <button className="flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-colors">
            <Filter className="w-5 h-5" />
            <span>Filters</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {USERS.map((user, i) => (
          <UserCard key={user.id} user={user} index={i} />
        ))}
      </div>

      <div className="mt-16 text-center">
        <button className="px-8 py-4 rounded-full border border-white/10 hover:border-neon-blue text-white/60 hover:text-neon-blue transition-all">
          Load More Experts
        </button>
      </div>
    </section>
  );
}
