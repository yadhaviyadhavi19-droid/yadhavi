import React, { useState, useEffect } from 'react';
import { Sparkles, Volume2, VolumeX, Orbit, RefreshCw, BookmarkCheck } from 'lucide-react';
import { sound } from '../utils/sound';

interface NavbarProps {
  currentStage: 'hero' | 'form' | 'generating' | 'profile';
  onNavigate: (stage: 'hero' | 'form' | 'profile') => void;
  onReset: () => void;
  onLoadDemo: () => void;
  hasProfileData: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentStage,
  onNavigate,
  onReset,
  onLoadDemo,
  hasProfileData,
}) => {
  const [audioActive, setAudioActive] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleSound = () => {
    const isNowOn = sound.toggle();
    setAudioActive(isNowOn);
  };

  return (
    <header
      id="main-nav"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#02040a]/80 backdrop-blur-2xl border-b border-white/10 py-3.5 shadow-2xl'
          : 'bg-white/[0.02] backdrop-blur-xl border-b border-white/[0.06] py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand */}
        <div
          id="nav-brand-logo"
          onClick={() => {
            sound.playChirp(600);
            onNavigate('hero');
          }}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-cyan-400 to-violet-600 rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.5)] flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
            <Orbit className="w-5 h-5 text-black group-hover:rotate-90 transition-transform duration-500" />
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron font-bold text-xl tracking-tighter uppercase text-white">
              Future<span className="text-cyan-400">Me</span>
            </span>
            <span className="text-[9px] tracking-[0.25em] uppercase font-mono text-cyan-400 font-bold">
              Genesis Engine
            </span>
          </div>
        </div>

        {/* Center Navigation Links in Frosted Glass style */}
        <nav className="hidden md:flex items-center gap-8 text-xs font-semibold uppercase tracking-widest text-slate-400">
          <button
            onClick={() => onNavigate('hero')}
            className={`transition-colors cursor-pointer ${
              currentStage === 'hero' ? 'text-cyan-400 font-bold' : 'hover:text-slate-200'
            }`}
          >
            01 . Discovery
          </button>
          <button
            onClick={() => onNavigate('form')}
            className={`transition-colors cursor-pointer ${
              currentStage === 'form' ? 'text-cyan-400 font-bold' : 'hover:text-slate-200'
            }`}
          >
            02 . Dreamscape
          </button>
          <button
            onClick={() => {
              if (hasProfileData) onNavigate('profile');
              else onNavigate('form');
            }}
            className={`transition-colors cursor-pointer ${
              currentStage === 'generating' ? 'text-cyan-400 font-bold' : 'hover:text-slate-200'
            }`}
          >
            03 . Evolution
          </button>
          <button
            onClick={() => {
              if (hasProfileData) onNavigate('profile');
              else onNavigate('form');
            }}
            className={`transition-colors cursor-pointer ${
              currentStage === 'profile' ? 'text-cyan-400 font-bold' : 'hover:text-slate-200'
            }`}
          >
            04 . Profile
          </button>
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Demo Data button if on form */}
          {currentStage === 'form' && (
            <button
              id="btn-nav-demo"
              onClick={() => {
                sound.playChirp(700);
                onLoadDemo();
              }}
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-2xl text-xs font-semibold bg-white/5 border border-white/10 hover:bg-white/10 text-cyan-300 transition-all cursor-pointer shadow-sm"
              title="Load example profile with rich goals, achievements, and travels"
            >
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Sample Vision</span>
            </button>
          )}

          {/* Sound FX Toggle */}
          <button
            id="btn-sound-toggle"
            onClick={toggleSound}
            aria-label="Toggle Sound Ambience"
            className={`p-2.5 rounded-2xl border transition-all cursor-pointer backdrop-blur-xl ${
              audioActive
                ? 'bg-cyan-500/20 border-cyan-500/50 text-cyan-300 shadow-[0_0_15px_rgba(34,211,238,0.3)]'
                : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/10'
            }`}
            title={audioActive ? 'Audio FX Enabled' : 'Enable Audio FX'}
          >
            {audioActive ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Profile Switch if available */}
          {hasProfileData && currentStage !== 'profile' && (
            <button
              id="btn-nav-view-profile"
              onClick={() => {
                sound.playChirp(800);
                onNavigate('profile');
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-wider bg-violet-500/20 border border-violet-500/40 text-violet-300 hover:bg-violet-500/30 transition-all cursor-pointer shadow-[0_0_15px_rgba(139,92,246,0.2)]"
            >
              <BookmarkCheck className="w-3.5 h-3.5 text-violet-400" />
              <span className="hidden sm:inline">My Future Profile</span>
              <span className="sm:hidden">Profile</span>
            </button>
          )}

          {/* Create CTA or Reset button */}
          {currentStage === 'profile' ? (
            <button
              id="btn-nav-recreate"
              onClick={() => {
                sound.playChirp(500);
                onReset();
              }}
              className="flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs font-bold uppercase tracking-wider bg-white/5 hover:bg-white/10 text-cyan-400 border border-cyan-500/40 hover:border-cyan-400 transition-all cursor-pointer shadow-sm"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Create New</span>
            </button>
          ) : currentStage !== 'form' ? (
            <button
              id="btn-nav-start"
              onClick={() => {
                sound.playChirp(800);
                onNavigate('form');
              }}
              className="group relative px-5 py-2.5 bg-white text-black font-bold uppercase text-xs tracking-widest rounded-full overflow-hidden transition-all hover:scale-105 cursor-pointer shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Launch Builder</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </button>
          ) : null}
        </div>
      </div>
    </header>
  );
};
