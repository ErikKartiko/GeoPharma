"use client";

import Link from "next/link";
import { Menu, MapPinned, Sparkles } from "lucide-react";
import { useGame } from "@/lib/game-context";
import { levelTitle } from "@/lib/scoring";

export function AppHeader({ onMenu }: { onMenu: () => void }) {
  const { state, ready } = useGame();
  const initial = state.name.charAt(0).toUpperCase() || "T";

  return (
    <header className="sticky top-0 z-20 border-b border-navy-100 bg-white/85 backdrop-blur-md">
      <div className="flex h-16 items-center gap-3 px-4 md:px-8">
        <button
          type="button"
          onClick={onMenu}
          className="rounded-xl p-2.5 text-navy-800 transition hover:bg-navy-50 lg:hidden"
          aria-label="Buka menu navigasi"
        >
          <Menu className="h-6 w-6" />
        </button>

        <Link href="/dashboard" className="flex items-center gap-2 lg:hidden">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-teal-500 to-sky-500">
            <MapPinned className="h-4 w-4 text-white" aria-hidden />
          </span>
          <span className="text-base font-bold text-navy-900">
            GeoPharma <span className="text-teal-600">Quest</span>
          </span>
        </Link>

        <p className="hidden text-sm font-medium text-slate-500 lg:block">
          Pembelajaran farmasi berbasis lokasi
        </p>

        <div className="ml-auto flex items-center gap-2 sm:gap-3">
          <div
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-teal-50 to-sky-50 py-1 pl-1 pr-3 ring-1 ring-teal-100"
            aria-live="polite"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-navy-700 to-teal-600 text-sm font-bold text-white">
              {ready ? initial : "…"}
            </span>
            <span className="hidden max-w-[9rem] flex-col leading-tight sm:flex">
              <span className="truncate text-sm font-semibold text-navy-900">
                {ready ? state.name : "Memuat…"}
              </span>
              <span className="text-[11px] text-slate-500">{ready ? levelTitle(state.level) : ""}</span>
            </span>
            <span className="rounded-full bg-navy-900 px-2 py-0.5 text-xs font-semibold text-white">
              Lv {state.level}
            </span>
          </div>
          <div className="flex items-center gap-1 rounded-full bg-amber-50 px-3 py-1.5 text-sm font-bold text-amber-700 ring-1 ring-amber-200">
            <Sparkles className="h-4 w-4" aria-hidden />
            {state.xp} <span className="text-xs font-semibold">XP</span>
          </div>
        </div>
      </div>
    </header>
  );
}
