"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MapPinned, RotateCcw, X } from "lucide-react";
import { isActive, navItems } from "./nav-items";

interface AppSidebarProps {
  open: boolean;
  onClose: () => void;
  onReset: () => void;
}

export function AppSidebar({ open, onClose, onReset }: AppSidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-sm lg:hidden"
          onClick={onClose}
          aria-hidden
        />
      )}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col bg-gradient-to-b from-navy-900 via-navy-900 to-navy-800 text-white shadow-2xl transition-transform duration-300 lg:z-30 lg:w-64 lg:translate-x-0 lg:shadow-none ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
        aria-label="Navigasi utama"
      >
        <div className="flex items-center justify-between px-5 py-5">
          <Link href="/dashboard" onClick={onClose} className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-teal-400 to-sky-500 shadow-lg shadow-teal-900/40">
              <MapPinned className="h-5 w-5 text-white" aria-hidden />
            </span>
            <span className="leading-tight">
              <span className="block text-lg font-bold tracking-tight">GeoPharma</span>
              <span className="block text-xs font-medium uppercase tracking-[0.2em] text-teal-300">
                Quest
              </span>
            </span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-navy-200 hover:bg-white/10 lg:hidden"
            aria-label="Tutup menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
          {navItems.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`group flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                  active
                    ? "bg-gradient-to-r from-teal-500/90 to-sky-500/80 text-white shadow-md shadow-teal-900/30"
                    : "text-navy-100 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon className="h-5 w-5 shrink-0" aria-hidden />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="space-y-3 border-t border-white/10 p-4">
          <button
            type="button"
            onClick={() => {
              onClose();
              onReset();
            }}
            className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2.5 text-sm font-medium text-navy-100 transition hover:border-rose-300/60 hover:bg-rose-500/15 hover:text-white"
          >
            <RotateCcw className="h-4 w-4" aria-hidden />
            Reset Progress
          </button>
          <p className="text-center text-[11px] leading-snug text-navy-300">
            Simulasi edukasi — bukan pengganti konsultasi profesional.
          </p>
        </div>
      </aside>
    </>
  );
}
