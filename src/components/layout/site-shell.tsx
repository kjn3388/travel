import Link from "next/link";
import type { ReactNode } from "react";

export function SiteShell({
  children,
  showHeader = true,
}: {
  children: ReactNode;
  showHeader?: boolean;
}) {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[var(--tv-bg)] text-[var(--tv-ink)]">
      <div
        className="pointer-events-none fixed inset-0 -z-10 bg-[radial-gradient(ellipse_100%_80%_at_50%_-20%,rgba(201,119,46,0.14),transparent_50%),radial-gradient(ellipse_80%_60%_at_100%_0%,rgba(17,94,89,0.1),transparent_45%),radial-gradient(ellipse_70%_50%_at_0%_100%,rgba(180,83,9,0.06),transparent_50%),linear-gradient(180deg,#faf7f3_0%,#f0ebe6_100%)]"
        aria-hidden
      />
      {showHeader ? (
        <header className="sticky top-0 z-40 border-b border-[var(--tv-border)]/70 bg-[var(--tv-surface)]/75 backdrop-blur-xl backdrop-saturate-150">
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 sm:py-4">
            <Link
              href="/"
              className="group flex items-baseline gap-2 rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--tv-teal)]/30"
            >
              <span className="font-display text-lg font-semibold tracking-tight text-[var(--tv-ink)] transition group-hover:text-[var(--tv-accent)] sm:text-xl">
                트래블 바이브
              </span>
              <span className="hidden text-xs font-medium uppercase tracking-widest text-[var(--tv-subtle)] sm:inline">
                App
              </span>
            </Link>
            <nav className="flex items-center gap-1 sm:gap-2">
              <Link
                href="/survey/start"
                className="rounded-full px-3 py-2 text-sm font-medium text-[var(--tv-muted)] transition hover:bg-[var(--tv-card)]/90 hover:text-[var(--tv-ink)]"
              >
                설문
              </Link>
              <Link
                href="/plan"
                className="rounded-full bg-gradient-to-br from-[var(--tv-accent-mid)] to-[var(--tv-accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-[var(--tv-shadow)] transition hover:shadow-[var(--tv-shadow-hover)] hover:brightness-[1.03] active:scale-[0.98]"
              >
                일정 짜기
              </Link>
            </nav>
          </div>
        </header>
      ) : null}
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-16">{children}</main>
      <footer className="mt-auto border-t border-[var(--tv-border)]/60 bg-[var(--tv-surface)]/40 py-10 text-center">
        <p className="text-xs font-medium tracking-wide text-[var(--tv-subtle)]">
          트래블 바이브 앱 — 나만의 리듬을 찾고, 의미 있게 떠나세요.
        </p>
      </footer>
    </div>
  );
}
