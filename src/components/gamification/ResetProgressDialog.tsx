"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

interface ResetProgressDialogProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetProgressDialog({ open, onCancel, onConfirm }: ResetProgressDialogProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[2000] flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-sm"
      role="presentation"
      onClick={onCancel}
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="reset-title"
        aria-describedby="reset-desc"
        onClick={(e) => e.stopPropagation()}
        className="gp-fade-up w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
      >
        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-rose-100 text-rose-600">
          <AlertTriangle className="h-6 w-6" aria-hidden />
        </div>
        <h2 id="reset-title" className="text-xl font-bold text-navy-900">
          Reset seluruh progres?
        </h2>
        <p id="reset-desc" className="mt-2 text-sm leading-relaxed text-slate-600">
          Nama pemain, XP, level, misi yang selesai, skor, refleksi, dan pencapaian akan dihapus
          dari perangkat ini. Tindakan ini tidak dapat dibatalkan.
        </p>
        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-navy-200 px-4 py-3 text-sm font-semibold text-navy-800 transition hover:bg-navy-50"
            autoFocus
          >
            Batal
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-rose-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-rose-600/30 transition hover:bg-rose-700"
          >
            Ya, reset progres
          </button>
        </div>
      </div>
    </div>
  );
}
