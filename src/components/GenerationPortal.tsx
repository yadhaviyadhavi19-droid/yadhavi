import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Sparkles, Cpu } from 'lucide-react';
import confetti from 'canvas-confetti';

interface GenerationPortalProps {
  onComplete: () => void;
  userName: string;
}

const TELEMETRY_STAGES = [
  'SCANNING EXPERIENCES & PAST MILESTONES...',
  'SYNTHESIZING AMBITIONS & DREAM HORIZONS...',
  'CALCULATING QUANTUM CHRONO-TRAJECTORY...',
  'ALIGNED WITH HORIZON // FORGING IDENTITY MATRIX...',
  'INITIALIZING FUTURE PROFILE PROJECTION...',
];

export const GenerationPortal: React.FC<GenerationPortalProps> = ({
  onComplete,
  userName,
}) => {
  const [progress, setProgress] = useState(15);
  const [stageIndex, setStageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8 + 4);
      });
    }, 130);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const stageInterval = setInterval(() => {
      setStageIndex((prev) => (prev + 1 < TELEMETRY_STAGES.length ? prev + 1 : prev));
    }, 550);

    return () => clearInterval(stageInterval);
  }, []);

  useEffect(() => {
    if (progress >= 100) {
      try {
        confetti({
          particleCount: 90,
          spread: 110,
          origin: { y: 0.6 },
          colors: ['#38bdf8', '#818cf8', '#c084fc', '#22d3ee', '#ffffff'],
        });
      } catch {}

      const timeout = setTimeout(() => {
        onComplete();
      }, 700);
      return () => clearTimeout(timeout);
    }
  }, [progress, onComplete]);

  return (
    <div
      id="generation-portal-overlay"
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#02040a]/95 backdrop-blur-2xl px-4 overflow-hidden"
    >
      {/* Frosted Glass Theme Ambient Glowing Light Orbs */}
      <div className="absolute top-[-10%] left-[-10%] w-[45%] h-[45%] bg-cyan-900/30 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-[-5%] right-[-5%] w-[40%] h-[40%] bg-violet-900/25 rounded-full blur-[130px] pointer-events-none" />

      {/* Grid Pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-30"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(30, 41, 59, 0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 41, 59, 0.25) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Main Frosted Glass Card Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-10 flex flex-col items-center text-center max-w-lg mx-auto backdrop-blur-2xl bg-white/[0.04] border border-white/10 rounded-[40px] p-8 sm:p-12 shadow-2xl overflow-hidden"
      >
        {/* Futuristic Quantum Orb Center */}
        <div className="relative w-32 h-32 mb-6 flex items-center justify-center">
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full bg-gradient-to-tr from-cyan-500/20 via-sky-400/20 to-purple-600/20 border border-cyan-400/50 shadow-[0_0_35px_rgba(34,211,238,0.4)]"
          />

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 4, ease: 'linear' }}
            className="absolute inset-2 rounded-full border-t-2 border-b-2 border-cyan-400"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ repeat: Infinity, duration: 3, ease: 'linear' }}
            className="absolute inset-4 rounded-full border-r-2 border-l-2 border-purple-400"
          />

          <div className="relative w-14 h-14 rounded-full bg-[#02040a] border border-cyan-400/80 flex items-center justify-center shadow-inner">
            <Sparkles className="w-7 h-7 text-cyan-300 animate-pulse" />
          </div>
        </div>

        {/* Heading */}
        <motion.p
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em] mb-2"
        >
          EVOLUTION INITIALIZING
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-orbitron font-black text-2xl sm:text-3xl text-white tracking-tight uppercase mb-3"
        >
          YOUR FUTURE IS TAKING SHAPE…
        </motion.h2>

        <p className="font-space text-slate-300 text-sm mb-6 font-light">
          Calibrating life vectors for{' '}
          <span className="text-cyan-300 font-semibold">{userName || 'You'}</span>.
        </p>

        {/* Progress Bar */}
        <div className="w-full bg-white/[0.03] border border-white/10 rounded-2xl p-4 mb-4">
          <div className="flex justify-between items-center font-mono text-xs text-slate-400 mb-2">
            <span className="text-cyan-400 flex items-center gap-1.5 font-bold">
              <Cpu className="w-3.5 h-3.5" />
              <span>CHRONO-SYNTHESIS</span>
            </span>
            <span className="font-bold text-white text-sm">{Math.min(100, progress)}%</span>
          </div>

          <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden p-[1px]">
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-400 via-sky-400 to-violet-500 rounded-full shadow-[0_0_12px_rgba(34,211,238,0.8)]"
              style={{ width: `${Math.min(100, progress)}%` }}
            />
          </div>
        </div>

        {/* Telemetry Stage Message */}
        <div className="h-6 flex items-center justify-center">
          <motion.p
            key={stageIndex}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-mono text-[11px] text-cyan-300/80 tracking-widest uppercase flex items-center gap-2"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
            <span>{TELEMETRY_STAGES[stageIndex]}</span>
          </motion.p>
        </div>
      </motion.div>
    </div>
  );
};
