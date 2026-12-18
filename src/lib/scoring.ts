export const XP_PER_CORRECT = 10;
export const XP_MISSION_BONUS = 20;
export const MAX_XP_PER_MISSION = 50;
export const XP_PER_LEVEL = 50;
export const MAX_LEVEL = 5;

export const LEVEL_TITLES: Record<number, string> = {
  1: "Pemula",
  2: "Penjelajah",
  3: "Praktisi Muda",
  4: "Apoteker Siaga",
  5: "GeoPharma Master",
};

/** Level 1: 0–49, Level 2: 50–99, Level 3: 100–149, Level 4: 150–199, Level 5: 200+ */
export function levelForXp(xp: number): number {
  const safe = Math.max(0, Math.floor(xp));
  return Math.min(MAX_LEVEL, Math.floor(safe / XP_PER_LEVEL) + 1);
}

export function levelTitle(level: number): string {
  return LEVEL_TITLES[level] ?? LEVEL_TITLES[1];
}

export interface LevelProgress {
  level: number;
  title: string;
  xp: number;
  levelStartXp: number;
  nextLevelXp: number | null;
  xpIntoLevel: number;
  xpToNext: number;
  percent: number;
  isMax: boolean;
}

export function getLevelProgress(xp: number): LevelProgress {
  const safe = Math.max(0, Math.floor(xp));
  const level = levelForXp(safe);
  const levelStartXp = (level - 1) * XP_PER_LEVEL;
  const isMax = level >= MAX_LEVEL;
  const nextLevelXp = isMax ? null : level * XP_PER_LEVEL;
  const xpIntoLevel = safe - levelStartXp;
  return {
    level,
    title: levelTitle(level),
    xp: safe,
    levelStartXp,
    nextLevelXp,
    xpIntoLevel,
    xpToNext: nextLevelXp === null ? 0 : nextLevelXp - safe,
    percent: isMax ? 100 : Math.round((xpIntoLevel / XP_PER_LEVEL) * 100),
    isMax,
  };
}

export function calculateMissionXp(correct: number): number {
  return Math.min(MAX_XP_PER_MISSION, correct * XP_PER_CORRECT + XP_MISSION_BONUS);
}

export function scorePercent(correct: number, total: number): number {
  return total === 0 ? 0 : Math.round((correct / total) * 100);
}

export function scoreMessage(pct: number): string {
  if (pct === 100) return "Luar biasa! Semua jawaban Anda tepat.";
  if (pct >= 67) return "Bagus! Pemahaman Anda sudah baik.";
  if (pct >= 34) return "Cukup baik. Tinjau kembali penjelasan untuk memperkuat pemahaman.";
  return "Jangan khawatir — pelajari penjelasannya dan coba ulangi misi ini.";
}
