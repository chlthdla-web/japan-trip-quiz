export type CityId = 'Osaka' | 'Tokyo' | 'Kyoto' | 'Fukuoka';

export type CityWeights = Record<CityId, number>;

export interface QuizOption {
  id: string;
  label: string;
  detail: string;
  weights: CityWeights;
}

export interface QuizQuestion {
  id: string;
  indexLabel: string;
  category: string;
  prompt: string;
  subtitle: string;
  options: QuizOption[];
}

export interface ItinerarySlot {
  period: string;
  time: string;
  title: string;
  neighborhood: string;
  description: string;
}

export interface DaySchedule {
  day: 1 | 2 | 3;
  label: string;
  themeTitle: string;
  summary: string;
  slots: ItinerarySlot[];
}

export interface NeighborhoodPick {
  name: string;
  role: string;
  description: string;
}

export interface CityProfile {
  id: CityId;
  nameKo: string;
  nameEn: string;
  nameJp: string;
  issueTag: string;
  headline: string;
  deck: string;
  curatorEssay: string;
  imagePath: string;
  imageCaption: string;
  keywords: string[];
  paceNote: string;
  bestSeason: string;
  neighborhoods: NeighborhoodPick[];
  itinerary: DaySchedule[];
}

export interface CityScoreEntry {
  city: CityId;
  score: number;
  percentage: number;
  rank: number;
}

export interface ScoreSummary {
  scores: CityWeights;
  ranked: CityScoreEntry[];
  winner: CityId;
  runnerUp: CityId;
  totalPoints: number;
  isTie: boolean;
  tiedCities: CityId[];
}

export type AppView = 'cover' | 'quiz' | 'result' | 'archive';
