import { getAchievement } from "@/data/achievements";
import { evaluateAchievements } from "@/lib/achievements";
import {
  calculateMissionXp,
  getLevelProgress,
  scorePercent,
} from "@/lib/scoring";
import { GUEST_NAME, MAX_ACTIVITY_ITEMS } from "@/lib/storage";
import type {
  ActivityItem,
  ActivityType,
  Mission,
  MissionOutcome,
  MissionRecord,
  PlayerState,
} from "@/types";

function makeActivity(type: ActivityType, text: string, at: string, salt: string): ActivityItem {
  return { id: `${at}-${type}-${salt}`, type, text, at };
}

function pushActivity(state: PlayerState, items: ActivityItem[]): ActivityItem[] {
  return [...items.reverse(), ...state.activity].slice(0, MAX_ACTIVITY_ITEMS);
}

export function countCorrect(mission: Mission, answers: (number | null)[]): number {
  return mission.questions.reduce(
    (sum, q, i) => sum + (answers[i] === q.correctIndex ? 1 : 0),
    0,
  );
}

/**
 * Pure function: applies a finished mission attempt to the player state.
 * XP is awarded only for the first completion of a mission; replays never grant XP.
 */
export function applyMissionCompletion(
  state: PlayerState,
  mission: Mission,
  answers: (number | null)[],
  now: Date = new Date(),
): { state: PlayerState; outcome: MissionOutcome } {
  const at = now.toISOString();
  const total = mission.questions.length;
  const correct = countCorrect(mission, answers);
  const scorePct = scorePercent(correct, total);
  const existing = state.completed[mission.id];
  const firstCompletion = !existing;
  const xpEarned = firstCompletion ? calculateMissionXp(correct) : 0;
  const previousLevel = state.level;

  const completed = { ...state.completed };
  if (firstCompletion) {
    const record: MissionRecord = {
      missionId: mission.id,
      correct,
      total,
      scorePct,
      xpEarned,
      completedAt: at,
      attempts: 1,
      reflection: "",
    };
    completed[mission.id] = record;
  } else if (existing) {
    completed[mission.id] = { ...existing, attempts: existing.attempts + 1 };
  }

  const xp = firstCompletion ? state.xp + xpEarned : state.xp;
  const level = getLevelProgress(xp).level;

  const draft: PlayerState = { ...state, completed, xp, level, lastPlayed: at };

  const unlockedNow = evaluateAchievements(draft);
  const newAchievements = unlockedNow.filter((id) => !state.achievements[id]);
  const achievementsMap = { ...state.achievements };
  for (const id of newAchievements) achievementsMap[id] = at;

  const events: ActivityItem[] = [];
  if (firstCompletion) {
    events.push(
      makeActivity(
        "mission",
        `Menyelesaikan misi “${mission.title}” dengan skor ${scorePct}% (+${xpEarned} XP)`,
        at,
        "m",
      ),
    );
  } else {
    events.push(
      makeActivity(
        "replay",
        `Mengulas kembali misi “${mission.title}” (skor ${scorePct}%, tanpa XP tambahan)`,
        at,
        "r",
      ),
    );
  }
  for (const id of newAchievements) {
    const a = getAchievement(id);
    if (a) events.push(makeActivity("achievement", `Membuka pencapaian “${a.name}”`, at, id));
  }
  if (level > previousLevel) {
    events.push(makeActivity("level", `Naik ke Level ${level}`, at, "l"));
  }

  const next: PlayerState = {
    ...draft,
    achievements: achievementsMap,
    activity: pushActivity(state, events),
  };

  return {
    state: next,
    outcome: {
      missionId: mission.id,
      correct,
      incorrect: total - correct,
      total,
      scorePct,
      xpEarned,
      firstCompletion,
      newAchievements,
      previousLevel,
      newLevel: level,
      totalXp: xp,
    },
  };
}

export function applyReflection(state: PlayerState, missionId: Mission["id"], text: string): PlayerState {
  const record = state.completed[missionId];
  if (!record) return state;
  return {
    ...state,
    completed: { ...state.completed, [missionId]: { ...record, reflection: text.slice(0, 1000) } },
  };
}

export function applyName(state: PlayerState, rawName: string | null, now: Date = new Date()): PlayerState {
  const name = (rawName ?? "").trim().slice(0, 30);
  const finalName = name || GUEST_NAME;
  const at = now.toISOString();
  const activity =
    name && name !== state.name
      ? pushActivity(state, [makeActivity("profile", `Nama pemain diatur menjadi “${finalName}”`, at, "p")])
      : state.activity;
  return { ...state, name: finalName, onboarded: true, activity };
}
