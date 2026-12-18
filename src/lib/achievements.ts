import { achievements } from "@/data/achievements";
import { TOTAL_MISSIONS } from "@/data/missions";
import type { LocationId, PlayerState } from "@/types";

function completedIds(state: PlayerState): LocationId[] {
  return Object.keys(state.completed) as LocationId[];
}

/** Returns the ids of every achievement whose condition is currently satisfied. */
export function evaluateAchievements(state: PlayerState): string[] {
  const done = completedIds(state);
  const has = (id: LocationId) => done.includes(id);
  const unlocked: string[] = [];

  if (done.length >= 1) unlocked.push("penjelajah-pemula");
  if (has("rumah")) unlocked.push("penjaga-obat");
  if (has("puskesmas")) unlocked.push("sahabat-antibiotik");
  if (done.length >= 3) unlocked.push("pembelajar-aktif");
  if (done.length >= TOTAL_MISSIONS) unlocked.push("geopharma-master");

  return unlocked.filter((id) => achievements.some((a) => a.id === id));
}

export function isUnlocked(state: PlayerState, id: string): boolean {
  return Boolean(state.achievements[id]);
}
