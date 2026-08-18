export interface UserProfileInput {
  name: string;
  dreamCareer: string;
  biggestGoal: string;
  hobbies: string[];
  placesTravelled: string[];
  projects: string[];
  achievements: string[];
}

export interface TimelineItem {
  stage: string;
  label: string;
  subtitle: string;
  description: string;
  status: 'completed' | 'active' | 'upcoming';
  timeframe: string;
  iconType: 'today' | 'learning' | 'building' | 'growing' | 'achieving' | 'future';
  milestoneDetail?: string;
}

export interface FutureVisionResult {
  archetype: {
    title: string;
    description: string;
    dominantTrait: string;
    rarityScore: string;
    element: string;
  };
  personalizedQuote: string;
  futureManifesto: string;
  futureCareerTitle: string;
  futureSummary: string;
  timeline: TimelineItem[];
  superpower: string;
  cosmicCoordinates: {
    chronosYear: string;
    destinyIndex: number;
    innovationScore: number;
    impactSector: string;
  };
  aiGenerated: boolean;
}
