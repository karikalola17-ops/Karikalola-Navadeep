/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Music2, Gamepad2, Zap, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col items-center justify-center p-4 overflow-hidden relative selection:bg-cyan-500 selection:text-white">
      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none -z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-magenta-600/10 blur-[120px] rounded-full" />
        <div className="absolute top-[30%] right-[10%] w-[20%] h-[20%] bg-lime-600/5 blur-[80px] rounded-full" />
      </div>

      {/* Decorative Grid */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none -z-10" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      {/* Header */}
      <header className="mb-12 text-center relative">
        <motion.div
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="flex items-center justify-center gap-3 mb-2"
        >
          <div className="p-2 bg-white/5 rounded-xl border border-white/10 backdrop-blur-sm">
            <Zap className="w-6 h-6 text-cyan-400 fill-cyan-400/20" />
          </div>
          <h1 className="text-4xl md:text-6xl font-black italic tracking-tighter uppercase text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-white to-magenta-400 drop-shadow-[0_0_15px_rgba(34,211,238,0.5)]">
            NEON PULSE
          </h1>
        </motion.div>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xs font-mono uppercase tracking-[0.5em] text-slate-500"
        >
          Audio-Visual Interactive Hub // v2.0.4
        </motion.p>
      </header>

      {/* Main Content Dashboard */}
      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-8 items-start">
        
        {/* Game Section (Left/Center) */}
        <motion.section 
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex flex-col items-center justify-center p-8 bg-white/[0.02] border border-white/10 rounded-[2.5rem] backdrop-blur-md relative group"
        >
          <div className="absolute top-6 left-8 flex items-center gap-2 text-cyan-400/60 font-mono text-[10px] uppercase tracking-widest">
            <Gamepad2 className="w-3 h-3" />
            <span>Game Subsystem : Snake_Run</span>
          </div>
          
          <div className="py-4">
            <SnakeGame />
          </div>

          <div className="mt-8 flex gap-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20">
                <Activity className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Latency</p>
                <p className="text-sm font-mono text-cyan-400">12ms</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-magenta-500/10 flex items-center justify-center border border-magenta-500/20">
                <Zap className="w-5 h-5 text-magenta-400" />
              </div>
              <div>
                <p className="text-[10px] text-slate-500 uppercase tracking-wider font-bold">Refresh</p>
                <p className="text-sm font-mono text-magenta-400">144hz</p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Sidebar (Music Player) */}
        <motion.aside 
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-6"
        >
          <div className="flex items-center gap-2 px-4 text-magenta-400/60 font-mono text-[10px] uppercase tracking-widest">
            <Music2 className="w-3 h-3" />
            <span>Audio Stream Hub</span>
          </div>
          
          <MusicPlayer />

          {/* Additional "AI Generated" Tracks Stats Widget */}
          <div className="bg-white/5 border border-white/5 rounded-3xl p-6 space-y-4 font-mono">
            <div className="flex justify-between items-center text-[10px] uppercase text-slate-400 border-b border-white/5 pb-2">
              <span>Deep Learning Metadata</span>
              <span className="text-lime-400">Verified</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 italic">Complexity</span>
                <span className="text-white">94%</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[94%] h-full bg-cyan-400 shadow-[0_0_8px_#22d3ee]" />
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-slate-500 italic">Sentimental Echo</span>
                <span className="text-white">Lo-Fi / Dream</span>
              </div>
              <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                <div className="w-[70%] h-full bg-magenta-400 shadow-[0_0_8px_#d946ef]" />
              </div>
            </div>
          </div>
        </motion.aside>
      </main>

      <footer className="mt-12 text-[10px] font-mono text-slate-600 uppercase tracking-widest text-center max-w-lg">
        Controlled environment // Optimized for High Performance Audio-Visual Synchronization
      </footer>
    </div>
  );
}
