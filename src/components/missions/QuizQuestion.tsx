import { CheckCircle2, XCircle } from "lucide-react";
import type { QuizQuestionData } from "@/types";

interface QuizQuestionProps {
  question: QuizQuestionData;
  index: number;
  total: number;
  selected: number | null;
  onSelect: (optionIndex: number) => void;
}

const LETTERS = ["A", "B", "C", "D"];

export function QuizQuestion({ question, index, total, selected, onSelect }: QuizQuestionProps) {
  const locked = selected !== null;

  return (
    <div>
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="rounded-full bg-navy-900 px-3 py-1 text-xs font-bold text-white">
          Pertanyaan {index + 1} dari {total}
        </span>
        <span className="text-xs font-medium text-slate-500">{question.focus}</span>
      </div>
      <h3 className="text-lg font-bold leading-snug text-navy-900 sm:text-xl">{question.question}</h3>

      <div className="mt-5 space-y-3" role="group" aria-label="Pilihan jawaban">
        {question.options.map((option, i) => {
          const isCorrect = i === question.correctIndex;
          const isSelected = i === selected;
          let style = "border-navy-100 bg-white hover:border-teal-400 hover:bg-teal-50/50";
          if (locked) {
            if (isCorrect) style = "border-emerald-500 bg-emerald-50";
            else if (isSelected) style = "border-rose-500 bg-rose-50";
            else style = "border-slate-200 bg-slate-50 opacity-70";
          }
          return (
            <button
              key={i}
              type="button"
              disabled={locked}
              onClick={() => onSelect(i)}
              aria-pressed={isSelected}
              className={`flex min-h-14 w-full items-start gap-3 rounded-2xl border-2 p-4 text-left transition-all duration-150 disabled:cursor-default ${style}`}
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                  locked && isCorrect
                    ? "bg-emerald-500 text-white"
                    : locked && isSelected
                      ? "bg-rose-500 text-white"
                      : "bg-navy-100 text-navy-800"
                }`}
              >
                {LETTERS[i]}
              </span>
              <span className="flex-1 pt-1 text-sm leading-relaxed text-navy-900 sm:text-base">
                {option}
              </span>
              {locked && isCorrect && (
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-600" aria-label="Jawaban benar" />
              )}
              {locked && isSelected && !isCorrect && (
                <XCircle className="mt-1 h-5 w-5 shrink-0 text-rose-600" aria-label="Jawaban Anda salah" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
