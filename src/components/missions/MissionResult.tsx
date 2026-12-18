"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Award,
  CheckCircle2,
  Lightbulb,
  Map as MapIcon,
  NotebookPen,
  RotateCcw,
  Sparkles,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { getAchievement } from "@/data/achievements";
import { missions } from "@/data/missions";
import { levelTitle, scoreMessage } from "@/lib/scoring";
import type { Mission, MissionOutcome } from "@/types";

interface MissionResultProps {
  mission: Mission;
  outcome: MissionOutcome;
  completedIds: string[];
  initialReflection: string;
  onSaveReflection: (text: string) => void;
  onRetry: () => void;
}

export function MissionResult({
  mission,
  outcome,
  completedIds,
  initialReflection,
  onSaveReflection,
  onRetry,
}: MissionResultProps) {
  const [reflection, setReflection] = useState(initialReflection);
  const [saved, setSaved] = useState(Boolean(initialReflection));
  const nextMission = missions.find((m) => m.id !== mission.id && !completedIds.includes(m.id));

  return (
    <div className="gp-fade-up space-y-5">
      <div className="rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-teal-700 p-6 text-white shadow-xl">
        <p className="flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-teal-300">
          <CheckCircle2 className="h-4 w-4" aria-hidden />
          {outcome.firstCompletion ? "Misi Selesai" : "Mode Ulasan Selesai"}
        </p>
        <h2 className="mt-2 text-2xl font-bold">{mission.title}</h2>
        <p className="mt-1 text-sm text-navy-100">{scoreMessage(outcome.scorePct)}</p>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-2xl bg-white/10 p-3 text-center">
            <p className="text-3xl font-extrabold">{outcome.scorePct}%</p>
            <p className="text-xs text-navy-100">Skor</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-3 text-center">
            <p className="flex items-center justify-center gap-1 text-3xl font-extrabold text-emerald-300">
              <CheckCircle2 className="h-5 w-5" aria-hidden />
              {outcome.correct}
            </p>
            <p className="text-xs text-navy-100">Jawaban benar</p>
          </div>
          <div className="rounded-2xl bg-white/10 p-3 text-center">
            <p className="flex items-center justify-center gap-1 text-3xl font-extrabold text-rose-300">
              <XCircle className="h-5 w-5" aria-hidden />
              {outcome.incorrect}
            </p>
            <p className="text-xs text-navy-100">Jawaban salah</p>
          </div>
          <div className="rounded-2xl bg-amber-400/90 p-3 text-center text-navy-950">
            <p className="flex items-center justify-center gap-1 text-3xl font-extrabold">
              <Sparkles className="h-5 w-5" aria-hidden />+{outcome.xpEarned}
            </p>
            <p className="text-xs font-medium">XP diperoleh</p>
          </div>
        </div>

        {!outcome.firstCompletion && (
          <p className="mt-4 rounded-xl bg-white/10 px-4 py-3 text-sm">
            Misi ini sudah pernah diselesaikan, sehingga XP tidak diberikan lagi. Skor dan XP awal
            Anda tetap tersimpan.
          </p>
        )}
        {outcome.newLevel > outcome.previousLevel && (
          <p className="mt-4 flex items-center gap-2 rounded-xl bg-teal-400/20 px-4 py-3 text-sm font-semibold">
            <TrendingUp className="h-4 w-4" aria-hidden />
            Naik level! Sekarang Level {outcome.newLevel} · {levelTitle(outcome.newLevel)}
          </p>
        )}
      </div>

      {outcome.newAchievements.length > 0 && (
        <div className="rounded-3xl border border-amber-200 bg-amber-50 p-5">
          <h3 className="flex items-center gap-2 font-bold text-amber-900">
            <Award className="h-5 w-5" aria-hidden />
            Pencapaian baru terbuka!
          </h3>
          <ul className="mt-2 flex flex-wrap gap-2">
            {outcome.newAchievements.map((id) => (
              <li
                key={id}
                className="rounded-full bg-white px-3 py-1.5 text-sm font-semibold text-amber-800 ring-1 ring-amber-200"
              >
                🏅 {getAchievement(id)?.name}
              </li>
            ))}
          </ul>
        </div>
      )}

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy-100 sm:p-6">
        <h3 className="flex items-center gap-2 font-bold text-navy-900">
          <Lightbulb className="h-5 w-5 text-amber-500" aria-hidden />
          Ringkasan Pembelajaran
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-700">{mission.summary}</p>
        <div className="mt-3 rounded-2xl bg-teal-50 p-4 text-sm leading-relaxed text-teal-900">
          <p className="mb-1 text-xs font-bold uppercase tracking-wider text-teal-700">Pesan kunci</p>
          {mission.takeaway}
        </div>
      </section>

      <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy-100 sm:p-6">
        <h3 className="flex items-center gap-2 font-bold text-navy-900">
          <NotebookPen className="h-5 w-5 text-sky-600" aria-hidden />
          Refleksi Pembelajaran
        </h3>
        <label htmlFor="reflection" className="mt-2 block text-sm font-medium text-slate-700">
          Apa hal penting yang Anda pelajari dari misi ini?
        </label>
        <textarea
          id="reflection"
          value={reflection}
          onChange={(e) => {
            setReflection(e.target.value);
            setSaved(false);
          }}
          rows={4}
          maxLength={1000}
          placeholder="Tulis refleksi singkat Anda di sini…"
          className="mt-2 w-full rounded-xl border border-navy-200 bg-navy-50/40 p-3 text-sm outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
        />
        <div className="mt-2 flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              onSaveReflection(reflection.trim());
              setSaved(true);
            }}
            disabled={saved}
            className="rounded-xl bg-teal-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:bg-slate-200 disabled:text-slate-500"
          >
            {saved ? "Refleksi tersimpan" : "Simpan Refleksi"}
          </button>
        </div>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <Link
          href="/map"
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:brightness-110"
        >
          <MapIcon className="h-4 w-4" aria-hidden />
          Kembali ke Peta
        </Link>
        <Link
          href="/dashboard"
          className="flex min-h-12 items-center justify-center rounded-xl border border-navy-200 bg-white px-5 py-3 text-sm font-semibold text-navy-800 transition hover:bg-navy-50"
        >
          Ke Dashboard
        </Link>
        {nextMission && (
          <Link
            href={`/missions/${nextMission.id}`}
            className="flex min-h-12 items-center justify-center rounded-xl border border-teal-200 bg-teal-50 px-5 py-3 text-sm font-semibold text-teal-800 transition hover:bg-teal-100"
          >
            Misi berikutnya: {nextMission.title.split(" — ")[0]}
          </Link>
        )}
        <button
          type="button"
          onClick={onRetry}
          className="flex min-h-12 items-center justify-center gap-2 rounded-xl border border-navy-200 bg-white px-5 py-3 text-sm font-semibold text-navy-800 transition hover:bg-navy-50"
        >
          <RotateCcw className="h-4 w-4" aria-hidden />
          Ulangi untuk Ulasan
        </button>
      </div>
    </div>
  );
}
