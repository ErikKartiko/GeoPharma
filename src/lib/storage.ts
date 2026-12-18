import { achievements } from "@/data/achievements";
import { LOCATION_IDS } from "@/data/locations";
import { getLevelProgress } from "@/lib/scoring";
import type {
  ActivityItem,
  ActivityType,
  LocationId,
  MissionRecord,
  PlayerState,
} from "@/types";

export const STORAGE_KEY = "geopharma-quest:v1";
export const GUEST_NAME = "Tamu";
const MAX_ACTIVITY = 20;
const ACTIVITY_TYPES: ActivityType[] = ["mission", "replay", "achievement", "level", "profile"];

export function createInitialState(): PlayerState {
  return {
    version: 1,
    name: GUEST_NAME,
    onboarded: false,
    xp: 0,
    level: 1,
    completed: {},
    achievements: {},
    activity: [],
    lastPlayed: null,
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function str(value: unknown, fallback = ""): string {
  return typeof value === "string" ? value : fallback;
}

function num(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function validDate(value: unknown): string | null {
  if (typeof value !== "string") return null;
  return Number.isNaN(Date.parse(value)) ? null : value;
}

/** Defensive parser: any malformed or missing part falls back to safe defaults. */
export function sanitizeState(raw: unknown): PlayerState {
  const base = createInitialState();
  if (!isRecord(raw)) return base;

  const name = str(raw.name).trim().slice(0, 30);
  base.name = name || GUEST_NAME;
  base.onboarded = raw.onboarded === true;

  if (isRecord(raw.completed)) {
    for (const id of LOCATION_IDS) {
      const rec = raw.completed[id];
      if (!isRecord(rec)) continue;
      const total = Math.max(1, Math.round(num(rec.total, 3)));
      const correct = Math.min(total, Math.max(0, Math.round(num(rec.correct))));
      const record: MissionRecord = {
        missionId: id,
        correct,
        total,
        scorePct: Math.round((correct / total) * 100),
        xpEarned: Math.min(50, Math.max(0, Math.round(num(rec.xpEarned)))),
        completedAt: validDate(rec.completedAt) ?? new Date().toISOString(),
        attempts: Math.max(1, Math.round(num(rec.attempts, 1))),
        reflection: str(rec.reflection).slice(0, 1000),
      };
      base.completed[id as LocationId] = record;
    }
  }

  if (isRecord(raw.achievements)) {
    for (const a of achievements) {
      const at = validDate(raw.achievements[a.id]);
      if (at) base.achievements[a.id] = at;
    }
  }

  if (Array.isArray(raw.activity)) {
    const items: ActivityItem[] = [];
    for (const item of raw.activity) {
      if (!isRecord(item)) continue;
      const at = validDate(item.at);
      const type = item.type as ActivityType;
      if (!at || !ACTIVITY_TYPES.includes(type)) continue;
      items.push({ id: str(item.id, `${at}-${items.length}`), type, text: str(item.text), at });
    }
    base.activity = items.slice(0, MAX_ACTIVITY);
  }

  // XP is always derived from mission records so it can never be inflated or duplicated.
  base.xp = Object.values(base.completed).reduce((sum, r) => sum + (r?.xpEarned ?? 0), 0);
  base.level = getLevelProgress(base.xp).level;
  base.lastPlayed = validDate(raw.lastPlayed);
  return base;
}

export function loadState(): PlayerState {
  if (typeof window === "undefined") return createInitialState();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    return sanitizeState(JSON.parse(raw));
  } catch {
    return createInitialState();
  }
}

export function saveState(state: PlayerState): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Storage may be unavailable (private mode / quota). Gameplay continues in memory.
  }
}

export function clearState(): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore
  }
}

export const MAX_ACTIVITY_ITEMS = MAX_ACTIVITY;
