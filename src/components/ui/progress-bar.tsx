export function ProgressBar({ value, max }: { value: number; max: number }) {
  const pct = max <= 0 ? 0 : Math.min(100, Math.round((value / max) * 100));
  return (
    <div className="w-full">
      <div className="mb-2 flex justify-between text-xs font-medium text-[var(--tv-muted)]">
        <span className="tracking-wide">진행 상황</span>
        <span className="tabular-nums text-[var(--tv-subtle)]">
          {value} / {max}
        </span>
      </div>
      <div
        className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--tv-card)] shadow-inner shadow-stone-900/5"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label="설문 진행률"
      >
        <div
          className="h-full rounded-full bg-gradient-to-r from-[var(--tv-accent-mid)] via-[var(--tv-accent)] to-[var(--tv-teal)] transition-[width] duration-500 ease-out"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
