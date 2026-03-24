export function LoadingState({ label = "여정을 준비하고 있어요…" }: { label?: string }) {
  return (
    <div className="flex flex-col items-center justify-center gap-5 py-20 text-center">
      <div className="relative h-14 w-14" aria-hidden>
        <div className="absolute inset-0 rounded-full border-2 border-[var(--tv-border)]" />
        <div className="absolute inset-0 animate-spin rounded-full border-2 border-transparent border-t-[var(--tv-accent)] border-r-[var(--tv-teal)]/60" />
      </div>
      <p className="max-w-xs text-sm font-medium leading-relaxed text-[var(--tv-muted)]">{label}</p>
    </div>
  );
}
