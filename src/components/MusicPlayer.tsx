/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipBack, SkipForward, Volume2, Music2, Disc } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  cover: string;
  color: string;
}

const TRACKS: Track[] = [
  {
    id: 1,
    title: "Neon Dreams",
    artist: "Synthwave AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://picsum.photos/seed/neon/400/400",
    color: "cyan"
  },
  {
    id: 2,
    title: "Cyber Runner",
    artist: "Glitch Labs",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://picsum.photos/seed/cyber/400/400",
    color: "magenta"
  },
  {
    id: 3,
    title: "Orbital Drift",
    artist: "Void Frequency",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://picsum.photos/seed/space/400/400",
    color: "lime"
  }
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(() => setIsPlaying(false));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const p = (audioRef.current.currentTime / audioRef.current.duration) * 100;
      setProgress(p);
    }
  };

  const handleSkip = (direction: 'next' | 'prev') => {
    if (direction === 'next') {
      setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    } else {
      setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    }
    setIsPlaying(true);
  };

  return (
    <div className="w-full max-w-sm bg-slate-900/60 backdrop-blur-xl border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden group">
      {/* Decorative Glow */}
      <div 
        className={`absolute -top-20 -right-20 w-40 h-40 rounded-full blur-[100px] opacity-20 transition-colors duration-1000 ${
          currentTrack.color === 'cyan' ? 'bg-cyan-500' : 
          currentTrack.color === 'magenta' ? 'bg-magenta-500' : 'bg-lime-500'
        }`} 
      />

      <audio 
        ref={audioRef} 
        src={currentTrack.url} 
        onTimeUpdate={handleTimeUpdate}
        onEnded={() => handleSkip('next')}
      />

      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div className="relative w-20 h-20 shrink-0">
            <motion.div 
              key={currentTrack.id}
              initial={{ rotate: -20, opacity: 0, scale: 0.8 }}
              animate={{ rotate: 0, opacity: 1, scale: 1 }}
              className="w-full h-full rounded-2xl overflow-hidden border-2 border-white/20 shadow-lg relative z-10"
            >
              <img 
                src={currentTrack.cover} 
                alt={currentTrack.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <AnimatePresence>
              {isPlaying && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute -inset-1 rounded-2xl border-2 animate-pulse border-cyan-400 z-0 blur-sm"
                  style={{ borderColor: `var(--color-${currentTrack.color}-400)` }}
                />
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-col min-w-0">
            <h3 className="text-white font-black uppercase italic tracking-tighter text-lg truncate drop-shadow-md">
              {currentTrack.title}
            </h3>
            <p className="text-slate-400 text-xs font-mono uppercase tracking-widest truncate">
              {currentTrack.artist}
            </p>
            <div className="flex items-center gap-1 mt-1 text-[10px] text-cyan-400/80 font-bold uppercase">
              <Disc className={`w-3 h-3 ${isPlaying ? 'animate-spin-slow' : ''}`} />
              <span>Direct Link Stream</span>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="space-y-1">
          <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
            <motion.div 
              className={`h-full bg-gradient-to-r from-transparent shadow-[0_0_10px_rgba(255,255,255,0.5)]`}
              style={{ 
                width: `${progress}%`,
                backgroundColor: currentTrack.color === 'cyan' ? '#22d3ee' : currentTrack.color === 'magenta' ? '#d946ef' : '#a3e635'
              }}
              animate={{ width: `${progress}%` }}
              transition={{ type: 'spring', bounce: 0, duration: 0.2 }}
            />
          </div>
          <div className="flex justify-between text-[10px] text-slate-500 font-mono">
            <span>{Math.floor(audioRef.current?.currentTime || 0)}s</span>
            <span>{Math.floor(audioRef.current?.duration || 0)}s</span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between">
          <button 
            onClick={() => handleSkip('prev')}
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <SkipBack className="w-6 h-6" />
          </button>

          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all shadow-[0_0_20px_rgba(34,211,238,0.4)] ${
              currentTrack.color === 'cyan' ? 'bg-cyan-500 shadow-cyan-500/40' : 
              currentTrack.color === 'magenta' ? 'bg-magenta-500 shadow-magenta-500/40' : 
              'bg-lime-500 shadow-lime-500/40'
            } text-white hover:scale-110 active:scale-95`}
          >
            {isPlaying ? <Pause className="w-6 h-6 fill-current" /> : <Play className="w-6 h-6 fill-current ml-1" />}
          </button>

          <button 
            onClick={() => handleSkip('next')}
            className="p-2 text-slate-400 hover:text-white transition-colors"
          >
            <SkipForward className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-2 p-2 bg-white/5 rounded-full px-3">
            <Volume2 className="w-4 h-4 text-slate-500" />
            <div className="w-12 h-0.5 bg-slate-700 rounded-full mt-0.5">
              <div className="w-2/3 h-full bg-slate-400 rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
