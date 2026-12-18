import { ArrowRight, CheckCircle2, Flag, Lightbulb, XCircle } from "lucide-react";
import type { QuizQuestionData } from "@/types";

interface AnswerFeedbackProps {
  question: QuizQuestionData;
  selected: number;
  isLast: boolean;
  onContinue: () => void;
}

const LETTERS = ["A", "B", "C", "D"];

export function AnswerFeedback({ question, selected, isLast, onContinue }: AnswerFeedbackProps) {
  const correct = selected === question.correctIndex;

  return (
    <div
      className={`gp-fade-up mt-5 rounded-2xl border p-4 sm:p-5 ${
        correct ? "border-emerald-200 bg-emerald-50" : "border-rose-200 bg-rose-50"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-2">
        {correct ? (
          <CheckCircle2 className="h-6 w-6 text-emerald-600" aria-hidden />
        ) : (
          <XCircle className="h-6 w-6 text-rose-600" aria-hidden />
        )}
        <p className={`text-lg font-bold ${correct ? "text-emerald-800" : "text-rose-800"}`}>
          {correct ? "Jawaban Anda benar! +10 XP" : "Jawaban Anda kurang tepat"}
        </p>
      </div>

      {!correct && (
        <p className="mt-3 text-sm text-slate-800">
          <span className="font-semibold">Jawaban yang benar: </span>
          {LETTERS[question.correctIndex]}. {question.options[question.correctIndex]}
        </p>
      )}

      <div className="mt-3 flex gap-2 rounded-xl bg-white/70 p-3">
        <Lightbulb className="mt-0.5 h-5 w-5 shrink-0 text-amber-500" aria-hidden />
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Penjelasan</p>
          <p className="mt-1 text-sm leading-relaxed text-slate-800">{question.explanation}</p>
        </div>
      </div>

      <button
        type="button"
        onClick={onContinue}
        className="mt-4 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-bold text-white shadow-md transition hover:bg-navy-800 sm:w-auto"
      >
        {isLast ? (
          <>
            <Flag className="h-4 w-4" aria-hidden />
            Lihat Hasil Misi
          </>
        ) : (
          <>
            Lanjut ke Pertanyaan Berikutnya
            <ArrowRight className="h-4 w-4" aria-hidden />
          </>
        )}
      </button>
    </div>
  );
}
