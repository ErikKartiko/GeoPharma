"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Circle,
  History,
  ListChecks,
  Map as MapIcon,
  Sparkles,
  Target,
  Trophy,
  type LucideIcon,
} from "lucide-react";
import { missions, TOTAL_MISSIONS } from "@/data/missions";
import { getLocation } from "@/data/locations";
import { achievements } from "@/data/achievements";
import { useGame } from "@/lib/game-context";
import { AchievementList } from "@/components/gamification/AchievementList";
import { EmptyState } from "@/components/ui/EmptyState";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { PlayerProfile } from "./PlayerProfile";

function StatCard({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-navy-100 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${tone}`}>
        <Icon className="h-5 w-5" aria-hidden />
      </div>
      <p className="text-2xl font-bold text-navy-900">{value}</p>
      <p className="text-xs font-medium text-slate-500 sm:text-sm">{label}</p>
    </div>
  );
}

export function DashboardOverview() {
  const { state } = useGame();
  const completedCount = Object.keys(state.completed).length;
  const available = TOTAL_MISSIONS - completedCount;
  const pct = Math.round((completedCount / TOTAL_MISSIONS) * 100);
  const unlockedCount = Object.keys(state.achievements).length;

  return (
    <div className="gp-fade-up space-y-6">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-navy-900 via-navy-800 to-teal-700 p-6 text-white shadow-xl shadow-navy-900/20 sm:p-8">
        <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-teal-400/20 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 right-24 h-48 w-48 rounded-full bg-sky-400/20 blur-2xl" />
        <div className="relative max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-teal-300">
            Dashboard Pemain
          </p>
          <h1 className="mt-2 text-2xl font-bold leading-tight sm:text-4xl">
            Selamat datang, {state.name}! 👋
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-navy-100 sm:text-base">
            Jelajahi lima lokasi simulasi di sekitar Jember, temui skenario farmasi yang realistis,
            ambil keputusan, dan dapatkan umpan balik edukatif untuk memperkuat kompetensi Anda.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/map"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-base font-bold text-navy-900 shadow-lg transition hover:-translate-y-0.5 hover:bg-teal-50"
            >
              <MapIcon className="h-5 w-5 text-teal-600" aria-hidden />
              Mulai Eksplorasi
              <ArrowRight className="h-5 w-5" aria-hidden />
            </Link>
            <Link
              href="/missions"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-white/10"
            >
              <ListChecks className="h-5 w-5" aria-hidden />
              Lihat Daftar Misi
            </Link>
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <StatCard icon={Sparkles} label="Total XP" value={`${state.xp} XP`} tone="bg-amber-100 text-amber-700" />
        <StatCard
          icon={CheckCircle2}
          label="Misi selesai"
          value={`${completedCount} / ${TOTAL_MISSIONS}`}
          tone="bg-emerald-100 text-emerald-700"
        />
        <StatCard icon={Target} label="Misi tersedia" value={`${available}`} tone="bg-sky-100 text-sky-700" />
        <StatCard icon={Trophy} label="Penyelesaian" value={`${pct}%`} tone="bg-teal-100 text-teal-700" />
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className="space-y-6 lg:col-span-3">
          <PlayerProfile />

          {/* Progress */}
          <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy-100 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 className="text-lg font-bold text-navy-900">Progres Misi</h2>
              <span className="rounded-full bg-teal-50 px-3 py-1 text-sm font-semibold text-teal-700">
                {pct}% selesai
              </span>
            </div>
            <ProgressBar value={pct} label="Persentase penyelesaian misi" className="h-3 bg-navy-100" />
            {completedCount === 0 && (
              <p className="mt-3 rounded-xl bg-sky-50 px-4 py-3 text-sm text-sky-900">
                Anda belum menyelesaikan misi apa pun. Buka peta dan pilih lokasi pertama Anda!
              </p>
            )}
            <ul className="mt-4 divide-y divide-navy-50">
              {missions.map((m) => {
                const rec = state.completed[m.id];
                const loc = getLocation(m.id);
                return (
                  <li key={m.id}>
                    <Link
                      href={`/missions/${m.id}`}
                      className="flex items-center gap-3 rounded-xl px-2 py-3 transition hover:bg-navy-50/70"
                    >
                      {rec ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-500" aria-hidden />
                      ) : (
                        <Circle className="h-5 w-5 shrink-0 text-slate-300" aria-hidden />
                      )}
                      <span className="text-xl" aria-hidden>
                        {loc?.emoji}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-navy-900">
                          {m.title}
                        </span>
                        <span className="block text-xs text-slate-500">
                          {rec ? `Skor ${rec.scorePct}% · +${rec.xpEarned} XP` : "Belum dimulai"}
                        </span>
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-slate-300" aria-hidden />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        </div>

        <div className="space-y-6 lg:col-span-2">
          {/* Achievements */}
          <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy-100 sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="flex items-center gap-2 text-lg font-bold text-navy-900">
                <Award className="h-5 w-5 text-amber-500" aria-hidden />
                Pencapaian
              </h2>
              <span className="text-sm text-slate-500">
                {unlockedCount} / {achievements.length}
              </span>
            </div>
            <AchievementList compact />
          </section>

          {/* Activity */}
          <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy-100 sm:p-6">
            <h2 className="mb-4 flex items-center gap-2 text-lg font-bold text-navy-900">
              <History className="h-5 w-5 text-sky-600" aria-hidden />
              Aktivitas Belajar Terbaru
            </h2>
            {state.activity.length === 0 ? (
              <EmptyState
                icon={<History className="h-6 w-6" />}
                title="Belum ada aktivitas"
                description="Aktivitas belajar Anda akan muncul di sini setelah Anda menyelesaikan misi pertama."
              />
            ) : (
              <ol className="space-y-3">
                {state.activity.slice(0, 6).map((item) => (
                  <li key={item.id} className="flex gap-3">
                    <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-teal-500 ring-4 ring-teal-100" />
                    <div>
                      <p className="text-sm text-navy-900">{item.text}</p>
                      <p className="text-xs text-slate-400">
                        {new Date(item.at).toLocaleString("id-ID", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        })}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
