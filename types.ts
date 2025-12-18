
export interface RunData {
  id: string;
  date: string;
  distance: number; // km
  duration: number; // seconds
  pace: string; // min/km
  avgHeartRate: number;
  maxHeartRate: number;
  calories: number;
  steps: number;
  cadence: number; // steps/min
  route?: string;
}

export interface HealthStats {
  restingHR: number;
  vo2Max: number;
  sleepHours: number;
  stressLevel: number;
  recoveryStatus: number; // 0-100
}

export interface AIAnalysis {
  summary: string;
  trainingEffect: string;
  recoverySuggestion: string;
  nextWorkoutPlan: string;
  potentialRisks: string[];
}

export enum AppTab {
  DASHBOARD = 'dashboard',
  HISTORY = 'history',
  COACH = 'coach',
  SETTINGS = 'settings'
}
