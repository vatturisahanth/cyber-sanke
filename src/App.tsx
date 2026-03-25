import React from 'react';
import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { motion } from 'motion/react';
import { Terminal, Cpu, Zap, Activity } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 md:p-8 relative overflow-hidden">
      {/* Static Noise Overlay */}
      <div className="static-noise" />
      
      {/* Background Glitch Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-30">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-cyan/20 blur-[100px] animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-neon-magenta/20 blur-[120px] animate-pulse delay-1000" />
        <div className="scanline" />
      </div>

      {/* Header */}
      <header className="z-10 w-full max-w-6xl mb-12 flex flex-col md:flex-row items-center justify-between gap-6 border-b-4 border-neon-cyan pb-6 relative">
        <div className="flex items-center gap-4">
          <div className="p-3 jarring-border bg-black">
            <Cpu className="w-10 h-10 text-neon-cyan" />
          </div>
          <div>
            <h1 className="text-4xl md:text-6xl font-black tracking-tighter glitch-text text-neon-cyan uppercase" data-text="CYBER_SNAKE">
              CYBER_SNAKE
            </h1>
            <p className="text-sm text-neon-magenta font-mono tracking-[0.4em] mt-2">
              NEURAL_LINK_ESTABLISHED_v6.6.6
            </p>
          </div>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-8 text-[12px] font-mono text-neon-cyan">
          <div className="flex items-center gap-2 border-2 border-neon-magenta px-3 py-1">
            <Activity className="w-4 h-4 text-neon-magenta" />
            <span className="animate-pulse">SYSTEM_UNSTABLE</span>
          </div>
          <div className="flex items-center gap-2 border-2 border-neon-cyan px-3 py-1">
            <Zap className="w-4 h-4 text-neon-cyan" />
            <span>VOLTAGE_CRITICAL</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="z-10 w-full max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Sidebar - Machine Logs */}
        <div className="lg:col-span-3 space-y-8 hidden lg:block">
          <div className="p-6 jarring-border bg-black/80">
            <h4 className="text-sm font-black text-neon-magenta mb-4 tracking-widest uppercase border-b-2 border-neon-magenta/30 pb-2">MACHINE_LOGS</h4>
            <div className="space-y-3 font-mono text-[10px] leading-relaxed">
              <p className="text-neon-cyan">{`[00:01] BOOT_SEQUENCE_INIT`}</p>
              <p className="text-neon-cyan">{`[00:04] CORE_TEMP_RISING_FAST`}</p>
              <p className="text-neon-magenta animate-pulse">{`[00:09] CRITICAL: MEMORY_LEAK_DETECTED`}</p>
              <p className="text-neon-cyan">{`[00:12] SNAKE_PROCESS_FORKED`}</p>
              <p className="text-neon-cyan">{`[00:15] AUDIO_STREAM_BUFFERED`}</p>
              <p className="text-neon-magenta">{`[00:18] ERROR: SECTOR_404_UNREACHABLE`}</p>
            </div>
          </div>

          <div className="p-6 jarring-border bg-black/80">
            <h4 className="text-sm font-black text-neon-cyan mb-4 tracking-widest uppercase border-b-2 border-neon-cyan/30 pb-2">CORE_METRICS</h4>
            <div className="space-y-6">
              <div className="space-y-2">
                <div className="flex justify-between text-[10px]">
                  <span>SYNAPTIC_LOAD</span>
                  <span className="text-neon-magenta">94%</span>
                </div>
                <div className="h-2 bg-white/5 w-full border border-neon-cyan/30">
                  <div className="h-full bg-neon-cyan w-[94%] shadow-[0_0_10px_#00ffff]" />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px]">
                  <span>NEURAL_DENSITY</span>
                  <span className="text-neon-cyan">12.4 TB/s</span>
                </div>
                <div className="h-2 bg-white/5 w-full border border-neon-magenta/30">
                  <div className="h-full bg-neon-magenta w-[78%] shadow-[0_0_10px_#ff00ff]" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Center - Snake Game */}
        <div className="lg:col-span-6 flex justify-center">
          <SnakeGame />
        </div>

        {/* Right Sidebar - Music Player */}
        <div className="lg:col-span-3 flex flex-col gap-8">
          <MusicPlayer />
          
          <div className="p-6 jarring-border bg-black/80">
            <h4 className="text-sm font-black text-neon-cyan mb-4 tracking-widest uppercase border-b-2 border-neon-cyan/30 pb-2">OPERATOR_INPUT</h4>
            <ul className="text-[11px] space-y-3 font-mono">
              <li className="flex justify-between items-center">
                <span className="bg-neon-cyan text-black px-2 py-0.5 font-bold">ARROWS</span>
                <span className="text-neon-magenta">VECTOR_SHIFT</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="bg-neon-cyan text-black px-2 py-0.5 font-bold">SPACE</span>
                <span className="text-neon-magenta">HALT_PROCESS</span>
              </li>
              <li className="flex justify-between items-center">
                <span className="bg-neon-cyan text-black px-2 py-0.5 font-bold">ENTER</span>
                <span className="text-neon-magenta">HARD_RESET</span>
              </li>
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="z-10 w-full max-w-7xl mt-16 border-t-4 border-neon-magenta pt-6 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-mono">
        <p className="bg-neon-magenta text-black px-3 py-1 font-black">© 2026 VOID_TECH_INDUSTRIES. RAW_DATA_ONLY.</p>
        <div className="flex gap-8">
          <span className="hover:text-neon-cyan cursor-crosshair transition-colors border-b border-transparent hover:border-neon-cyan">ENCRYPTION_KEY</span>
          <span className="hover:text-neon-magenta cursor-crosshair transition-colors border-b border-transparent hover:border-neon-magenta">DEBUG_MODE</span>
          <span className="text-neon-cyan font-black">BUILD_ID: X-999</span>
        </div>
      </footer>

      {/* Screen Tearing Effect */}
      <motion.div 
        animate={{ 
          opacity: [0, 0.2, 0, 0.1, 0],
          y: [0, -20, 20, -10, 0],
          skewX: [0, 10, -10, 5, 0]
        }}
        transition={{ 
          duration: 0.3, 
          repeat: Infinity, 
          repeatDelay: 3 
        }}
        className="absolute inset-0 bg-neon-cyan/5 z-50 pointer-events-none mix-blend-screen"
      />
    </div>
  );
}
