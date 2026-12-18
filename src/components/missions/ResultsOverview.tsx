"use client";

import Link from "next/link";
import { CheckCircle2, Clock, Map as MapIcon, NotebookPen, Sparkles, Trophy } from "lucide-react";
import { getLocation } from "@/data/locations";
import { missions, TOTAL_MISSIONS } from "@/data/missions";
import { useGame } from "@/lib/game-context";
import { getLevelProgress } from "@/lib/scoring";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function ResultsOverview() {
  const { state } = useGame();
  const records = missions.flatMap((m) => {
    const r = state.completed[m.id];
    return r ? [{ mission: m, record: r }] : [];
  });

  if (records.length === 0) {
    return (
      <EmptyState
        icon={<Trophy className="h-6 w-6" />}
        title="Belum ada hasil permainan"
        description="Selesaikan misi pertama Anda di peta untuk melihat skor, XP, dan refleksi pembelajaran di sini."
        action={
          <Link
            href="/map"
            className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 px-5 py-3 text-sm font-bold text-white shadow-md"
          >
            <MapIcon className="h-4 w-4" aria-hidden />
            Mulai Eksplorasi
          </Link>
        }
      />
    );
  }

  const avg = Math.round(records.reduce((s, r) => s + r.record.scorePct, 0) / records.length);
  const totalCorrect = records.reduce((s, r) => s + r.record.correct, 0);
  const totalQuestions = records.reduce((s, r) => s + r.record.total, 0);
  const level = getLevelProgress(state.xp);

  return (
    <div className="gp-fade-up space-y-6">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[
          { label: "Total XP", value: `${state.xp}`, sub: `Level ${level.level} · ${level.title}` },
          { label: "Misi selesai", value: `${records.length}/${TOTAL_MISSIONS}`, sub: "Penyelesaian misi" },
          { label: "Rata-rata skor", value: `${avg}%`, sub: "Seluruh misi selesai" },
          { label: "Jawaban benar", value: `${totalCorrect}/${totalQuestions}`, sub: "Seluruh pertanyaan" },
        ].map((s) => (
          <div key={s.label} className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-100">
            <p className="text-2xl font-bold text-navy-900">{s.value}</p>
            <p className="text-sm font-medium text-slate-600">{s.label}</p>
            <p className="text-xs text-slate-400">{s.sub}</p>
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {records.map(({ mission, record }) => {
          const loc = getLocation(mission.id);
          return (
            <article
              key={mission.id}
              className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy-100 sm:p-6"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="flex items-center gap-3">
                  <span
                    className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl"
                    style={{ background: `${loc?.color}22` }}
                    aria-hidden
                  >
                    {loc?.emoji}
                  </span>
                  <div>
                    <h2 className="font-bold text-navy-900">{mission.title}</h2>
                    <p className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="h-3.5 w-3.5" aria-hidden />
                      {new Date(record.completedAt).toLocaleString("id-ID", {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                      · {record.attempts}× dimainkan
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 text-sm font-semibold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-emerald-700">
                    <CheckCircle2 className="h-4 w-4" aria-hidden />
                    {record.correct} benar · {record.total - record.correct} salah
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-amber-700">
                    <Sparkles className="h-4 w-4" aria-hidden />+{record.xpEarned} XP
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-center gap-3">
                <ProgressBar value={record.scorePct} label={`Skor ${mission.title}`} />
                <span className="w-12 text-right text-sm font-bold text-navy-900">{record.scorePct}%</span>
              </div>
              <div className="mt-4 rounded-2xl bg-teal-50 p-4 text-sm text-teal-900">
                <p className="mb-1 text-xs font-bold uppercase tracking-wider text-teal-700">Pesan kunci</p>
                {mission.takeaway}
              </div>
              <div className="mt-3 rounded-2xl bg-sky-50 p-4 text-sm text-sky-900">
                <p className="mb-1 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-sky-700">
                  <NotebookPen className="h-3.5 w-3.5" aria-hidden />
                  Refleksi Anda
                </p>
                {record.reflection ? (
                  <p className="whitespace-pre-wrap">{record.reflection}</p>
                ) : (
                  <p className="text-sky-700/80">
                    Belum ada refleksi.{" "}
                    <Link href={`/missions/${mission.id}`} className="font-semibold underline">
                      Tulis refleksi
                    </Link>{" "}
                    setelah mengulas misi.
                  </p>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
