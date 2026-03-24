import { Button } from "./button";

export function ErrorState({
  title = "문제가 발생했어요",
  message,
  onRetry,
}: {
  title?: string;
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div className="mx-auto max-w-md rounded-3xl border border-rose-200/90 bg-gradient-to-b from-rose-50/95 to-white/80 px-8 py-9 text-center shadow-[var(--tv-shadow)]">
      <p className="font-display text-lg font-semibold text-rose-900">{title}</p>
      <p className="mt-3 text-sm leading-relaxed text-rose-800/85">{message}</p>
      {onRetry ? (
        <div className="mt-8">
          <Button type="button" variant="secondary" onClick={onRetry}>
            다시 시도
          </Button>
        </div>
      ) : null}
    </div>
  );
}
