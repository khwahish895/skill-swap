import React from 'react';
import { motion } from 'motion/react';
import { Video, MessageSquare, FileText, CheckCircle, Users, Settings, Mic, Camera, PhoneOff } from 'lucide-react';

export function CollaborationRoom() {
  return (
    <div className="pt-32 pb-24 px-4 max-w-7xl mx-auto h-screen flex flex-col">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold font-display">Design ↔ Coding</h1>
          <p className="text-white/40">Session with Sarah Chen</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-sm font-bold">Live Session</span>
          </div>
          <button className="p-3 rounded-xl bg-red-500/10 text-red-500 border border-red-500/20 hover:bg-red-500 hover:text-white transition-all">
            <PhoneOff className="w-5 h-5" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 flex-grow overflow-hidden">
        {/* Main Video Panel */}
        <div className="lg:col-span-3 flex flex-col gap-6">
          <div className="relative flex-grow glass-card neon-border overflow-hidden bg-black/40">
            <img 
              src="https://picsum.photos/seed/sarah/1280/720" 
              alt="Sarah" 
              className="w-full h-full object-cover opacity-80"
              referrerPolicy="no-referrer"
            />
            <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
              <div className="px-4 py-2 glass-card text-sm font-bold">Sarah Chen</div>
              <div className="flex gap-2">
                <button className="p-3 glass-card hover:bg-white/10 transition-colors">
                  <Mic className="w-5 h-5" />
                </button>
                <button className="p-3 glass-card hover:bg-white/10 transition-colors">
                  <Camera className="w-5 h-5" />
                </button>
                <button className="p-3 glass-card hover:bg-white/10 transition-colors">
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
            {/* Self View */}
            <div className="absolute top-6 right-6 w-48 aspect-video glass-card neon-border overflow-hidden">
              <img 
                src="https://picsum.photos/seed/me/400/225" 
                alt="Me" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <div className="h-48 grid grid-cols-3 gap-6">
            <div className="glass-card p-4 neon-border">
              <h3 className="text-xs uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Shared Notes
              </h3>
              <p className="text-sm text-white/60">Discussing the React component architecture and Figma handoff...</p>
            </div>
            <div className="glass-card p-4 neon-border">
              <h3 className="text-xs uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2">
                <CheckCircle className="w-4 h-4" />
                Progress
              </h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs">
                  <div className="w-4 h-4 rounded bg-emerald-500 flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 text-black" />
                  </div>
                  <span>UI Review</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-white/40">
                  <div className="w-4 h-4 rounded border border-white/20" />
                  <span>API Integration</span>
                </div>
              </div>
            </div>
            <div className="glass-card p-4 neon-border">
              <h3 className="text-xs uppercase tracking-widest text-white/40 mb-3 flex items-center gap-2">
                <Users className="w-4 h-4" />
                Files
              </h3>
              <div className="text-xs text-neon-blue hover:underline cursor-pointer">architecture_v1.pdf</div>
              <div className="text-xs text-neon-blue hover:underline cursor-pointer mt-1">design_system.fig</div>
            </div>
          </div>
        </div>

        {/* Chat Panel */}
        <div className="lg:col-span-1 glass-card neon-border flex flex-col">
          <div className="p-4 border-b border-white/5 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-neon-blue" />
            <span className="font-bold">Chat</span>
          </div>
          <div className="flex-grow p-4 space-y-4 overflow-y-auto">
            <div className="flex flex-col gap-1">
              <span className="text-[10px] text-white/40">Sarah • 10:42 AM</span>
              <div className="p-3 rounded-2xl bg-white/5 text-sm">Hey! Ready to start?</div>
            </div>
            <div className="flex flex-col items-end gap-1">
              <span className="text-[10px] text-white/40">You • 10:43 AM</span>
              <div className="p-3 rounded-2xl bg-neon-blue text-black font-medium text-sm">Absolutely, let's dive into the code.</div>
            </div>
          </div>
          <div className="p-4 border-t border-white/5">
            <input 
              type="text" 
              placeholder="Type a message..."
              className="w-full px-4 py-2 bg-white/5 border border-white/10 rounded-xl focus:outline-none focus:border-neon-blue transition-colors text-sm"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
