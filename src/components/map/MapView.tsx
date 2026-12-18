"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Loader2, ListChecks } from "lucide-react";
import { locations } from "@/data/locations";
import { useGame } from "@/lib/game-context";

const InteractiveMap = dynamic(() => import("./InteractiveMap"), {
  ssr: false,
  loading: () => (
    <div
      className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-3xl bg-gradient-to-br from-navy-50 to-sky-100 text-slate-600"
      role="status"
    >
      <Loader2 className="h-8 w-8 animate-spin text-teal-600" aria-hidden />
      <p className="text-sm font-medium">Memuat peta interaktif…</p>
    </div>
  ),
});

export function MapView() {
  const { state } = useGame();
  const completedIds = Object.keys(state.completed);

  return (
    <div className="space-y-4">
      <div className="h-[62vh] min-h-[420px] rounded-3xl bg-white p-1.5 shadow-lg ring-1 ring-navy-100 lg:h-[calc(100vh-15rem)] lg:min-h-[520px]">
        <InteractiveMap locations={locations} completedIds={completedIds} />
      </div>
      <div className="flex flex-col gap-3 rounded-2xl bg-sky-50 p-4 text-sm text-sky-900 ring-1 ring-sky-100 sm:flex-row sm:items-center sm:justify-between">
        <p>
          <strong>Catatan:</strong> kelima titik adalah <em>lokasi simulasi fiktif</em> dengan
          koordinat demonstrasi di sekitar Jember. Titik tersebut bukan apotek, rumah sakit,
          sekolah, atau fasilitas kesehatan yang sebenarnya.
        </p>
        <Link
          href="/missions"
          className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 font-semibold text-navy-900 shadow-sm ring-1 ring-sky-200 transition hover:bg-teal-50"
        >
          <ListChecks className="h-4 w-4 text-teal-600" aria-hidden />
          Buka Daftar Misi
        </Link>
      </div>
    </div>
  );
}
