import React from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import { RefreshCw, Sparkles } from 'lucide-react';
import { sound } from '../utils/sound';

interface FinalSectionProps {
  onRecreate: () => void;
  onScrollToTop: () => void;
}

export const FinalSection: React.FC<FinalSectionProps> = ({
  onRecreate,
  onScrollToTop,
}) => {
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 90, damping: 25, restDelta: 0.001 });

  const orbY = useTransform(smoothY, [1000, 2500], [-40, 40]);
  const iconY = useTransform(smoothY, [1000, 2500], [25, -25]);
  const titleY = useTransform(smoothY, [1000, 2500], [15, -15]);

  return (
    <section
      id="final-section"
      className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden border-t border-white/10 perspective-1000"
    >
      {/* Ambient Glow Aura with Parallax */}
      <motion.div
        style={{ y: orbY }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[140px] pointer-events-none will-change-transform"
      />

      <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center preserve-3d">
        {/* Floating Frosted Icon with Parallax */}
        <motion.div
          style={{ y: iconY }}
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="w-16 h-16 rounded-[24px] backdrop-blur-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-cyan-400 mb-8 shadow-2xl depth-layer-pop will-change-transform"
        >
          <Sparkles className="w-7 h-7 animate-pulse" />
        </motion.div>

        {/* Large Typography with Parallax */}
        <motion.div style={{ y: titleY }} className="preserve-3d will-change-transform">
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em] mb-3 depth-layer-back">
            THE ODYSSEY CONTINUES
          </p>

          <h2 className="font-orbitron font-black text-3xl sm:text-5xl md:text-6xl text-white tracking-tight uppercase mb-3 depth-layer-mid">
            ADMIRE HOW FAR YOU'VE COME.
          </h2>

          <p className="font-orbitron font-bold text-2xl sm:text-4xl md:text-5xl text-cyan-400 tracking-tight uppercase mb-12 glow-cyan depth-layer-front">
            NOW IMAGINE HOW FAR YOU CAN GO.
          </p>
        </motion.div>

        {/* Action Buttons in Frosted Glass */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          whileInView={{ opacity: 1, scale: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full max-w-md depth-layer-pop"
        >
          <button
            id="btn-final-recreate"
            onClick={() => {
              sound.playChirp(700);
              onRecreate();
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 text-cyan-400 font-bold uppercase tracking-widest text-xs shadow-[0_0_25px_rgba(34,211,238,0.2)] hover:scale-105 transition-all duration-300 cursor-pointer flex items-center justify-center gap-3"
          >
            <RefreshCw className="w-4 h-4" />
            <span>↻ CREATE AGAIN</span>
          </button>

          <button
            id="btn-final-my-future"
            onClick={() => {
              sound.playChirp(800);
              onScrollToTop();
            }}
            className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white font-bold uppercase tracking-widest text-xs border border-white/10 shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer flex items-center justify-center gap-2.5"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>✦ MY FUTURE</span>
          </button>
        </motion.div>

        {/* Footer info */}
        <div className="mt-20 text-center font-mono text-xs text-slate-500 space-y-1">
          <p>© FutureMe — Admire Yourself. Imagine Your Future. Become Your Best Self.</p>
          <p className="text-[11px] text-cyan-400/60">Crafted with Quantum Inspiration & AI</p>
        </div>
      </div>
    </section>
  );
};
