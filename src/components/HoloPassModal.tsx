import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, Download, Copy, Check, Shield, Orbit } from 'lucide-react';
import { UserProfileInput, FutureVisionResult } from '../types';
import { sound } from '../utils/sound';

interface HoloPassModalProps {
  isOpen: boolean;
  onClose: () => void;
  userData: UserProfileInput;
  visionResult: FutureVisionResult;
}

export const HoloPassModal: React.FC<HoloPassModalProps> = ({
  isOpen,
  onClose,
  userData,
  visionResult,
}) => {
  const [copied, setCopied] = useState(false);
  const cardRef = useRef<HTMLDivElement | null>(null);

  if (!isOpen) return null;

  const handleCopyQuote = () => {
    sound.playChirp(800, 0.05);
    navigator.clipboard.writeText(
      `"FutureMe Identity for ${userData.name.toUpperCase()} (Future ${userData.dreamCareer.toUpperCase()})"\n\nQuote: "${visionResult.personalizedQuote}"\n\nGoal: "${userData.biggestGoal}"\n\nGenerated via FutureMe Chrono-Vision Protocol.`
    );
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    sound.playChirp(700, 0.05);
    window.print();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-2xl">
        <motion.div
          initial={{ opacity: 0, scale: 0.92, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.92, y: 20 }}
          className="relative w-full max-w-xl backdrop-blur-2xl bg-[#030712]/90 border border-white/10 rounded-[36px] p-6 sm:p-8 shadow-2xl overflow-hidden"
        >
          {/* Close button */}
          <button
            onClick={() => {
              sound.playChirp(400);
              onClose();
            }}
            className="absolute top-5 right-5 p-2.5 rounded-full bg-white/5 border border-white/10 text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer z-10"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Holographic Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-300 font-mono text-xs mb-2">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>OFFICIAL CHRONO-PASS // HORIZON 2030+</span>
            </div>
            <h3 className="font-orbitron font-extrabold text-xl sm:text-2xl text-white tracking-wider">
              FUTURE IDENTITY PASS
            </h3>
          </div>

          {/* Futuristic ID Card Visual */}
          <div
            ref={cardRef}
            className="relative rounded-[28px] backdrop-blur-xl bg-white/[0.04] border border-white/15 p-6 shadow-2xl overflow-hidden"
          >
            {/* Hologram Shimmer Layer */}
            <div className="absolute inset-0 bg-[linear-gradient(110deg,transparent_25%,rgba(34,211,238,0.06)_50%,transparent_75%)] pointer-events-none" />

            <div className="relative z-10 flex flex-col gap-4">
              {/* Top Row: Brand & ID */}
              <div className="flex justify-between items-start border-b border-white/10 pb-3">
                <div className="flex items-center gap-2">
                  <Orbit className="w-5 h-5 text-cyan-400" />
                  <div>
                    <span className="font-orbitron font-black text-sm tracking-wider text-white">
                      FUTURE<span className="text-purple-400">ME</span>
                    </span>
                    <p className="text-[9px] font-mono text-cyan-400/80 uppercase">
                      Quantum Identity Protocol
                    </p>
                  </div>
                </div>
                <div className="text-right font-mono text-[10px] text-slate-400">
                  <p className="text-cyan-300 font-bold">
                    ID: FM-{(userData.name.length * 37 + 9102).toString().slice(0, 4)}
                  </p>
                  <p>YEAR: {visionResult.cosmicCoordinates.chronosYear}</p>
                </div>
              </div>

              {/* Identity Name & Career */}
              <div className="my-1">
                <span className="text-[10px] font-mono tracking-widest text-slate-400 uppercase">
                  Subject Name
                </span>
                <h4 className="font-orbitron font-black text-2xl sm:text-3xl text-white tracking-tight">
                  {userData.name.toUpperCase()}
                </h4>
                <p className="font-space text-cyan-300 font-light text-sm sm:text-base mt-0.5">
                  Future {userData.dreamCareer}
                </p>
              </div>

              {/* Archetype & Trait */}
              <div className="grid grid-cols-2 gap-3 bg-white/[0.02] p-3.5 rounded-2xl border border-white/10">
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">
                    Archetype
                  </span>
                  <span className="font-space text-xs font-semibold text-purple-300">
                    {visionResult.archetype.title}
                  </span>
                </div>
                <div>
                  <span className="text-[10px] font-mono text-slate-500 uppercase block">
                    Dominant Trait
                  </span>
                  <span className="font-space text-xs font-semibold text-cyan-300">
                    {visionResult.superpower}
                  </span>
                </div>
              </div>

              {/* Personalized Quote */}
              <div className="bg-white/[0.03] border-l-2 border-cyan-400 p-3 rounded-r-2xl">
                <p className="text-xs font-space italic text-slate-200 leading-relaxed font-light">
                  "{visionResult.personalizedQuote}"
                </p>
              </div>

              {/* Bottom Card Bar */}
              <div className="flex items-center justify-between pt-2 border-t border-white/10 text-[11px] font-mono text-slate-400">
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <Shield className="w-3.5 h-3.5" />
                  <span>DESTINY ALIGNED: {visionResult.cosmicCoordinates.destinyIndex}%</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-slate-500">VERIFIED</span>
                  <div className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
            <button
              onClick={handleCopyQuote}
              className="w-full sm:w-1/2 py-3.5 px-4 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-slate-200 text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span className="text-emerald-400">Copied to Clipboard!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Copy Identity Card</span>
                </>
              )}
            </button>

            <button
              onClick={handlePrint}
              className="w-full sm:w-1/2 py-3.5 px-4 rounded-2xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 text-cyan-400 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.15)] transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Save / Print Pass</span>
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
