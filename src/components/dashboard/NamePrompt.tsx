"use client";

import { useState, type FormEvent } from "react";
import { MapPinned } from "lucide-react";

interface NamePromptProps {
  onSubmit: (name: string | null) => void;
}

export function NamePrompt({ onSubmit }: NamePromptProps) {
  const [name, setName] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(name.trim() || null);
  };

  return (
    <div className="fixed inset-0 z-[1500] flex items-center justify-center bg-navy-950/70 p-4 backdrop-blur-sm">
      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="name-title"
        className="gp-fade-up w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
      >
        <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-sky-500 text-white shadow-lg shadow-teal-600/30">
          <MapPinned className="h-7 w-7" aria-hidden />
        </div>
        <h2 id="name-title" className="text-2xl font-bold text-navy-900">
          Selamat datang di GeoPharma Quest
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Jelajahi lokasi simulasi di Jember, selesaikan misi, dan perdalam pengetahuan farmasi Anda.
          Masukkan nama tampilan untuk memulai, atau lewati untuk bermain sebagai Tamu.
        </p>
        <label htmlFor="player-name" className="mt-5 block text-sm font-semibold text-navy-800">
          Nama tampilan
        </label>
        <input
          id="player-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={30}
          placeholder="Contoh: Dina Apoteker"
          autoComplete="nickname"
          className="mt-1.5 w-full rounded-xl border border-navy-200 bg-navy-50/50 px-4 py-3 text-base text-navy-900 outline-none transition focus:border-teal-500 focus:bg-white focus:ring-4 focus:ring-teal-100"
        />
        <div className="mt-6 flex flex-col gap-2 sm:flex-row-reverse">
          <button
            type="submit"
            className="flex-1 rounded-xl bg-gradient-to-r from-teal-600 to-sky-600 px-4 py-3 text-sm font-semibold text-white shadow-md shadow-teal-600/30 transition hover:brightness-110"
          >
            Mulai Bermain
          </button>
          <button
            type="button"
            onClick={() => onSubmit(null)}
            className="rounded-xl border border-navy-200 px-4 py-3 text-sm font-semibold text-navy-700 transition hover:bg-navy-50"
          >
            Lewati (main sebagai Tamu)
          </button>
        </div>
      </form>
    </div>
  );
}
