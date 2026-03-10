import React from 'react';
import { motion } from 'motion/react';
import { LayoutDashboard, MessageSquare, Repeat, TrendingUp, Settings, LogOut, Bell } from 'lucide-react';
import { Link } from 'react-router-dom';

const WIDGETS = [
  { title: 'Ongoing Swaps', value: '3', icon: Repeat, color: 'text-neon-blue' },
  { title: 'Pending Requests', value: '12', icon: Bell, color: 'text-neon-purple' },
  { title: 'Skill Progress', value: '84%', icon: TrendingUp, color: 'text-neon-cyan' },
  { title: 'Messages', value: '5', icon: MessageSquare, color: 'text-white' },
];

export function Dashboard() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-12">
        <h2 className="text-4xl font-bold font-display">Command Center</h2>
        <div className="flex items-center gap-4">
          <button className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
            <Settings className="w-5 h-5" />
          </button>
          <button className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-red-500/20 hover:text-red-500 transition-colors">
            <LogOut className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
        {WIDGETS.map((widget, i) => (
          <motion.div
            key={widget.title}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass-card p-6 neon-border group cursor-pointer"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-2 rounded-lg bg-white/5 ${widget.color}`}>
                <widget.icon className="w-5 h-5" />
              </div>
              <span className="text-2xl font-bold">{widget.value}</span>
            </div>
            <h3 className="text-sm text-white/40 uppercase tracking-widest">{widget.title}</h3>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 glass-card p-8 neon-border">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Repeat className="w-5 h-5 text-neon-blue" />
            Active Collaborations
          </h3>
          <div className="space-y-4">
            {[1, 2].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-neon-blue to-neon-purple p-px">
                    <div className="w-full h-full rounded-xl bg-[#050505] overflow-hidden">
                      <img src={`https://picsum.photos/seed/${i + 10}/100`} alt="User" className="w-full h-full object-cover" />
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold">Design ↔ Coding</h4>
                    <p className="text-xs text-white/40">With Sarah Chen • 4 days left</p>
                  </div>
                </div>
                <Link to="/room" className="px-4 py-2 rounded-lg bg-neon-blue/10 text-neon-blue text-sm font-bold hover:bg-neon-blue hover:text-black transition-all">
                  Enter Room
                </Link>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card p-8 neon-border">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-neon-cyan" />
            Growth Path
          </h3>
          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">UI/UX Design</span>
                <span className="text-neon-blue">Master</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '92%' }}
                  className="h-full bg-neon-blue shadow-[0_0_10px_#00f3ff]" 
                />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-white/60">React Development</span>
                <span className="text-neon-purple">Intermediate</span>
              </div>
              <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  whileInView={{ width: '45%' }}
                  className="h-full bg-neon-purple shadow-[0_0_10px_#bc13fe]" 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
