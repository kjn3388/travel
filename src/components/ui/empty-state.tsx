import type { ReactNode } from "react";

export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description: string;
  action?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-md px-2">
      <div className="rounded-3xl border border-dashed border-[var(--tv-border)] bg-[var(--tv-surface)]/80 px-8 py-14 text-center shadow-[var(--tv-shadow)] backdrop-blur-sm">
        <div
          className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--tv-accent-soft)] to-[var(--tv-teal-soft)] text-2xl"
          aria-hidden
        >
          ✈
        </div>
        <p className="font-display text-xl font-semibold tracking-tight text-[var(--tv-ink)]">{title}</p>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-[var(--tv-muted)]">{description}</p>
        {action ? <div className="mt-8 flex justify-center">{action}</div> : null}
      </div>
    </div>
  );
}
