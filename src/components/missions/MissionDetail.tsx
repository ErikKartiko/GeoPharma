"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Info, Play, Sparkles } from "lucide-react";
import { getLocation } from "@/data/locations";
import { getMission } from "@/data/missions";
import { useGame } from "@/lib/game-context";
import type { MissionOutcome } from "@/types";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { AnswerFeedback } from "./AnswerFeedback";
import { MissionResult } from "./MissionResult";
import { QuizQuestion } from "./QuizQuestion";
import { ScenarioPanel } from "./ScenarioPanel";

type Phase = "intro" | "quiz" | "result";

export function MissionDetail({ missionId }: { missionId: string }) {
  const { state, completeMission, saveReflection } = useGame();
  const mission = getMission(missionId);
  const location = getLocation(missionId);

  const [phase, setPhase] = useState<Phase>("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [outcome, setOutcome] = useState<MissionOutcome | null>(null);
  const finishing = useRef(false);

  if (!mission || !location) {
    return (
      <div className="rounded-3xl bg-white p-8 text-center shadow-sm ring-1 ring-navy-100">
        <h1 className="text-xl font-bold text-navy-900">Misi tidak ditemukan</h1>
        <p className="mt-2 text-slate-600">Misi yang Anda cari tidak tersedia.</p>
        <Link
          href="/missions"
          className="mt-4 inline-block rounded-xl bg-teal-600 px-5 py-3 text-sm font-semibold text-white"
        >
          Kembali ke Daftar Misi
        </Link>
      </div>
    );
  }

  const record = state.completed[mission.id];
  const total = mission.questions.length;
  const question = mission.questions[index];
  const selected = answers[index] ?? null;
  const answeredCount = answers.filter((a) => a !== null && a !== undefined).length;

  const start = () => {
    finishing.current = false;
    setAnswers(Array(total).fill(null));
    setIndex(0);
    setOutcome(null);
    setPhase("quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const select = (optionIndex: number) => {
    // A question can only be answered once.
    if (answers[index] !== null && answers[index] !== undefined) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = optionIndex;
      return next;
    });
  };

  const next = () => {
    if (index < total - 1) {
      setIndex(index + 1);
      return;
    }
    if (finishing.current) return;
    finishing.current = true;
    setOutcome(completeMission(mission, answers));
    setPhase("result");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="gp-fade-up">
      <Link
        href="/missions"
        className="mb-4 inline-flex items-center gap-2 rounded-lg px-1 py-1 text-sm font-medium text-slate-600 transition hover:text-teal-700"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden />
        Daftar Misi
      </Link>

      <div className="grid gap-6 lg:grid-cols-5">
        <div className={`lg:col-span-2 ${phase !== "intro" ? "hidden lg:block" : ""}`}>
          <ScenarioPanel mission={mission} location={location} />
        </div>

        <div className="lg:col-span-3">
          {phase === "intro" && (
            <section className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-navy-100 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Siap memulai?
              </p>
              <h2 className="mt-1 text-2xl font-bold text-navy-900">Ambil keputusan Anda</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
                Setelah membaca skenario, jawab {total} pertanyaan pilihan ganda. Setiap jawaban
                langsung diperiksa dan disertai penjelasan edukatif.
              </p>
              <dl className="mt-5 grid grid-cols-3 gap-3 text-center">
                <div className="rounded-2xl bg-navy-50 p-3">
                  <dt className="text-xs text-slate-500">Pertanyaan</dt>
                  <dd className="text-xl font-bold text-navy-900">{total}</dd>
                </div>
                <div className="rounded-2xl bg-amber-50 p-3">
                  <dt className="text-xs text-slate-500">XP jawaban</dt>
                  <dd className="text-xl font-bold text-amber-700">10 / soal</dd>
                </div>
                <div className="rounded-2xl bg-teal-50 p-3">
                  <dt className="text-xs text-slate-500">Bonus selesai</dt>
                  <dd className="text-xl font-bold text-teal-700">+20</dd>
                </div>
              </dl>

              {record ? (
                <div className="mt-5 flex gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden />
                  <p>
                    Misi ini sudah selesai (skor {record.scorePct}%, +{record.xpEarned} XP). Anda
                    dapat mengulasnya kembali, tetapi <strong>XP tidak akan diberikan lagi</strong>.
                  </p>
                </div>
              ) : (
                <div className="mt-5 flex gap-3 rounded-2xl bg-sky-50 p-4 text-sm text-sky-900">
                  <Info className="mt-0.5 h-5 w-5 shrink-0 text-sky-600" aria-hidden />
                  <p>Maksimum XP misi ini adalah 50 XP (30 XP dari jawaban + 20 XP bonus).</p>
                </div>
              )}

              <button
                type="button"
                onClick={start}
                className="mt-6 flex min-h-14 w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-teal-600 to-sky-600 px-6 py-4 text-base font-bold text-white shadow-lg shadow-teal-600/30 transition hover:-translate-y-0.5 hover:brightness-110"
              >
                <Play className="h-5 w-5" aria-hidden />
                {record ? "Mulai Ulasan Misi" : "Mulai Misi"}
              </button>
            </section>
          )}

          {phase === "quiz" && question && (
            <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy-100 sm:p-8">
              <div className="mb-5">
                <div className="mb-2 flex items-center justify-between text-xs font-semibold text-slate-500">
                  <span>{mission.title}</span>
                  <span className="flex items-center gap-1 text-amber-700">
                    <Sparkles className="h-3.5 w-3.5" aria-hidden />
                    Maks. 50 XP
                  </span>
                </div>
                <ProgressBar
                  value={(answeredCount / total) * 100}
                  label="Progres pertanyaan"
                  className="h-2 bg-navy-100"
                />
              </div>
              <QuizQuestion
                key={question.id}
                question={question}
                index={index}
                total={total}
                selected={selected}
                onSelect={select}
              />
              {selected !== null && (
                <AnswerFeedback
                  question={question}
                  selected={selected}
                  isLast={index === total - 1}
                  onContinue={next}
                />
              )}
            </section>
          )}

          {phase === "result" && outcome && (
            <MissionResult
              mission={mission}
              outcome={outcome}
              completedIds={Object.keys(state.completed)}
              initialReflection={record?.reflection ?? ""}
              onSaveReflection={(text) => saveReflection(mission.id, text)}
              onRetry={start}
            />
          )}
        </div>
      </div>
    </div>
  );
}
