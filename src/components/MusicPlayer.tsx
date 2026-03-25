import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, SkipForward, SkipBack, Music, Volume2 } from 'lucide-react';
import { motion } from 'motion/react';

interface Track {
  id: number;
  title: string;
  artist: string;
  url: string;
  color: string;
}

const DUMMY_TRACKS: Track[] = [
  {
    id: 1,
    title: "NEON_DREAMS.WAV",
    artist: "CYBER_GEN_AI",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    color: "var(--color-neon-cyan)"
  },
  {
    id: 2,
    title: "GLITCH_CORE.MP3",
    artist: "SYNTH_MIND",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    color: "var(--color-neon-magenta)"
  },
  {
    id: 3,
    title: "VOID_RUNNER.FLAC",
    artist: "NEURAL_BEATS",
    url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    color: "#00ff00"
  }
];

export const MusicPlayer: React.FC = () => {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = DUMMY_TRACKS[currentTrackIndex];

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
      setProgress(p || 0);
    }
  };

  const handleNext = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % DUMMY_TRACKS.length);
  };

  const handlePrev = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + DUMMY_TRACKS.length) % DUMMY_TRACKS.length);
  };

  return (
    <div className="w-full max-w-md p-8 jarring-border bg-black relative overflow-hidden">
      <div className="absolute -right-20 -top-20 w-64 h-64 bg-neon-magenta/20 rounded-full blur-[80px] animate-pulse" />
      
      <div className="flex items-center gap-6 mb-8 border-b-2 border-neon-magenta/30 pb-6">
        <div className="w-20 h-20 border-4 border-neon-magenta flex items-center justify-center bg-black relative overflow-hidden group shadow-[4px_4px_0px_#00ffff]">
          <Music className="w-10 h-10 text-neon-magenta" />
          <div className="absolute inset-0 bg-neon-magenta/40 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="flex-1 overflow-hidden">
          <h3 className="text-neon-magenta font-black glitch-text tracking-tighter text-xl truncate mb-1" data-text={currentTrack.title}>
            {currentTrack.title}
          </h3>
          <p className="text-neon-cyan text-[10px] font-mono tracking-widest uppercase opacity-80">
            {currentTrack.artist}
          </p>
        </div>
      </div>

      <div className="space-y-6">
        <div className="h-2 w-full bg-white/5 border border-neon-magenta/20 relative overflow-hidden">
          <motion.div 
            className="h-full bg-neon-magenta shadow-[0_0_15px_#ff00ff]"
            style={{ width: `${progress}%` }}
            transition={{ type: 'spring', bounce: 0 }}
          />
        </div>

        <div className="flex justify-between items-center px-4">
          <button onClick={handlePrev} className="p-3 text-neon-cyan hover:text-white transition-colors border-2 border-transparent hover:border-neon-cyan">
            <SkipBack className="w-8 h-8" />
          </button>
          
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-20 h-20 jarring-border bg-black text-neon-magenta flex items-center justify-center hover:bg-neon-magenta hover:text-black transition-all group"
          >
            {isPlaying ? 
              <Pause className="w-10 h-10 fill-current group-hover:fill-black" /> : 
              <Play className="w-10 h-10 fill-current ml-2 group-hover:fill-black" />
            }
          </button>

          <button onClick={handleNext} className="p-3 text-neon-cyan hover:text-white transition-colors border-2 border-transparent hover:border-neon-cyan">
            <SkipForward className="w-8 h-8" />
          </button>
        </div>

        <div className="flex items-center gap-4 pt-4">
          <Volume2 className="w-5 h-5 text-neon-cyan" />
          <div className="h-2 flex-1 bg-white/5 border border-neon-cyan/20 relative overflow-hidden">
            <div className="h-full w-2/3 bg-neon-cyan shadow-[0_0_10px_#00ffff]" />
          </div>
        </div>
      </div>

      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleNext}
      />

      <div className="mt-8 border-t-4 border-neon-magenta/20 pt-6">
        <div className="text-[11px] font-black text-neon-magenta mb-4 tracking-[0.3em] uppercase">BIT_STREAM_LIST</div>
        <div className="space-y-2">
          {DUMMY_TRACKS.map((track, idx) => (
            <div 
              key={track.id}
              onClick={() => setCurrentTrackIndex(idx)}
              className={`text-[9px] font-mono cursor-pointer flex justify-between p-2 transition-all border-2 ${idx === currentTrackIndex ? 'border-neon-magenta bg-neon-magenta/20 text-neon-magenta' : 'border-transparent hover:border-white/20 opacity-50'}`}
            >
              <span className="truncate mr-4">{track.title}</span>
              <span className="shrink-0">{idx === currentTrackIndex ? '[STREAMING]' : '[READY]'}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
