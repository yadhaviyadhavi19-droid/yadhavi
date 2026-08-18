import React, { useState } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'motion/react';
import {
  Sparkles,
  Target,
  Heart,
  Globe,
  Rocket,
  Trophy,
  Compass,
  Zap,
  CheckCircle2,
  Layers,
  Cpu,
  IdCard,
  Quote,
} from 'lucide-react';
import { UserProfileInput, FutureVisionResult, TimelineItem } from '../types';
import { HoloPassModal } from './HoloPassModal';
import { TiltCard } from './TiltCard';
import { CountUp } from './CountUp';
import { ScrambleText } from './ScrambleText';
import { sound } from '../utils/sound';

interface FutureProfileProps {
  userData: UserProfileInput;
  visionResult: FutureVisionResult;
  onRecreate: () => void;
}

export const FutureProfile: React.FC<FutureProfileProps> = ({
  userData,
  visionResult,
  onRecreate,
}) => {
  const [showHoloPass, setShowHoloPass] = useState(false);
  const [selectedTimelineStage, setSelectedTimelineStage] = useState<string | null>(null);

  // Parallax Scroll Tracking
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 90, damping: 25, restDelta: 0.001 });

  // Parallax Transforms
  const heroHeaderY = useTransform(smoothY, [0, 800], [0, 80]);
  const manifestoY = useTransform(smoothY, [100, 900], [40, -20]);

  // Differential card parallax offsets for staggered 3D depth feel
  const cardY1 = useTransform(smoothY, [200, 1100], [30, -35]);
  const cardY2 = useTransform(smoothY, [200, 1100], [15, -15]);
  const cardY3 = useTransform(smoothY, [200, 1100], [45, -50]);
  const cardY4 = useTransform(smoothY, [300, 1200], [20, -25]);
  const cardY5 = useTransform(smoothY, [300, 1200], [40, -40]);

  const quoteScale = useTransform(smoothY, [700, 1500], [0.95, 1.02]);
  const quoteY = useTransform(smoothY, [700, 1500], [50, -30]);

  const getTimelineIcon = (iconType: string) => {
    switch (iconType) {
      case 'today':
        return <Compass className="w-4 h-4 text-cyan-400" />;
      case 'learning':
        return <Layers className="w-4 h-4 text-indigo-400" />;
      case 'building':
        return <Rocket className="w-4 h-4 text-emerald-400" />;
      case 'growing':
        return <Globe className="w-4 h-4 text-sky-400" />;
      case 'achieving':
        return <Trophy className="w-4 h-4 text-amber-400" />;
      case 'future':
        return <Sparkles className="w-4 h-4 text-purple-400" />;
      default:
        return <Target className="w-4 h-4 text-cyan-400" />;
    }
  };

  return (
    <div
      id="future-profile-page"
      className="relative z-10 w-full pt-28 pb-20 px-4 sm:px-6 lg:px-8 perspective-2000"
    >
      {/* Top Banner / Hero Header with Parallax */}
      <motion.div
        style={{ y: heroHeaderY }}
        className="max-w-5xl mx-auto text-center mb-16 preserve-3d will-change-transform"
      >
        <motion.div
          initial={{ opacity: 0, y: -15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-cyan-300 font-mono text-xs mb-4 backdrop-blur-2xl depth-layer-back"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
          <span className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em]">
            <ScrambleText text="SYNTHESIZED MATRIX // PHASE 04" speed={25} revealDuration={900} />
          </span>
        </motion.div>

        {/* “ME, BUT FURTHER.” */}
        <motion.h2
          id="profile-subtitle-eyebrow"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="font-orbitron font-black text-2xl sm:text-4xl text-cyan-400 tracking-wider uppercase mb-3 glow-cyan depth-layer-mid"
        >
          ME, BUT FURTHER.
        </motion.h2>

        {/* [USER NAME] & Future [DREAM CAREER] */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-2 mb-6 depth-layer-front select-none"
        >
          <h1
            id="profile-user-name"
            className="font-orbitron font-black text-5xl sm:text-7xl md:text-8xl italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-white via-white to-slate-400 uppercase"
          >
            {userData.name}
          </h1>
          <p
            id="profile-user-future-career"
            className="font-space font-light text-xl sm:text-3xl text-cyan-300 tracking-wide"
          >
            Future {userData.dreamCareer}
          </p>
        </motion.div>

        {/* Archetype & Quick Holo-Pass Action */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-4 depth-layer-pop"
        >
          <span className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-purple-300 text-xs font-mono backdrop-blur-xl">
            ARCHETYPE: <span className="font-bold text-white">{visionResult.archetype.title}</span>
          </span>
          <span className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 text-cyan-300 text-xs font-mono backdrop-blur-xl flex items-center gap-1.5">
            DESTINY SCORE: <CountUp end={visionResult.cosmicCoordinates.destinyIndex} suffix="%" duration={1600} className="font-bold text-cyan-300" />
          </span>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              sound.playChirp(750);
              setShowHoloPass(true);
            }}
            className="px-5 py-2 rounded-full bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/50 text-cyan-300 text-xs font-bold uppercase tracking-wider flex items-center gap-2 shadow-[0_0_20px_rgba(34,211,238,0.25)] transition-all cursor-pointer group"
          >
            <IdCard className="w-3.5 h-3.5 text-cyan-400 group-hover:rotate-12 transition-transform" />
            <span>Open Holo-Pass</span>
          </motion.button>
        </motion.div>
      </motion.div>

      {/* Manifesto / Vision Callout Card with Parallax & Hologram Effect */}
      <motion.div
        style={{ y: manifestoY }}
        className="max-w-5xl mx-auto mb-16 will-change-transform"
      >
        <div className="backdrop-blur-2xl bg-white/[0.04] p-8 sm:p-12 rounded-[36px] border border-white/10 relative overflow-hidden shadow-2xl hologram-effect">
          <div className="flex items-start gap-4 mb-4">
            <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 shrink-0">
              <Zap className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <span className="text-[11px] font-mono text-cyan-400 tracking-[0.2em] uppercase font-bold">
                QUANTUM IDENTITY MANIFESTO
              </span>
              <h3 className="font-orbitron font-bold text-xl sm:text-2xl text-white mt-1">
                {visionResult.futureCareerTitle}
              </h3>
            </div>
          </div>
          <p className="font-space text-slate-300 text-base sm:text-lg font-light leading-relaxed mt-3">
            {visionResult.futureManifesto}
          </p>
        </div>
      </motion.div>

      {/* Interactive Core Cards Grid with 3D Tilt Dynamics */}
      <div className="max-w-6xl mx-auto mb-20">
        <div className="text-center mb-10">
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em] mb-1">
            PILLARS OF IDENTITY
          </p>
          <h3 className="font-orbitron font-extrabold text-2xl sm:text-3xl text-white">
            ADMIRING YOUR JOURNEY
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 preserve-3d">
          {/* Card 1: 🎯 MY GOAL */}
          <TiltCard maxTilt={8} glareOpacity={0.16}>
            <motion.div
              id="card-my-goal"
              style={{ y: cardY1 }}
              className="frosted-card p-6 sm:p-8 rounded-[32px] flex flex-col justify-between will-change-transform h-full"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-purple-400 tracking-wider">
                    01 // ASPIRATION
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center text-purple-400">
                    <Target className="w-5 h-5" />
                  </div>
                </div>
                <h4 className="font-orbitron font-extrabold text-lg text-white mb-3 flex items-center gap-2">
                  <span>🎯 MY GOAL</span>
                </h4>
                <p className="font-space text-slate-200 text-sm sm:text-base font-light leading-relaxed bg-white/[0.02] p-4 rounded-2xl border border-white/[0.06]">
                  "{userData.biggestGoal || 'Make an unforgettable impact on the world.'}"
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>TARGET TRAJECTORY</span>
                <span className="text-purple-400 font-bold">100% COMMITTED</span>
              </div>
            </motion.div>
          </TiltCard>

          {/* Card 2: 💡 MY HOBBIES */}
          <TiltCard maxTilt={8} glareOpacity={0.16}>
            <motion.div
              id="card-my-hobbies"
              style={{ y: cardY2 }}
              className="frosted-card p-6 sm:p-8 rounded-[32px] flex flex-col justify-between will-change-transform h-full"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-pink-400 tracking-wider">
                    02 // PASSIONS
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400">
                    <Heart className="w-5 h-5" />
                  </div>
                </div>
                <h4 className="font-orbitron font-extrabold text-lg text-white mb-3 flex items-center gap-2">
                  <span>💡 MY HOBBIES</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {userData.hobbies.length === 0 ? (
                    <span className="text-xs text-slate-500 italic">Creative exploration & deep curiosity</span>
                  ) : (
                    userData.hobbies.map((h, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-pink-500/15 border border-pink-500/30 text-pink-300 shadow-sm hover:scale-105 transition-transform"
                      >
                        ✦ {h}
                      </span>
                    ))
                  )}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>ENERGY SOURCE</span>
                <span className="text-pink-400 font-bold">
                  <CountUp end={userData.hobbies.length} suffix=" PASSIONS" />
                </span>
              </div>
            </motion.div>
          </TiltCard>

          {/* Card 3: 🌍 MY JOURNEY */}
          <TiltCard maxTilt={8} glareOpacity={0.16}>
            <motion.div
              id="card-my-journey"
              style={{ y: cardY3 }}
              className="frosted-card p-6 sm:p-8 rounded-[32px] flex flex-col justify-between will-change-transform h-full"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-sky-400 tracking-wider">
                    03 // HORIZONS
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                    <Globe className="w-5 h-5" />
                  </div>
                </div>
                <h4 className="font-orbitron font-extrabold text-lg text-white mb-3 flex items-center gap-2">
                  <span>🌍 MY JOURNEY</span>
                </h4>
                <div className="flex flex-wrap gap-2">
                  {userData.placesTravelled.length === 0 ? (
                    <span className="text-xs text-slate-500 italic">Exploring the boundless frontiers of knowledge</span>
                  ) : (
                    userData.placesTravelled.map((place, idx) => (
                      <span
                        key={idx}
                        className="px-3.5 py-1.5 rounded-full text-xs font-medium bg-sky-500/15 border border-sky-500/30 text-sky-300 shadow-sm hover:scale-105 transition-transform"
                      >
                        📍 {place}
                      </span>
                    ))
                  )}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>EXPLORATION FOOTPRINT</span>
                <span className="text-sky-400 font-bold">
                  <CountUp end={userData.placesTravelled.length} suffix=" PLACES" />
                </span>
              </div>
            </motion.div>
          </TiltCard>

          {/* Card 4: 🚀 WHAT I'VE BUILT */}
          <TiltCard maxTilt={8} glareOpacity={0.16} className="md:col-span-1 lg:col-span-2">
            <motion.div
              id="card-what-ive-built"
              style={{ y: cardY4 }}
              className="frosted-card p-6 sm:p-8 rounded-[32px] flex flex-col justify-between will-change-transform h-full"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-emerald-400 tracking-wider">
                    04 // INNOVATIONS & BUILDS
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <Rocket className="w-5 h-5" />
                  </div>
                </div>
                <h4 className="font-orbitron font-extrabold text-lg text-white mb-3 flex items-center gap-2">
                  <span>🚀 WHAT I'VE BUILT</span>
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {userData.projects.length === 0 ? (
                    <div className="p-3.5 rounded-2xl bg-white/[0.02] border border-white/10 text-xs text-slate-400 font-light">
                      Foundations & first prototypes underway.
                    </div>
                  ) : (
                    userData.projects.map((proj, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/10 text-slate-200 flex items-start gap-2.5 hover:border-cyan-400/40 hover:bg-white/[0.06] transition-all"
                      >
                        <span className="text-emerald-400 font-mono text-xs font-bold mt-0.5">
                          0{idx + 1}
                        </span>
                        <span className="font-space text-sm font-light">{proj}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>PROJECT PORTFOLIO</span>
                <span className="text-emerald-400 font-bold">
                  <CountUp end={userData.projects.length} suffix=" CREATIONS" />
                </span>
              </div>
            </motion.div>
          </TiltCard>

          {/* Card 5: 🏆 WHAT I'VE ACHIEVED */}
          <TiltCard maxTilt={8} glareOpacity={0.16}>
            <motion.div
              id="card-what-ive-achieved"
              style={{ y: cardY5 }}
              className="frosted-card p-6 sm:p-8 rounded-[32px] flex flex-col justify-between will-change-transform h-full"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-semibold text-amber-400 tracking-wider">
                    05 // VICTORIES & TRIUMPHS
                  </span>
                  <div className="w-10 h-10 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                    <Trophy className="w-5 h-5" />
                  </div>
                </div>
                <h4 className="font-orbitron font-extrabold text-lg text-white mb-3 flex items-center gap-2">
                  <span>🏆 WHAT I'VE ACHIEVED</span>
                </h4>
                <div className="space-y-2.5">
                  {userData.achievements.length === 0 ? (
                    <span className="text-xs text-slate-500 italic">Continuous perseverance and learning growth</span>
                  ) : (
                    userData.achievements.map((ach, idx) => (
                      <div
                        key={idx}
                        className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 text-slate-200 text-xs font-space flex items-center gap-2 hover:border-amber-400/30 hover:bg-white/[0.05] transition-all"
                      >
                        <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                        <span className="font-light">{ach}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
              <div className="mt-4 pt-3 border-t border-white/10 flex items-center justify-between text-xs font-mono text-slate-400">
                <span>ACCREDITED VICTORIES</span>
                <span className="text-amber-400 font-bold">
                  <CountUp end={userData.achievements.length} suffix=" PROUD MOMENTS" />
                </span>
              </div>
            </motion.div>
          </TiltCard>
        </div>
      </div>

      {/* 💫 FUTURE SELF QUOTE SECTION with Parallax Scale & Holographic Shimmer */}
      <div id="future-self-quote-section" className="max-w-5xl mx-auto mb-24">
        <motion.div
          style={{ scale: quoteScale, y: quoteY }}
          className="relative backdrop-blur-2xl bg-white/[0.04] p-10 sm:p-16 rounded-[40px] border border-white/10 text-center overflow-hidden shadow-2xl will-change-transform hologram-effect"
        >
          <div className="relative z-10 flex flex-col items-center">
            <Quote className="w-10 h-10 text-cyan-400/70 mb-6 animate-pulse" />

            <h3 className="font-orbitron font-extrabold text-2xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight max-w-3xl mb-6">
              "{visionResult.personalizedQuote}"
            </h3>

            <div className="flex items-center gap-2 font-mono text-xs text-cyan-300">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>TRANSMISSION FROM YOUR FUTURE SELF // HORIZON <CountUp end={visionResult.cosmicCoordinates.chronosYear} /></span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 🛸 THE JOURNEY AHEAD (Vertical Timeline with Active Glowing Stream) */}
      <div id="future-timeline-section" className="max-w-4xl mx-auto mb-24">
        <div className="text-center mb-14">
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em] mb-2">
            TRAJECTORY BLUEPRINT
          </p>
          <h3 className="font-orbitron font-black text-3xl sm:text-5xl text-white tracking-tight">
            THE JOURNEY AHEAD
          </h3>
          <p className="font-space text-slate-400 text-sm sm:text-base mt-2 font-light">
            The chronological bridge connecting who you are today to your future horizon.
          </p>
        </div>

        {/* Vertical Timeline Structure */}
        <div className="relative pl-6 sm:pl-10 ml-2 sm:ml-6 border-l-2 border-cyan-500/40 space-y-8">
          {/* Static Glowing Gradient Track */}
          <div className="absolute top-0 bottom-0 -left-[2px] w-[2px] bg-gradient-to-b from-cyan-400 via-purple-400 to-transparent shadow-[0_0_12px_rgba(34,211,238,0.8)]" />
          
          {/* Animated Travelling Trajectory Laser Packet */}
          <div className="absolute -left-[3px] w-2 h-16 bg-gradient-to-b from-transparent via-cyan-300 to-transparent rounded-full shadow-[0_0_16px_rgba(34,211,238,1)] animate-trajectory-stream pointer-events-none" />

          {visionResult.timeline.map((item: TimelineItem, index: number) => {
            const isSelected = selectedTimelineStage === item.stage;

            return (
              <motion.div
                key={item.stage}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative group cursor-pointer"
                onClick={() => {
                  sound.playChirp(600 + index * 50);
                  setSelectedTimelineStage(isSelected ? null : item.stage);
                }}
              >
                {/* Node with Animated Radar Pulse on Active/Completed */}
                <div
                  className={`absolute -left-[35px] sm:-left-[51px] top-4 w-7 h-7 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all duration-300 ${
                    item.status === 'completed'
                      ? 'bg-cyan-500 text-slate-950 shadow-[0_0_15px_rgba(34,211,238,0.8)]'
                      : item.status === 'active'
                      ? 'bg-purple-500 text-white ring-4 ring-purple-500/30 shadow-[0_0_20px_rgba(168,85,247,0.9)] animate-pulse'
                      : 'bg-[#02040a] border border-white/20 text-slate-400 group-hover:border-cyan-400'
                  }`}
                >
                  {getTimelineIcon(item.iconType)}
                </div>

                {/* Timeline Card with Smooth Hover Elevation */}
                <div
                  className={`backdrop-blur-2xl bg-white/[0.04] border border-white/10 p-5 sm:p-7 rounded-[28px] transition-all duration-300 shadow-xl ${
                    isSelected
                      ? 'border-cyan-400 shadow-[0_0_30px_rgba(34,211,238,0.25)] bg-white/[0.08]'
                      : 'hover:border-cyan-400/40 hover:bg-white/[0.06] hover:translate-x-1.5'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-orbitron font-extrabold text-sm sm:text-base text-cyan-400 tracking-wider">
                        {item.stage}
                      </span>
                      <span className="text-slate-600 font-mono">/</span>
                      <span className="font-space font-semibold text-slate-200 text-sm sm:text-base">
                        {item.label}
                      </span>
                    </div>
                    <span className="px-3 py-1 rounded-full font-mono text-[11px] bg-white/5 border border-white/10 text-slate-400">
                      {item.timeframe}
                    </span>
                  </div>

                  <p className="font-space font-medium text-purple-300 text-xs sm:text-sm mb-2">
                    {item.subtitle}
                  </p>

                  <p className="font-space text-slate-300 text-sm sm:text-base leading-relaxed font-light">
                    {item.description}
                  </p>

                  {item.milestoneDetail && (
                    <div className="mt-3 pt-3 border-t border-white/10 flex items-center gap-2 text-xs font-mono text-cyan-300/90">
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{item.milestoneDetail}</span>
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* 🧠 POWERED BY AI SECTION */}
      <div id="powered-by-ai-section" className="max-w-4xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="backdrop-blur-2xl bg-white/[0.04] border border-white/10 p-8 sm:p-10 rounded-[36px] text-center shadow-2xl"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs mb-3">
            <Cpu className="w-3.5 h-3.5 text-cyan-400 animate-spin" style={{ animationDuration: '8s' }} />
            <span>POWERED BY AI</span>
          </div>

          <h4 className="font-orbitron font-bold text-xl sm:text-2xl text-white mb-2">
            Intelligence Meets Human Ambition
          </h4>

          <p className="font-space text-slate-300 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed font-light">
            FutureMe transforms your experiences, ambitions and dreams into a personalized vision of the person you're becoming.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4 mt-6 text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Gemini 3.7 Flash Synthesis
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Dynamic Trajectory Mapping
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
              Adaptive Chrono Oracle
            </span>
          </div>
        </motion.div>
      </div>

      {/* HoloPass Modal Popup */}
      <HoloPassModal
        isOpen={showHoloPass}
        onClose={() => setShowHoloPass(false)}
        userData={userData}
        visionResult={visionResult}
      />
    </div>
  );
};

