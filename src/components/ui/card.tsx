import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  padding = "p-6 sm:p-8",
  hover = false,
}: {
  children: ReactNode;
  className?: string;
  padding?: string;
  /** Subtle lift on hover (for clickable-feeling surfaces). */
  hover?: boolean;
}) {
  return (
    <div
      className={`rounded-3xl border border-[var(--tv-border)]/90 bg-[var(--tv-surface)]/95 shadow-[var(--tv-shadow)] backdrop-blur-sm transition duration-300 ease-out ${hover ? "hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--tv-teal)_15%,var(--tv-border))] hover:shadow-[var(--tv-shadow-hover)]" : ""} ${padding} ${className}`}
    >
      {children}
    </div>
  );
}

export function CardTitle({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <h2 className={`font-display text-xl font-semibold tracking-tight text-[var(--tv-ink)] sm:text-2xl ${className}`}>
      {children}
    </h2>
  );
}

export function CardMuted({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <p className={`mt-3 text-sm leading-relaxed text-[var(--tv-muted)] sm:text-base ${className}`}>{children}</p>
  );
}
