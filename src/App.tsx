/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Music, Trophy, Gamepad2, Info } from 'lucide-react';
import SnakeGame from './SnakeGame';
import MusicPlayer from './MusicPlayer';

export default function App() {
  const [score, setScore] = useState(0);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);

  return (
    <div className="min-h-screen flex flex-col md:flex-row items-center justify-center p-4 md:p-8 gap-8 font-sans">
      {/* Game Section */}
      <motion.div 
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col items-center gap-6"
      >
        <div className="flex items-center justify-between w-full px-2">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-cyan-500/10 rounded-lg border border-cyan-500/20">
              <Gamepad2 className="text-cyan-400" size={20} />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-glow-cyan">NEON SNAKE</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold">Current Score</span>
              <div className="flex items-center gap-2">
                <Trophy size={14} className="text-rose-500" />
                <span className="text-4xl px-2 font-digital font-bold text-rose-500 text-glow-rose tracking-wider glitch">
                  {score.toString().padStart(4, '0')}
                </span>
              </div>
            </div>
          </div>
        </div>

        <SnakeGame onScoreChange={setScore} isPaused={!isPlayingMusic} />

        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="bg-zinc-900/40 border border-zinc-800 p-4 rounded-xl flex items-start gap-3">
            <Info size={16} className="text-zinc-500 mt-1" />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-bold mb-1">Controls</p>
              <p className="text-xs text-zinc-400">Arrow Keys to move</p>
              <p className="text-xs text-zinc-400">Space to restart</p>
            </div>
          </div>
          <div className="bg-zinc-900/40 border border-zinc-800 p-4 rounded-xl flex items-start gap-3">
            <Music size={16} className={isPlayingMusic ? "text-cyan-500 animate-pulse" : "text-zinc-500"} />
            <div>
              <p className="text-[11px] uppercase tracking-wider text-zinc-500 font-bold mb-1">Status</p>
              <p className="text-xs text-zinc-400">Music {isPlayingMusic ? 'Broadcasting...' : 'Offline'}</p>
              <p className="text-xs text-zinc-400">Game auto-pauses when music stops</p>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Music Section */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex flex-col gap-6"
      >
         <div className="flex items-center gap-3 px-2">
            <div className="p-2 bg-rose-500/10 rounded-lg border border-rose-500/20">
              <Music className="text-rose-400" size={20} />
            </div>
            <h2 className="text-xl font-bold tracking-tight text-glow-rose">BEAT CONTROL</h2>
          </div>
        <MusicPlayer onPlayStateChange={setIsPlayingMusic} />
        
        <div className="p-6 bg-gradient-to-br from-zinc-900/80 to-zinc-950 border border-zinc-800 rounded-2xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
            <Trophy size={64} className="text-rose-500 rotate-12" />
          </div>
          <h3 className="text-sm font-bold text-white mb-2 relative z-10">PRO TIP</h3>
          <p className="text-xs text-zinc-400 leading-relaxed relative z-10 max-w-[280px]">
            The game speed is synced with your focus. Feel the rhythm of the track to anticipate the next turn. 
            Keep the music playing to keep the game alive!
          </p>
          <div className="mt-4 flex gap-1 relative z-10">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-1 w-6 rounded-full bg-cyan-500/20"></div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Grid Pattern Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] select-none z-[-1]" 
           style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
      </div>
    </div>
  );
}
