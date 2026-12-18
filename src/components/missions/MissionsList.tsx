"use client";

import { getLocation } from "@/data/locations";
import { missions } from "@/data/missions";
import { useGame } from "@/lib/game-context";
import { MissionCard } from "./MissionCard";

export function MissionsList() {
  const { state } = useGame();
  return (
    <div className="gp-fade-up grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {missions.map((m, i) => {
        const location = getLocation(m.id);
        if (!location) return null;
        return (
          <MissionCard key={m.id} mission={m} location={location} record={state.completed[m.id]} index={i} />
        );
      })}
    </div>
  );
}
