import { AnalyzerState, ExerciseType } from "./lib/exercise-analyzer";

export interface DailyMission {
  id: string;
  title: string;
  description: string;
  type: "STRIKES" | "COMBO" | "CALORIES" | "ZEN" | "SLIPS" | "SQUATS";
  target: number;
  current: number;
  xpReward: number;
  completed: boolean;
  claimed: boolean;
}

export interface LearningSession {
  id: string;
  title: string;
  duration: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  description: string;
  instructions: string[];
  tips: string;
  exerciseType: ExerciseType;
  targetStrikesNeeded: number;
}

export interface WorkoutHistoryItem {
  id: string;
  date: string;
  exercise: string;
  duration: string;
  strikes: number;
  calories: number;
  xpEarned: number;
}

export interface TargetZone {
  id: string;
  name: string;
  x: number; // 0 to 1 relative
  y: number; // 0 to 1 relative
  radius: number; // pixel radius style
  type: "LEFT_PUNCH" | "RIGHT_PUNCH" | "DODGE" | "GUARD";
  active: boolean;
}

export interface TitleUnlock {
  id: string;
  title: string;
  requirement: string;
  unlocked: boolean;
}
