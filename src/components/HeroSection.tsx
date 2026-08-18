import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { Sparkles, ArrowDown, ChevronRight, Zap, Globe, Rocket, Award } from 'lucide-react';
import { sound } from '../utils/sound';
import { TiltCard } from './TiltCard';
import { ScrambleText } from './ScrambleText';

interface HeroSectionProps {
  onStart: () => void;
  onExploreDemo: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onStart, onExploreDemo }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Parallax Scroll Tracking
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 100, damping: 25, restDelta: 0.001 });

  // Layered Parallax Transforms
  const tagY = useTransform(smoothY, [0, 600], [0, -80]);
  const tagOpacity = useTransform(smoothY, [0, 400], [1, 0.2]);

  const titleY = useTransform(smoothY, [0, 600], [0, 120]);
  const titleScale = useTransform(smoothY, [0, 600], [1, 0.94]);

  const subtitleY = useTransform(smoothY, [0, 600], [0, 70]);
  const buttonsY = useTransform(smoothY, [0, 600], [0, 45]);

  const cardsY1 = useTransform(smoothY, [0, 600], [0, -30]);
  const cardsY2 = useTransform(smoothY, [0, 600], [0, -10]);
  const cardsY3 = useTransform(smoothY, [0, 600], [0, -25]);
  const cardsY4 = useTransform(smoothY, [0, 600], [0, -5]);

  return (
    <section
      id="hero-section"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center items-center px-4 sm:px-6 lg:px-8 pt-28 pb-16 overflow-hidden perspective-1000"
    >
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center preserve-3d">
        {/* Layer 1: Background Tag with Reverse Parallax Lift */}
        <motion.div
          style={{ y: tagY, opacity: tagOpacity }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-2xl mb-6 shadow-sm depth-layer-back will-change-transform"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
          </span>
          <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
            <ScrambleText text="SYSTEM INITIALIZING // 2026-2035+" speed={25} revealDuration={800} />
          </span>
        </motion.div>

        {/* Layer 2: Main Heading with Midground Parallax Depth */}
        <motion.h1
          id="hero-main-title"
          style={{ y: titleY, scale: titleScale }}
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: 'easeOut' }}
          className="font-orbitron font-black text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-[0.92] tracking-tighter italic text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-500 mb-6 uppercase depth-layer-mid will-change-transform select-none"
        >
          ADMIRE<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-cyan-200 to-cyan-400">
            YOURSELF.
          </span>
        </motion.h1>

        {/* Layer 3: Subtitle Lines with Foreground Parallax Depth */}
        <motion.div
          style={{ y: subtitleY }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
          className="space-y-3 mb-10 max-w-2xl depth-layer-front will-change-transform"
        >
          <p className="font-space text-lg sm:text-2xl text-slate-200 font-light leading-relaxed">
            Your journey made you who you are.
            <br />
            <span className="text-cyan-300 font-normal">
              Your dreams will shape who you become.
            </span>
          </p>
          <p className="text-slate-400 text-xs sm:text-sm uppercase tracking-widest font-mono font-medium">
            Create a vision of your future self.
          </p>
        </motion.div>

        {/* Layer 4: Interactive CTA with Front Pop Parallax Plane */}
        <motion.div
          style={{ y: buttonsY }}
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
          className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 justify-center w-full max-w-md mx-auto depth-layer-pop will-change-transform"
        >
          {/* Frosted Glass White Pill Button with Interactive Shimmer & Magnetic feel */}
          <motion.button
            id="btn-hero-create-future"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              sound.playStepNext();
              onStart();
            }}
            className="group relative w-full sm:w-auto px-8 sm:px-10 py-4 bg-white text-black font-bold uppercase text-xs sm:text-sm tracking-widest rounded-full overflow-hidden shadow-[0_0_30px_rgba(255,255,255,0.4)] cursor-pointer flex items-center justify-center gap-2.5 transition-shadow hover:shadow-[0_0_40px_rgba(34,211,238,0.7)]"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-black group-hover:rotate-12 transition-transform" />
              <span>✨ CREATE MY FUTURE</span>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute inset-0 animate-shimmer opacity-0 group-hover:opacity-60" />
          </motion.button>

          <motion.button
            id="btn-hero-sample"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              sound.playChirp(700);
              onExploreDemo();
            }}
            className="w-full sm:w-auto px-6 py-4 rounded-full bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white font-space font-medium text-xs sm:text-sm uppercase tracking-wider border border-white/10 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2 backdrop-blur-xl hover:border-cyan-400/40 hover:shadow-[0_0_20px_rgba(34,211,238,0.15)]"
          >
            <span>Explore Demo Vision</span>
            <ChevronRight className="w-4 h-4 text-cyan-400 group-hover:translate-x-1 transition-transform" />
          </motion.button>
        </motion.div>

        {/* Layer 5: Multi-Layer Staggered Feature Cards Grid with 3D Tilt Dynamics */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl preserve-3d">
          <TiltCard maxTilt={10} glareOpacity={0.18}>
            <motion.div
              style={{ y: cardsY1 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55, ease: 'easeOut' }}
              className="frosted-card p-5 rounded-[28px] flex flex-col items-center text-center will-change-transform h-full"
            >
              <div className="w-10 h-10 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center mb-3 text-cyan-400 group-hover:scale-110 transition-transform">
                <Zap className="w-5 h-5" />
              </div>
              <span className="font-space text-xs font-semibold text-slate-200 uppercase tracking-wider">
                Identity Synthesis
              </span>
              <span className="text-[11px] text-slate-400 mt-1 font-light">
                Dreams & ambitions mapped
              </span>
            </motion.div>
          </TiltCard>

          <TiltCard maxTilt={10} glareOpacity={0.18}>
            <motion.div
              style={{ y: cardsY2 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: 'easeOut' }}
              className="frosted-card p-5 rounded-[28px] flex flex-col items-center text-center will-change-transform h-full"
            >
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center mb-3 text-purple-400 group-hover:scale-110 transition-transform">
                <Rocket className="w-5 h-5" />
              </div>
              <span className="font-space text-xs font-semibold text-slate-200 uppercase tracking-wider">
                Future Timeline
              </span>
              <span className="text-[11px] text-slate-400 mt-1 font-light">
                Today ➔ Horizon milestones
              </span>
            </motion.div>
          </TiltCard>

          <TiltCard maxTilt={10} glareOpacity={0.18}>
            <motion.div
              style={{ y: cardsY3 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.75, ease: 'easeOut' }}
              className="frosted-card p-5 rounded-[28px] flex flex-col items-center text-center will-change-transform h-full"
            >
              <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mb-3 text-sky-400 group-hover:scale-110 transition-transform">
                <Globe className="w-5 h-5" />
              </div>
              <span className="font-space text-xs font-semibold text-slate-200 uppercase tracking-wider">
                Global Journey
              </span>
              <span className="text-[11px] text-slate-400 mt-1 font-light">
                Past paths & future horizons
              </span>
            </motion.div>
          </TiltCard>

          <TiltCard maxTilt={10} glareOpacity={0.18}>
            <motion.div
              style={{ y: cardsY4 }}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.85, ease: 'easeOut' }}
              className="frosted-card p-5 rounded-[28px] flex flex-col items-center text-center will-change-transform h-full"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-3 text-emerald-400 group-hover:scale-110 transition-transform">
                <Award className="w-5 h-5" />
              </div>
              <span className="font-space text-xs font-semibold text-slate-200 uppercase tracking-wider">
                Self-Admiration
              </span>
              <span className="text-[11px] text-slate-400 mt-1 font-light">
                Celebrate your victories
              </span>
            </motion.div>
          </TiltCard>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
          onClick={() => {
            sound.playChirp(500);
            onStart();
          }}
          className="mt-14 inline-flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 cursor-pointer transition-colors"
        >
          <span className="text-[10px] font-mono tracking-[0.25em] uppercase text-slate-400">
            Scroll to begin
          </span>
          <ArrowDown className="w-4 h-4 text-cyan-400/80" />
        </motion.div>
      </div>
    </section>
  );
};

