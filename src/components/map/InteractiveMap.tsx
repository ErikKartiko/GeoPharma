"use client";

import "leaflet/dist/leaflet.css";
import { useMemo, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import { MapContainer, TileLayer } from "react-leaflet";
import { CheckCircle2, Info, LocateFixed, WifiOff } from "lucide-react";
import { MAP_CENTER, MAP_ZOOM } from "@/data/locations";
import type { EduLocation } from "@/types";
import { MapMarker } from "./MapMarker";

interface InteractiveMapProps {
  locations: EduLocation[];
  completedIds: string[];
}

export default function InteractiveMap({ locations, completedIds }: InteractiveMapProps) {
  const mapRef = useRef<LeafletMap | null>(null);
  const [tileError, setTileError] = useState(false);
  const [legendOpen, setLegendOpen] = useState(true);

  const tileHandlers = useMemo(
    () => ({
      tileerror: () => setTileError(true),
      tileload: () => setTileError(false),
    }),
    [],
  );

  const resetView = () => {
    mapRef.current?.flyTo(MAP_CENTER, MAP_ZOOM, { duration: 0.8 });
  };

  return (
    <div className="relative h-full w-full overflow-hidden rounded-3xl">
      <MapContainer
        ref={mapRef}
        center={MAP_CENTER}
        zoom={MAP_ZOOM}
        minZoom={5}
        maxZoom={18}
        scrollWheelZoom
        zoomControl
        className="h-full w-full"
        aria-label="Peta interaktif lokasi simulasi GeoPharma Quest di Jember"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          eventHandlers={tileHandlers}
        />
        {locations.map((loc) => (
          <MapMarker key={loc.id} location={loc} completed={completedIds.includes(loc.id)} />
        ))}
      </MapContainer>

      {/* Reset view */}
      <button
        type="button"
        onClick={resetView}
        className="absolute right-3 top-[5.5rem] z-[500] flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-sm font-semibold text-navy-900 shadow-lg ring-1 ring-navy-100 transition hover:bg-teal-50"
      >
        <LocateFixed className="h-4 w-4 text-teal-600" aria-hidden />
        <span className="hidden sm:inline">Reset Tampilan</span>
      </button>

      {/* Legend */}
      <div className="absolute bottom-7 left-3 z-[500] max-w-[15rem] rounded-2xl bg-white/95 p-3 text-xs shadow-lg ring-1 ring-navy-100 backdrop-blur">
        <button
          type="button"
          onClick={() => setLegendOpen((v) => !v)}
          className="flex w-full items-center justify-between gap-2 font-bold text-navy-900"
          aria-expanded={legendOpen}
        >
          <span className="flex items-center gap-1.5">
            <Info className="h-3.5 w-3.5 text-teal-600" aria-hidden />
            Legenda
          </span>
          <span className="text-slate-400">{legendOpen ? "–" : "+"}</span>
        </button>
        {legendOpen && (
          <ul className="mt-2 space-y-1.5">
            {locations.map((l) => (
              <li key={l.id} className="flex items-center gap-2 text-slate-700">
                <span
                  className="flex h-5 w-5 items-center justify-center rounded-full text-[10px] ring-2 ring-white"
                  style={{ background: l.color }}
                  aria-hidden
                >
                  {l.emoji}
                </span>
                <span className="leading-tight">{l.shortName}</span>
              </li>
            ))}
            <li className="flex items-center gap-2 border-t border-navy-50 pt-1.5 text-slate-700">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-emerald-600 text-white">
                <CheckCircle2 className="h-3 w-3" aria-hidden />
              </span>
              <span>Misi selesai (ikon ✓)</span>
            </li>
            <li className="flex items-center gap-2 text-slate-700">
              <span className="h-5 w-5 animate-pulse rounded-full bg-slate-300" aria-hidden />
              <span>Berdenyut = belum selesai</span>
            </li>
          </ul>
        )}
      </div>

      {tileError && (
        <div
          role="alert"
          className="absolute inset-x-3 top-3 z-[600] flex items-start gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-3 pr-12 text-sm text-amber-900 shadow-lg sm:left-auto sm:max-w-sm"
        >
          <WifiOff className="mt-0.5 h-5 w-5 shrink-0" aria-hidden />
          <p>
            Ubin peta (OpenStreetMap) gagal dimuat. Periksa koneksi internet Anda. Penanda lokasi
            dan misi tetap dapat digunakan.
          </p>
        </div>
      )}
    </div>
  );
}
