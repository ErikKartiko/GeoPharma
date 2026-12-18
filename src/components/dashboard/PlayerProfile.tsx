"use client";

import { useState, type FormEvent } from "react";
import { Check, Pencil, X } from "lucide-react";
import { useGame } from "@/lib/game-context";
import { levelTitle } from "@/lib/scoring";
import { XPProgress } from "./XPProgress";

export function PlayerProfile() {
  const { state, setPlayerName } = useGame();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState("");

  const start = () => {
    setDraft(state.name);
    setEditing(true);
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    setPlayerName(draft);
    setEditing(false);
  };

  return (
    <section className="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-navy-100 sm:p-6" aria-label="Profil pemain">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-navy-800 to-teal-500 text-2xl font-bold text-white shadow-lg shadow-navy-900/20">
          {state.name.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          {editing ? (
            <form onSubmit={submit} className="flex items-center gap-1.5">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                maxLength={30}
                autoFocus
                aria-label="Nama tampilan"
                className="min-w-0 flex-1 rounded-lg border border-navy-200 px-3 py-2 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-100"
              />
              <button
                type="submit"
                className="rounded-lg bg-teal-600 p-2 text-white hover:bg-teal-700"
                aria-label="Simpan nama"
              >
                <Check className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="rounded-lg bg-slate-100 p-2 text-slate-600 hover:bg-slate-200"
                aria-label="Batal ubah nama"
              >
                <X className="h-4 w-4" />
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-2">
              <h2 className="truncate text-xl font-bold text-navy-900">{state.name}</h2>
              <button
                type="button"
                onClick={start}
                className="rounded-lg p-1.5 text-slate-400 transition hover:bg-navy-50 hover:text-navy-700"
                aria-label="Ubah nama tampilan"
              >
                <Pencil className="h-4 w-4" />
              </button>
            </div>
          )}
          <p className="mt-0.5 text-sm text-slate-500">
            Level {state.level} · {levelTitle(state.level)}
          </p>
          <p className="text-xs text-slate-400">
            {state.lastPlayed
              ? `Terakhir bermain: ${new Date(state.lastPlayed).toLocaleString("id-ID", {
                  dateStyle: "medium",
                  timeStyle: "short",
                })}`
              : "Belum ada sesi bermain"}
          </p>
        </div>
      </div>
      <div className="mt-5">
        <XPProgress xp={state.xp} />
      </div>
    </section>
  );
}
