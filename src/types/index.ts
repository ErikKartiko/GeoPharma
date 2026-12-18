export type LocationId = "rumah" | "apotek" | "puskesmas" | "sekolah" | "masyarakat";

export interface LocationProperties {
  id: LocationId;
  name: string;
  shortName: string;
  category: string;
  description: string;
  emoji: string;
  color: string;
  area: string;
  simulation: true;
}

export interface LocationFeature {
  type: "Feature";
  properties: LocationProperties;
  geometry: {
    type: "Point";
    /** GeoJSON order: [longitude, latitude] */
    coordinates: [number, number];
  };
}

export interface LocationCollection {
  type: "FeatureCollection";
  features: LocationFeature[];
}

export interface EduLocation extends LocationProperties {
  lat: number;
  lng: number;
}

export interface QuizQuestionData {
  id: string;
  focus: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanation: string;
}

export interface Mission {
  id: LocationId;
  title: string;
  category: string;
  objective: string;
  scenario: string[];
  learningObjectives: string[];
  instructions: string[];
  questions: QuizQuestionData[];
  takeaway: string;
  summary: string;
}

export type AchievementIcon = "compass" | "shield" | "pill" | "book" | "crown";

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: AchievementIcon;
}

export interface MissionRecord {
  missionId: LocationId;
  correct: number;
  total: number;
  scorePct: number;
  xpEarned: number;
  completedAt: string;
  attempts: number;
  reflection: string;
}

export type ActivityType = "mission" | "replay" | "achievement" | "level" | "profile";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  text: string;
  at: string;
}

export interface PlayerState {
  version: 1;
  name: string;
  onboarded: boolean;
  xp: number;
  level: number;
  completed: Partial<Record<LocationId, MissionRecord>>;
  /** achievement id -> ISO unlock timestamp */
  achievements: Record<string, string>;
  activity: ActivityItem[];
  lastPlayed: string | null;
}

export interface MissionOutcome {
  missionId: LocationId;
  correct: number;
  incorrect: number;
  total: number;
  scorePct: number;
  xpEarned: number;
  firstCompletion: boolean;
  newAchievements: string[];
  previousLevel: number;
  newLevel: number;
  totalXp: number;
}
