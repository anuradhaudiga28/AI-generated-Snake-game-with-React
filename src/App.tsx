/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';
import { Cpu, Zap, Radio } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-dark-bg text-white selection:bg-neon-cyan/30 flex flex-col items-center justify-center p-4 md:p-8 scanline bg-grid">
      {/* Decorative Header */}
      <header className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 pointer-events-none">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-neon-cyan/10 rounded-lg flex items-center justify-center border border-neon-cyan/30">
            <Cpu className="text-neon-cyan" size={20} />
          </div>
          <div>
            <h1 className="text-xs font-display font-bold text-white tracking-widest uppercase">System-01</h1>
            <p className="text-[10px] text-neon-cyan font-mono opacity-60">KERNEL v2.4.0-ACTIVE</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex flex-col items-end">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-neon-pink animate-pulse" />
              <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Neural Link Stable</span>
            </div>
          </div>
          <Radio className="text-gray-600" size={16} />
        </div>
      </header>

      <main className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-[1fr_400px] gap-12 items-center">
        {/* Game Section */}
        <motion.section 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col items-center justify-center"
        >
          <div className="relative mb-4">
             <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center gap-1.5 opacity-40">
                <div className="w-1 h-1 bg-white rounded-full" />
                <div className="w-16 h-[1px] bg-white" />
                <div className="w-1 h-1 bg-white rounded-full" />
             </div>
             <SnakeGame />
          </div>
        </motion.section>

        {/* Music Section */}
        <motion.section 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          className="flex flex-col items-center lg:items-start gap-8"
        >
          <div className="hidden lg:block space-y-4 mb-4">
            <h2 className="text-5xl font-display font-bold leading-tight">
              NEON<br />
              <span className="text-neon-cyan underline decoration-neon-pink/30 underline-offset-8">RHYTHM</span>
            </h2>
            <p className="text-gray-500 max-w-xs font-light leading-relaxed">
              Experience the convergence of high-stakes arcade mechanics and generative synthwave soundscapes. 
            </p>
          </div>

          <MusicPlayer />

          <div className="w-full bg-white/5 border border-white/5 rounded-2xl p-4 flex items-center gap-4 group hover:bg-white/10 transition-all cursor-pointer">
            <div className="p-3 bg-neon-purple/20 rounded-xl text-neon-purple group-hover:scale-110 transition-transform">
              <Zap size={20} />
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-white">Adrenaline Mode</p>
              <p className="text-[10px] text-gray-500 font-mono">ENHANCE REACTION SENSE +14%</p>
            </div>
          </div>
        </motion.section>
      </main>

      {/* Decorative Sidebar Footer */}
      <footer className="fixed bottom-0 right-0 p-8 hidden xl:block">
        <div className="flex items-center gap-4 origin-right rotate-90 translate-x-12 translate-y-24">
           <span className="text-[10px] font-mono text-gray-600 uppercase tracking-[0.4em] whitespace-nowrap">
             Transmission Terminal // 2026_EST
           </span>
           <div className="w-32 h-[1px] bg-gray-800" />
        </div>
      </footer>

      {/* Background Decor */}
      <div className="fixed top-1/4 -left-24 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="fixed bottom-1/4 -right-24 w-96 h-96 bg-neon-pink/5 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
}
