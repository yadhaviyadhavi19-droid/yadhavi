import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CosmicBackground } from './components/CosmicBackground';
import { CursorGlow } from './components/CursorGlow';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { InteractiveForm } from './components/InteractiveForm';
import { GenerationPortal } from './components/GenerationPortal';
import { FutureProfile } from './components/FutureProfile';
import { FinalSection } from './components/FinalSection';
import { UserProfileInput, FutureVisionResult } from './types';
import { sound } from './utils/sound';

const DEFAULT_FORM_DATA: UserProfileInput = {
  name: '',
  dreamCareer: '',
  biggestGoal: '',
  hobbies: [],
  placesTravelled: [],
  projects: [],
  achievements: [],
};

const SAMPLE_DEMO_DATA: UserProfileInput = {
  name: 'Yadhavi',
  dreamCareer: 'Software Engineer',
  biggestGoal: 'Architect next-generation intelligent platforms that solve climate challenges and empower global human potential',
  hobbies: ['Quantum Coding', 'Astronomy & Stargazing', 'Generative Music', 'Sci-Fi Reading', 'Chess'],
  placesTravelled: ['Tokyo, Japan', 'Singapore', 'San Francisco, USA', 'Zurich, Switzerland'],
  projects: [
    'Autonomous Neural Drone Protocol',
    'AI-Powered Clean Energy Grid Optimizer',
    'Generative Ambient Audio Synth',
    'Open-Source Distributed ML Toolkit',
  ],
  achievements: [
    '1st Place Winner at Global AI Hackathon',
    'Published Peer-Reviewed Paper in Applied Computing',
    'Mentored 100+ Aspiring Technologists',
    'Built an open-source tool used by 25k+ developers',
  ],
};

export default function App() {
  const [currentStage, setCurrentStage] = useState<'hero' | 'form' | 'generating' | 'profile'>('hero');
  const [formData, setFormData] = useState<UserProfileInput>(DEFAULT_FORM_DATA);
  const [visionResult, setVisionResult] = useState<FutureVisionResult | null>(null);
  const [isLoadingApi, setIsLoadingApi] = useState(false);

  // Scroll to top on stage change
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartBuilder = () => {
    setCurrentStage('form');
    scrollToTop();
  };

  const handleLoadDemo = () => {
    setFormData(SAMPLE_DEMO_DATA);
    sound.playChirp(800, 0.05);
  };

  const handleExploreDemoDirectly = async () => {
    setFormData(SAMPLE_DEMO_DATA);
    setCurrentStage('generating');
    scrollToTop();
    triggerFutureGeneration(SAMPLE_DEMO_DATA);
  };

  const triggerFutureGeneration = async (data: UserProfileInput) => {
    setIsLoadingApi(true);
    try {
      const response = await fetch('/api/future-vision', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      const result = await response.json();
      if (result.success && result.data) {
        setVisionResult(result.data);
      } else {
        throw new Error('Fallback triggered');
      }
    } catch (err) {
      console.warn('Using client-side synthetic oracle fallback', err);
      // Construct rich algorithmic fallback
      const currentYear = new Date().getFullYear();
      const futureYear = currentYear + 7;
      const fallbackResult: FutureVisionResult = {
        archetype: {
          title: `The Cosmic ${data.dreamCareer || 'Engineer'} Architect`,
          description: `${data.name || 'Visionary'} bridges past milestones with boundary-pushing imagination to pioneer lasting global breakthroughs.`,
          dominantTrait: 'Visionary Architecture & Relentless Execution',
          rarityScore: '99.4%',
          element: 'Quantum Light / Chronos',
        },
        personalizedQuote: `You don't have to become someone else. You only have to become the person you once imagined when looking up at the stars.`,
        futureManifesto: `Every horizon you explored across ${data.placesTravelled.length || 'multiple'} destinations, every project you built with dedicated hands, and every silent hurdle you conquered was calibration. By ${futureYear}, you will stand at the absolute vanguard of ${data.dreamCareer || 'technology'}—proving that your dreams were maps to who you were always meant to be.`,
        futureCareerTitle: `Lead ${data.dreamCareer || 'Software Engineer'} & Innovation Pioneer`,
        futureSummary: `Driven by passions in ${data.hobbies[0] || 'creation'} and a relentless quest to achieve '${data.biggestGoal || 'greatness'}', ${data.name || 'You'} redefine the future of human capability.`,
        timeline: [
          {
            stage: 'TODAY',
            label: 'The Catalyst',
            subtitle: 'Grounding the Ambition',
            description: `Firmly grounded with proud victories like '${data.achievements[0] || 'perseverance'}', setting the coordinates for high-impact innovation.`,
            status: 'completed',
            timeframe: `${currentYear}`,
            iconType: 'today',
            milestoneDetail: `Foundational pillars forged in ${data.placesTravelled[0] || 'first journeys'}`,
          },
          {
            stage: 'LEARNING',
            label: 'Neural Expansion',
            subtitle: 'Deep Domain Mastery',
            description: `Absorbing cutting-edge systems and synthesizing cross-disciplinary insights gathered from global perspectives.`,
            status: 'active',
            timeframe: `${currentYear + 1} - ${currentYear + 2}`,
            iconType: 'learning',
            milestoneDetail: 'Mastery over advanced toolsets and architectural frameworks',
          },
          {
            stage: 'BUILDING',
            label: 'The Breakthrough Engine',
            subtitle: 'Translating Vision into Systems',
            description: `Scaling early prototypes into robust, production-grade systems that touch thousands of lives.`,
            status: 'upcoming',
            timeframe: `${currentYear + 2} - ${currentYear + 4}`,
            iconType: 'building',
            milestoneDetail: `Fueled by energy in ${data.hobbies.slice(0, 2).join(', ') || 'creative crafts'}`,
          },
          {
            stage: 'GROWING',
            label: 'The Multiplier Effect',
            subtitle: 'Influence & Global Collaboration',
            description: `Expanding frontiers, mentoring the next generation, and accelerating towards the grand vision.`,
            status: 'upcoming',
            timeframe: `${currentYear + 4} - ${currentYear + 6}`,
            iconType: 'growing',
            milestoneDetail: 'Leading high-velocity international teams and groundbreaking initiatives',
          },
          {
            stage: 'ACHIEVING',
            label: 'Peak Manifestation',
            subtitle: 'Realizing the Ultimate Target',
            description: `Successfully clinching the crowning ambition: '${data.biggestGoal || 'pioneering breakthroughs'}'.`,
            status: 'upcoming',
            timeframe: `${futureYear - 1}`,
            iconType: 'achieving',
            milestoneDetail: 'Global recognition and mission-critical milestones fulfilled',
          },
          {
            stage: 'MY FUTURE SELF',
            label: 'Transcendent Horizon',
            subtitle: `Master ${data.dreamCareer || 'Pioneer'}`,
            description: `Embodying the visionary future self who turned past dreams into an enduring constellation of triumphs.`,
            status: 'upcoming',
            timeframe: `${futureYear}+`,
            iconType: 'future',
            milestoneDetail: `${data.name || 'The Trailblazer'}, the person who proved the impossible true`,
          },
        ],
        superpower: 'Spatial Synthesis & Unwavering Focus',
        cosmicCoordinates: {
          chronosYear: `${futureYear}`,
          destinyIndex: 98,
          innovationScore: 97,
          impactSector: `${data.dreamCareer || 'Innovation'} / Global Impact`,
        },
        aiGenerated: false,
      };
      setVisionResult(fallbackResult);
    } finally {
      setIsLoadingApi(false);
    }
  };

  const handleFormSubmit = () => {
    setCurrentStage('generating');
    scrollToTop();
    triggerFutureGeneration(formData);
  };

  const handleGenerationPortalComplete = () => {
    sound.playReveal();
    setCurrentStage('profile');
    scrollToTop();
  };

  const handleRecreate = () => {
    setFormData(DEFAULT_FORM_DATA);
    setVisionResult(null);
    setCurrentStage('form');
    scrollToTop();
  };

  const handleNavigate = (stage: 'hero' | 'form' | 'profile') => {
    if (stage === 'profile' && !visionResult) {
      setCurrentStage('form');
    } else {
      setCurrentStage(stage);
    }
    scrollToTop();
  };

  return (
    <div className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-cyan-500 selection:text-black font-sans-refined overflow-x-hidden">
      {/* Interactive Cosmic Starfield */}
      <CosmicBackground />

      {/* Reactive Quantum Cursor Glow */}
      <CursorGlow />

      {/* Futuristic Navbar */}
      <Navbar
        currentStage={currentStage}
        onNavigate={handleNavigate}
        onReset={handleRecreate}
        onLoadDemo={handleLoadDemo}
        hasProfileData={!!visionResult}
      />

      {/* Main View Router with Smooth Stage Transitions */}
      <main className="relative z-10">
        <AnimatePresence mode="wait">
          {currentStage === 'hero' && (
            <motion.div
              key="hero-stage"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <HeroSection
                onStart={handleStartBuilder}
                onExploreDemo={handleExploreDemoDirectly}
              />
            </motion.div>
          )}

          {currentStage === 'form' && (
            <motion.div
              key="form-stage"
              initial={{ opacity: 0, scale: 0.97, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -20 }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <InteractiveForm
                formData={formData}
                setFormData={setFormData}
                onSubmit={handleFormSubmit}
                onBackToHero={() => {
                  setCurrentStage('hero');
                  scrollToTop();
                }}
                onLoadDemo={handleLoadDemo}
              />
            </motion.div>
          )}

          {currentStage === 'generating' && (
            <motion.div
              key="generating-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.6 }}
            >
              <GenerationPortal
                userName={formData.name}
                onComplete={handleGenerationPortalComplete}
              />
            </motion.div>
          )}

          {currentStage === 'profile' && visionResult && (
            <motion.div
              key="profile-stage"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: 'easeOut' }}
            >
              <FutureProfile
                userData={formData}
                visionResult={visionResult}
                onRecreate={handleRecreate}
              />
              <FinalSection
                onRecreate={handleRecreate}
                onScrollToTop={scrollToTop}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

