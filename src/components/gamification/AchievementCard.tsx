import { BookOpenCheck, Compass, Crown, Lock, Pill, ShieldCheck, type LucideIcon } from "lucide-react";
import type { Achievement, AchievementIcon } from "@/types";

const icons: Record<AchievementIcon, LucideIcon> = {
  compass: Compass,
  shield: ShieldCheck,
  pill: Pill,
  book: BookOpenCheck,
  crown: Crown,
};

interface AchievementCardProps {
  achievement: Achievement;
  unlockedAt?: string;
  compact?: boolean;
}

export function AchievementCard({ achievement, unlockedAt, compact = false }: AchievementCardProps) {
  const unlocked = Boolean(unlockedAt);
  const Icon = icons[achievement.icon];

  return (
    <div
      className={`flex items-center gap-4 rounded-2xl border p-4 transition-all duration-200 ${
        unlocked
          ? "border-teal-200 bg-gradient-to-br from-white to-teal-50 shadow-sm hover:-translate-y-0.5 hover:shadow-md"
          : "border-slate-200 bg-slate-50/80"
      }`}
      aria-label={`${achievement.name} — ${unlocked ? "terbuka" : "terkunci"}`}
    >
      <div
        className={`flex shrink-0 items-center justify-center rounded-2xl ${compact ? "h-11 w-11" : "h-14 w-14"} ${
          unlocked
            ? "bg-gradient-to-br from-amber-300 to-amber-500 text-white shadow-md shadow-amber-500/30"
            : "bg-slate-200 text-slate-400"
        }`}
      >
        {unlocked ? (
          <Icon className={compact ? "h-5 w-5" : "h-7 w-7"} aria-hidden />
        ) : (
          <Lock className={compact ? "h-4 w-4" : "h-6 w-6"} aria-hidden />
        )}
      </div>
      <div className="min-w-0">
        <h3 className={`font-semibold ${unlocked ? "text-navy-900" : "text-slate-500"}`}>
          {achievement.name}
        </h3>
        <p className={`text-sm ${unlocked ? "text-slate-600" : "text-slate-400"}`}>
          {achievement.description}
        </p>
        {!compact && (
          <p
            className={`mt-1 text-xs font-medium ${unlocked ? "text-teal-700" : "text-slate-400"}`}
          >
            {unlocked
              ? `Terbuka ${new Date(unlockedAt as string).toLocaleDateString("id-ID", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}`
              : "Terkunci"}
          </p>
        )}
      </div>
    </div>
  );
}
