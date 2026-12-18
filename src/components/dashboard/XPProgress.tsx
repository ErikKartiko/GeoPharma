import { Sparkles } from "lucide-react";
import { getLevelProgress } from "@/lib/scoring";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function XPProgress({ xp }: { xp: number }) {
  const p = getLevelProgress(xp);
  return (
    <div>
      <div className="mb-2 flex items-end justify-between gap-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
            Level {p.level} · {p.title}
          </p>
          <p className="flex items-center gap-1.5 text-2xl font-bold text-navy-900">
            <Sparkles className="h-5 w-5 text-amber-500" aria-hidden />
            {p.xp} XP
          </p>
        </div>
        <p className="text-right text-xs text-slate-500">
          {p.isMax
            ? "Level maksimum tercapai 🎉"
            : `${p.xpToNext} XP lagi menuju Level ${p.level + 1}`}
        </p>
      </div>
      <ProgressBar
        value={p.percent}
        label="Progres XP menuju level berikutnya"
        className="h-3 bg-navy-100"
        barClassName="from-amber-400 via-teal-400 to-sky-500"
      />
      <div className="mt-1 flex justify-between text-[11px] text-slate-400">
        <span>{p.levelStartXp} XP</span>
        <span>{p.nextLevelXp === null ? "200+ XP" : `${p.nextLevelXp} XP`}</span>
      </div>
    </div>
  );
}
