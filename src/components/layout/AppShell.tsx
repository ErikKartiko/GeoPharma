"use client";

import { useCallback, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Loader2 } from "lucide-react";
import { GameProvider, useGame } from "@/lib/game-context";
import { AppHeader } from "./AppHeader";
import { AppSidebar } from "./AppSidebar";
import { isActive, navItems } from "./nav-items";
import { NamePrompt } from "@/components/dashboard/NamePrompt";
import { ResetProgressDialog } from "@/components/gamification/ResetProgressDialog";
import { Disclaimer } from "@/components/ui/Disclaimer";

const bottomNav = navItems.slice(0, 5);

function Shell({ children }: { children: ReactNode }) {
  const { ready, state, setPlayerName, resetProgress } = useGame();
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openReset = useCallback(() => setResetOpen(true), []);

  return (
    <div className="min-h-screen lg:pl-64">
      <AppSidebar open={menuOpen} onClose={closeMenu} onReset={openReset} />
      <div className="flex min-h-screen min-w-0 flex-col">
        <AppHeader onMenu={() => setMenuOpen(true)} />
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 pb-28 md:px-8 md:py-8 md:pb-10">
          {ready ? (
            children
          ) : (
            <div className="flex h-64 items-center justify-center gap-3 text-slate-500" role="status">
              <Loader2 className="h-5 w-5 animate-spin text-teal-600" aria-hidden />
              Memuat progres permainan…
            </div>
          )}
          <Disclaimer className="mt-10" />
        </main>
      </div>

      <nav
        className="fixed inset-x-0 bottom-0 z-30 border-t border-navy-100 bg-white/95 backdrop-blur md:hidden"
        aria-label="Navigasi bawah"
      >
        <ul className="grid grid-cols-5">
          {bottomNav.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex min-h-14 flex-col items-center justify-center gap-0.5 py-2 text-[11px] font-medium transition ${
                    active ? "text-teal-700" : "text-slate-500"
                  }`}
                >
                  <Icon className={`h-5 w-5 ${active ? "text-teal-600" : ""}`} aria-hidden />
                  {item.short}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {ready && !state.onboarded && <NamePrompt onSubmit={setPlayerName} />}
      <ResetProgressDialog
        open={resetOpen}
        onCancel={() => setResetOpen(false)}
        onConfirm={() => {
          resetProgress();
          setResetOpen(false);
        }}
      />
    </div>
  );
}

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <GameProvider>
      <Shell>{children}</Shell>
    </GameProvider>
  );
}
