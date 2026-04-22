/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import { DUMMY_TRACKS } from '../constants';

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
    setProgress(0);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p || 0);
    }
  };

  const handleTrackEnd = () => {
    nextTrack();
  };

  return (
    <div className="w-full max-w-md bg-dark-card/80 backdrop-blur-xl p-6 rounded-3xl border border-white/10 shadow-2xl">
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleTrackEnd}
      />
      
      <div className="relative aspect-square mb-6 overflow-hidden rounded-2xl group">
        <AnimatePresence mode="wait">
          <motion.img
            key={currentTrack.id}
            src={currentTrack.cover}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-full h-full object-cover"
          />
        </AnimatePresence>
        
        {/* Vinyl Visualizer overlay */}
        <div className="absolute inset-0 bg-black/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
           <div className="flex items-end gap-1 h-12">
             {[...Array(5)].map((_, i) => (
               <motion.div
                 key={i}
                 animate={isPlaying ? { height: [10, 40, 15, 30, 20] } : { height: 5 }}
                 transition={{ repeat: Infinity, duration: 1, delay: i * 0.1 }}
                 className="w-1 bg-neon-cyan shadow-[0_0_10px_#00ffff]"
               />
             ))}
           </div>
        </div>
      </div>

      <div className="mb-4">
        <motion.h3 
          key={currentTrack.title}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-xl font-display font-bold text-white truncate neon-text-cyan"
        >
          {currentTrack.title}
        </motion.h3>
        <p className="text-gray-400 text-sm">{currentTrack.artist}</p>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1 bg-white/10 rounded-full mb-6 overflow-hidden">
        <motion.div 
          className="h-full bg-neon-cyan shadow-[0_0_8px_#00ffff]"
          animate={{ width: `${progress}%` }}
          transition={{ type: "spring", damping: 20, stiffness: 100 }}
        />
      </div>

      <div className="flex items-center justify-between gap-4">
        <button 
          onClick={prevTrack}
          className="p-2 text-gray-400 hover:text-neon-cyan transition-colors"
        >
          <SkipBack size={24} />
        </button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={togglePlay}
          className="w-14 h-14 bg-neon-cyan text-black rounded-full flex items-center justify-center shadow-[0_0_15px_#00ffff] hover:shadow-[0_0_25px_#00ffff] transition-all"
        >
          {isPlaying ? <Pause fill="black" /> : <Play fill="black" className="ml-1" />}
        </motion.button>

        <button 
          onClick={nextTrack}
          className="p-2 text-gray-400 hover:text-neon-cyan transition-colors"
        >
          <SkipForward size={24} />
        </button>
      </div>
      
      <div className="mt-6 flex items-center gap-2 text-xs text-gray-500 uppercase tracking-widest font-mono">
        <Volume2 size={12} />
        <span>Stereo Audio Output</span>
        <div className="flex-1" />
        <div className="flex gap-1">
          <div className={`w-1 h-1 rounded-full ${isPlaying ? 'bg-neon-pink animate-pulse' : 'bg-gray-700'}`} />
          <div className={`w-1 h-1 rounded-full ${isPlaying ? 'bg-neon-cyan animate-pulse delay-75' : 'bg-gray-700'}`} />
        </div>
      </div>
    </div>
  );
}
