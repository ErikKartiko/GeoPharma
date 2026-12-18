"use client";

import { achievements } from "@/data/achievements";
import { useGame } from "@/lib/game-context";
import { AchievementCard } from "./AchievementCard";

export function AchievementList({ compact = false }: { compact?: boolean }) {
  const { state } = useGame();
  return (
    <div className={`grid gap-3 ${compact ? "" : "md:grid-cols-2"}`}>
      {achievements.map((a) => (
        <AchievementCard
          key={a.id}
          achievement={a}
          unlockedAt={state.achievements[a.id]}
          compact={compact}
        />
      ))}
    </div>
  );
}
