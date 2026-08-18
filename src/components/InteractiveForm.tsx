import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  ArrowRight,
  ArrowLeft,
  Plus,
  X,
  User,
  Briefcase,
  Target,
  Heart,
  MapPin,
  FolderGit2,
  Trophy,
  Zap,
} from 'lucide-react';
import { UserProfileInput } from '../types';
import { sound } from '../utils/sound';

interface InteractiveFormProps {
  formData: UserProfileInput;
  setFormData: React.Dispatch<React.SetStateAction<UserProfileInput>>;
  onSubmit: () => void;
  onBackToHero: () => void;
  onLoadDemo: () => void;
}

const CAREER_SUGGESTIONS = [
  'Quantum Software Engineer',
  'AI Systems Architect',
  'Deep-Tech Entrepreneur',
  'Product Designer',
  'Biotech Pioneer',
  'Astrophysicist',
  'Creative Director',
  'Cybersecurity Specialist',
  'Health Innovator',
  'Environmental Scientist',
];

const HOBBY_SUGGESTIONS = [
  'Coding',
  'Digital Art',
  'Astronomy',
  'Sci-Fi Reading',
  'Music Production',
  'Rock Climbing',
  'Photography',
  'Robotics',
  'Chess & Strategy',
  'Marathon Running',
];

const PLACE_SUGGESTIONS = [
  'Tokyo, Japan',
  'San Francisco, USA',
  'London, UK',
  'Singapore',
  'Paris, France',
  'Seoul, South Korea',
  'Zurich, Switzerland',
  'Berlin, Germany',
  'Kyoto, Japan',
  'Reykjavik, Iceland',
];

const PROJECT_SUGGESTIONS = [
  'AI-powered Productivity Engine',
  'Autonomous Drone Protocol',
  'Interactive Digital Art Platform',
  'Open-Source Dev Framework',
  'Clean Energy Grid Optimizer',
  'Generative Audio Synthesizer',
  'Neural Network Playground',
];

const ACHIEVEMENT_SUGGESTIONS = [
  '1st Place in Global Hackathon',
  'Published Research Paper in Applied AI',
  'Built a platform with 10,000+ users',
  'Graduated with First-Class Honors',
  'Mentored 50+ aspiring engineers',
  'Keynote Speaker at Future Tech Summit',
];

export const InteractiveForm: React.FC<InteractiveFormProps> = ({
  formData,
  setFormData,
  onSubmit,
  onBackToHero,
  onLoadDemo,
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 7;

  // Local inputs for multi-item fields
  const [hobbyInput, setHobbyInput] = useState('');
  const [placeInput, setPlaceInput] = useState('');
  const [projectInput, setProjectInput] = useState('');
  const [achievementInput, setAchievementInput] = useState('');
  const [validationError, setValidationError] = useState('');

  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
    setValidationError('');
  }, [currentStep]);

  const handleNext = () => {
    if (currentStep === 1 && !formData.name.trim()) {
      setValidationError('Please enter your name to proceed.');
      return;
    }
    if (currentStep === 2 && !formData.dreamCareer.trim()) {
      setValidationError('Please specify your dream career.');
      return;
    }
    if (currentStep === 3 && !formData.biggestGoal.trim()) {
      setValidationError('Please enter at least one goal you want to achieve.');
      return;
    }

    setValidationError('');
    sound.playStepNext();

    if (currentStep < totalSteps) {
      setCurrentStep((prev) => prev + 1);
    } else {
      sound.playWarp();
      onSubmit();
    }
  };

  const handlePrev = () => {
    setValidationError('');
    sound.playChirp(450);
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    } else {
      onBackToHero();
    }
  };

  const addItem = (
    field: 'hobbies' | 'placesTravelled' | 'projects' | 'achievements',
    value: string,
    clearFn: () => void
  ) => {
    const trimmed = value.trim();
    if (!trimmed) return;
    if (!formData[field].includes(trimmed)) {
      setFormData((prev) => ({
        ...prev,
        [field]: [...prev[field], trimmed],
      }));
      sound.playChirp(750, 0.04);
    }
    clearFn();
  };

  const removeItem = (
    field: 'hobbies' | 'placesTravelled' | 'projects' | 'achievements',
    indexToRemove: number
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: prev[field].filter((_, i) => i !== indexToRemove),
    }));
    sound.playChirp(350, 0.04);
  };

  const getStepInfo = () => {
    switch (currentStep) {
      case 1:
        return {
          stage: 'Identity Initialization',
          question: 'What should we call you?',
          subtext: 'Your future begins with your true name.',
          icon: <User className="w-5 h-5 text-cyan-400" />,
        };
      case 2:
        return {
          stage: 'Career Identification',
          question: 'What do you dream of becoming?',
          subtext: 'Define the vocation of your future self.',
          icon: <Briefcase className="w-5 h-5 text-indigo-400" />,
        };
      case 3:
        return {
          stage: 'Mission Trajectory',
          question: 'What is one goal you absolutely want to achieve?',
          subtext: 'The milestone that defines your greatest ambition.',
          icon: <Target className="w-5 h-5 text-purple-400" />,
        };
      case 4:
        return {
          stage: 'Passions & Energy',
          question: 'What do you love doing?',
          subtext: 'Add your passions, creative crafts and hobbies.',
          icon: <Heart className="w-5 h-5 text-pink-400" />,
        };
      case 5:
        return {
          stage: 'Global Footprint',
          question: 'Where have you travelled?',
          subtext: 'Add the cities or countries that expanded your horizons.',
          icon: <MapPin className="w-5 h-5 text-sky-400" />,
        };
      case 6:
        return {
          stage: 'Builds & Innovations',
          question: 'What have you created?',
          subtext: 'Add the projects, apps, art, or prototypes you built.',
          icon: <FolderGit2 className="w-5 h-5 text-emerald-400" />,
        };
      case 7:
        return {
          stage: 'Victories & Milestones',
          question: 'What are you proud of?',
          subtext: 'Admire yourself—add achievements and hurdles overcome.',
          icon: <Trophy className="w-5 h-5 text-amber-400" />,
        };
      default:
        return {
          stage: 'Identity Initialization',
          question: 'What should we call you?',
          subtext: 'Your future begins with your true name.',
          icon: <User className="w-5 h-5 text-cyan-400" />,
        };
    }
  };

  const info = getStepInfo();

  return (
    <section
      id="form-section"
      className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 py-24 z-10 perspective-1000"
    >
      <div className="w-full max-w-2xl mx-auto preserve-3d">
        {/* Section Intro Title */}
        <div className="text-center mb-8 depth-layer-mid">
          <p className="text-cyan-400 text-xs font-bold uppercase tracking-[0.3em] mb-2">
            STAGE: {info.stage}
          </p>
          <h2 className="font-orbitron font-bold text-3xl sm:text-4xl text-white tracking-tight">
            Let’s Build Your Future.
          </h2>
          <p className="text-slate-400 text-sm mt-1">
            Tell us a little about the person you are becoming.
          </p>
        </div>

        {/* Frosted Glass Step Card from Design Blueprint with 3D Depth */}
        <div className="backdrop-blur-2xl bg-white/[0.04] border border-white/10 rounded-[36px] sm:rounded-[40px] p-6 sm:p-10 shadow-2xl relative overflow-hidden flex flex-col preserve-3d">
          {/* Watermark Step Number in corner with 3D Parallax Depth */}
          <div className="absolute top-0 right-0 p-8 opacity-15 pointer-events-none select-none depth-layer-back">
            <span className="font-orbitron font-black text-6xl sm:text-7xl text-slate-300">
              0{currentStep}
            </span>
          </div>

          <div className="relative z-10 flex flex-col justify-between min-h-[380px] depth-layer-front">
            {/* Step Question Header */}
            <div className="mb-8">
              <div className="flex items-center justify-between mb-2">
                <span className="text-cyan-400 text-[11px] uppercase tracking-widest font-mono font-semibold">
                  Stage 0{currentStep} // {info.stage}
                </span>
                <button
                  type="button"
                  onClick={() => {
                    sound.playChirp(700);
                    onLoadDemo();
                  }}
                  className="text-slate-400 hover:text-cyan-300 text-[11px] font-mono underline cursor-pointer"
                >
                  ✦ Load Sample
                </button>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                {info.question}
              </h3>
              <p className="text-slate-400 text-xs sm:text-sm mt-1">{info.subtext}</p>
            </div>

            {/* Step Content Area */}
            <div className="flex-1 flex flex-col justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  {/* Step 1: Name */}
                  {currentStep === 1 && (
                    <div className="space-y-4">
                      <div className="relative">
                        <input
                          id="input-user-name"
                          ref={inputRef as any}
                          type="text"
                          value={formData.name}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, name: e.target.value }))
                          }
                          onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                          placeholder="e.g. Yadhavi, Alex, Maya, Jordan..."
                          className="w-full bg-white/5 border-b-2 border-slate-700 py-3.5 px-3 text-2xl font-light text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors rounded-t-xl"
                        />
                        <div className="absolute right-3 bottom-3.5 pointer-events-none">
                          <Zap className="w-5 h-5 text-cyan-400 opacity-60" />
                        </div>
                      </div>
                      <p className="text-xs text-slate-500 font-mono">
                        ✦ Enter your name and click Next Phase to proceed.
                      </p>
                    </div>
                  )}

                  {/* Step 2: Dream Career */}
                  {currentStep === 2 && (
                    <div className="space-y-4">
                      <div className="relative">
                        <input
                          id="input-dream-career"
                          ref={inputRef as any}
                          type="text"
                          value={formData.dreamCareer}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, dreamCareer: e.target.value }))
                          }
                          onKeyDown={(e) => e.key === 'Enter' && handleNext()}
                          placeholder="e.g. Quantum Software Engineer"
                          className="w-full bg-white/5 border-b-2 border-slate-700 py-3.5 px-3 text-2xl font-light text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors rounded-t-xl"
                        />
                        <div className="absolute right-3 bottom-3.5 pointer-events-none">
                          <Briefcase className="w-5 h-5 text-cyan-400 opacity-60" />
                        </div>
                      </div>

                      {/* Suggestion Chips */}
                      <div>
                        <span className="text-xs font-semibold uppercase text-slate-500 tracking-wider block mb-2">
                          ✦ Quick Ideas:
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {CAREER_SUGGESTIONS.map((career) => (
                            <button
                              key={career}
                              type="button"
                              onClick={() => {
                                setFormData((prev) => ({ ...prev, dreamCareer: career }));
                                sound.playChirp(700, 0.03);
                              }}
                              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all cursor-pointer ${
                                formData.dreamCareer === career
                                  ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200 hover:bg-white/10'
                              }`}
                            >
                              {career}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Step 3: Biggest Goal */}
                  {currentStep === 3 && (
                    <div className="space-y-4">
                      <textarea
                        id="input-biggest-goal"
                        ref={inputRef as any}
                        rows={3}
                        value={formData.biggestGoal}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, biggestGoal: e.target.value }))
                        }
                        placeholder="e.g. Build an autonomous system that empowers global learning and solves climate challenges..."
                        className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 text-base sm:text-lg font-light text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400 transition-colors resize-none"
                      />
                      <div className="flex flex-wrap gap-2">
                        {[
                          'Launch an impactful tech startup',
                          'Become a world-class AI researcher',
                          'Design sustainable smart cities',
                          'Direct an award-winning creative studio',
                        ].map((g) => (
                          <button
                            key={g}
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({ ...prev, biggestGoal: g }));
                              sound.playChirp(720, 0.03);
                            }}
                            className="px-3 py-1 rounded-xl text-xs bg-white/5 border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
                          >
                            + {g}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 4: Hobbies */}
                  {currentStep === 4 && (
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <input
                          id="input-hobby"
                          ref={inputRef as any}
                          type="text"
                          value={hobbyInput}
                          onChange={(e) => setHobbyInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addItem('hobbies', hobbyInput, () => setHobbyInput(''));
                            }
                          }}
                          placeholder="Add a passion (e.g. Coding, Astronomy)..."
                          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            addItem('hobbies', hobbyInput, () => setHobbyInput(''))
                          }
                          className="px-5 py-3 rounded-2xl bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 font-semibold text-xs uppercase tracking-wider hover:bg-cyan-500/30 transition-all cursor-pointer"
                        >
                          Add
                        </button>
                      </div>

                      {/* Selected Tags */}
                      <div className="min-h-[50px] p-3 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap gap-2 items-center">
                        {formData.hobbies.length === 0 ? (
                          <span className="text-xs text-slate-500 italic">
                            No hobbies added yet. Type above or select quick tags.
                          </span>
                        ) : (
                          formData.hobbies.map((h, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-cyan-500/15 border border-cyan-500/30 text-cyan-300 shadow-sm"
                            >
                              <span>{h}</span>
                              <button
                                type="button"
                                onClick={() => removeItem('hobbies', i)}
                                className="hover:text-red-400 transition-colors cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </span>
                          ))
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {HOBBY_SUGGESTIONS.map((h) => (
                          <button
                            key={h}
                            type="button"
                            onClick={() => {
                              if (!formData.hobbies.includes(h)) {
                                setFormData((prev) => ({
                                  ...prev,
                                  hobbies: [...prev.hobbies, h],
                                }));
                                sound.playChirp(680, 0.03);
                              }
                            }}
                            className="px-2.5 py-1 rounded-xl text-xs bg-white/5 border border-white/10 text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
                          >
                            + {h}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 5: Places Travelled */}
                  {currentStep === 5 && (
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <input
                          id="input-place"
                          ref={inputRef as any}
                          type="text"
                          value={placeInput}
                          onChange={(e) => setPlaceInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addItem('placesTravelled', placeInput, () => setPlaceInput(''));
                            }
                          }}
                          placeholder="Add destination (e.g. Tokyo, San Francisco)..."
                          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            addItem('placesTravelled', placeInput, () => setPlaceInput(''))
                          }
                          className="px-5 py-3 rounded-2xl bg-sky-500/20 border border-sky-500/50 text-sky-400 font-semibold text-xs uppercase tracking-wider hover:bg-sky-500/30 transition-all cursor-pointer"
                        >
                          Add
                        </button>
                      </div>

                      <div className="min-h-[50px] p-3 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap gap-2 items-center">
                        {formData.placesTravelled.length === 0 ? (
                          <span className="text-xs text-slate-500 italic">
                            No places added yet. Add cities or countries that inspired you.
                          </span>
                        ) : (
                          formData.placesTravelled.map((p, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-sky-500/15 border border-sky-500/30 text-sky-300 shadow-sm"
                            >
                              <MapPin className="w-3 h-3 text-sky-400" />
                              <span>{p}</span>
                              <button
                                type="button"
                                onClick={() => removeItem('placesTravelled', i)}
                                className="hover:text-red-400 transition-colors cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </span>
                          ))
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {PLACE_SUGGESTIONS.map((pl) => (
                          <button
                            key={pl}
                            type="button"
                            onClick={() => {
                              if (!formData.placesTravelled.includes(pl)) {
                                setFormData((prev) => ({
                                  ...prev,
                                  placesTravelled: [...prev.placesTravelled, pl],
                                }));
                                sound.playChirp(700, 0.03);
                              }
                            }}
                            className="px-2.5 py-1 rounded-xl text-xs bg-white/5 border border-white/10 text-slate-400 hover:text-sky-300 hover:border-sky-500/40 transition-all"
                          >
                            + {pl}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 6: Projects */}
                  {currentStep === 6 && (
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <input
                          id="input-project"
                          ref={inputRef as any}
                          type="text"
                          value={projectInput}
                          onChange={(e) => setProjectInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addItem('projects', projectInput, () => setProjectInput(''));
                            }
                          }}
                          placeholder="Add project, build, app, or prototype..."
                          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            addItem('projects', projectInput, () => setProjectInput(''))
                          }
                          className="px-5 py-3 rounded-2xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-400 font-semibold text-xs uppercase tracking-wider hover:bg-emerald-500/30 transition-all cursor-pointer"
                        >
                          Add
                        </button>
                      </div>

                      <div className="min-h-[50px] p-3 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap gap-2 items-center">
                        {formData.projects.length === 0 ? (
                          <span className="text-xs text-slate-500 italic">
                            No projects listed yet. What have you created or coded?
                          </span>
                        ) : (
                          formData.projects.map((proj, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 shadow-sm"
                            >
                              <FolderGit2 className="w-3 h-3 text-emerald-400" />
                              <span>{proj}</span>
                              <button
                                type="button"
                                onClick={() => removeItem('projects', i)}
                                className="hover:text-red-400 transition-colors cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </span>
                          ))
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {PROJECT_SUGGESTIONS.map((pr) => (
                          <button
                            key={pr}
                            type="button"
                            onClick={() => {
                              if (!formData.projects.includes(pr)) {
                                setFormData((prev) => ({
                                  ...prev,
                                  projects: [...prev.projects, pr],
                                }));
                                sound.playChirp(720, 0.03);
                              }
                            }}
                            className="px-2.5 py-1 rounded-xl text-xs bg-white/5 border border-white/10 text-slate-400 hover:text-emerald-300 hover:border-emerald-500/40 transition-all"
                          >
                            + {pr}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 7: Achievements */}
                  {currentStep === 7 && (
                    <div className="space-y-4">
                      <div className="flex gap-2">
                        <input
                          id="input-achievement"
                          ref={inputRef as any}
                          type="text"
                          value={achievementInput}
                          onChange={(e) => setAchievementInput(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault();
                              addItem('achievements', achievementInput, () =>
                                setAchievementInput('')
                              );
                            }
                          }}
                          placeholder="Add victory, award, or proud achievement..."
                          className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400"
                        />
                        <button
                          type="button"
                          onClick={() =>
                            addItem('achievements', achievementInput, () =>
                              setAchievementInput('')
                            )
                          }
                          className="px-5 py-3 rounded-2xl bg-amber-500/20 border border-amber-500/50 text-amber-400 font-semibold text-xs uppercase tracking-wider hover:bg-amber-500/30 transition-all cursor-pointer"
                        >
                          Add
                        </button>
                      </div>

                      <div className="min-h-[50px] p-3 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-wrap gap-2 items-center">
                        {formData.achievements.length === 0 ? (
                          <span className="text-xs text-slate-500 italic">
                            Admire yourself—add milestones or battles won.
                          </span>
                        ) : (
                          formData.achievements.map((ach, i) => (
                            <span
                              key={i}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/15 border border-amber-500/30 text-amber-300 shadow-sm"
                            >
                              <Trophy className="w-3 h-3 text-amber-400" />
                              <span>{ach}</span>
                              <button
                                type="button"
                                onClick={() => removeItem('achievements', i)}
                                className="hover:text-red-400 transition-colors cursor-pointer"
                              >
                                <X className="w-3.5 h-3.5" />
                              </button>
                            </span>
                          ))
                        )}
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {ACHIEVEMENT_SUGGESTIONS.map((ac) => (
                          <button
                            key={ac}
                            type="button"
                            onClick={() => {
                              if (!formData.achievements.includes(ac)) {
                                setFormData((prev) => ({
                                  ...prev,
                                  achievements: [...prev.achievements, ac],
                                }));
                                sound.playChirp(740, 0.03);
                              }
                            }}
                            className="px-2.5 py-1 rounded-xl text-xs bg-white/5 border border-white/10 text-slate-400 hover:text-amber-300 hover:border-amber-500/40 transition-all"
                          >
                            + {ac}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Validation Error */}
                  {validationError && (
                    <motion.p
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs font-mono text-rose-400 mt-2 flex items-center gap-1.5"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      {validationError}
                    </motion.p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Frosted Glass Navigation Buttons */}
            <div className="grid grid-cols-2 gap-4 mt-8 pt-6 border-t border-white/10">
              <button
                id="btn-form-prev"
                type="button"
                onClick={handlePrev}
                className="py-4 rounded-2xl bg-white/5 border border-white/10 text-xs font-bold uppercase tracking-widest text-slate-300 hover:bg-white/10 transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>{currentStep === 1 ? 'Intro' : 'Previous'}</span>
              </button>

              <button
                id="btn-form-next"
                type="button"
                onClick={handleNext}
                className="py-4 rounded-2xl bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 text-xs font-bold uppercase tracking-widest hover:bg-cyan-500/30 transition-all shadow-[0_0_20px_rgba(34,211,238,0.15)] cursor-pointer flex items-center justify-center gap-2"
              >
                {currentStep === totalSteps ? (
                  <>
                    <Sparkles className="w-3.5 h-3.5 text-cyan-300" />
                    <span>Synthesize Future</span>
                  </>
                ) : (
                  <>
                    <span>Next Phase</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Frosted Glass Bottom Progress Bar from Theme Blueprint */}
        <div className="mt-8 px-2 flex flex-col gap-3">
          <div className="flex items-center gap-4">
            <div className="text-xs font-mono text-slate-500 tracking-tighter">
              STEP 0{currentStep} / 07
            </div>
            <div className="flex-1 h-[2px] bg-slate-800 rounded-full relative overflow-hidden">
              <div
                className="absolute left-0 top-0 h-full bg-gradient-to-r from-cyan-400 to-violet-500 shadow-[0_0_10px_rgba(34,211,238,0.5)] transition-all duration-500 ease-out"
                style={{
                  width: `${(currentStep / totalSteps) * 100}%`,
                }}
              />
            </div>
            {/* 7 Progress dots from Design HTML */}
            <div className="flex gap-1.5">
              {Array.from({ length: totalSteps }).map((_, idx) => (
                <div
                  key={idx}
                  className={`w-2 h-2 rounded-full transition-all ${
                    idx + 1 <= currentStep
                      ? 'bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.6)]'
                      : 'bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center text-[10px] text-slate-600 uppercase tracking-widest font-mono">
            <span>Powered by Gemini Genesis Engine</span>
            <span>FutureMe Protocol © 2026-2035+</span>
          </div>
        </div>
      </div>
    </section>
  );
};
