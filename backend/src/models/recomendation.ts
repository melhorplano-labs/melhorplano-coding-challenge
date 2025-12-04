import { Plan } from "./plan";

export enum UserProfile {
  WORK = "WORK", 
  BASIC = "BASIC",
}

export interface UserPreferences {
  city: string;
  maxPrice?: number;
  profile?: UserProfile;
  operator?: string;
}

export interface ScoredPlan extends Plan {
  score: number;
  matchReasons: string[];
  isBestFit: boolean;
}