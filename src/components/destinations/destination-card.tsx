"use client";

import type { Destination } from "@/types/travel";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function DestinationCard({
  destination,
  onPlanRoute,
}: {
  destination: Destination;
  onPlanRoute: () => void;
}) {
  return (
    <Card hover className="flex h-full flex-col" padding="p-6 sm:p-7">
      <div className="mb-4 h-1.5 w-12 rounded-full bg-gradient-to-r from-[var(--tv-accent-mid)] to-[var(--tv-teal)]" />
      <h3 className="font-display text-xl font-semibold tracking-tight text-[var(--tv-ink)] sm:text-2xl">
        {destination.name}
      </h3>
      <p className="mt-3 flex-1 text-sm leading-relaxed text-[var(--tv-muted)]">{destination.recommendationReason}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {destination.keywords.map((k) => (
          <span
            key={k}
            className="rounded-full border border-[var(--tv-border)]/80 bg-[var(--tv-card)]/50 px-3 py-1 text-xs font-semibold tracking-wide text-[var(--tv-ink)]/85"
          >
            {k}
          </span>
        ))}
      </div>
      <p className="tv-eyebrow mt-6 text-[var(--tv-subtle)]">예산 스타일</p>
      <p className="mt-2 text-sm font-medium leading-snug text-[var(--tv-ink)]">{destination.budgetStyle}</p>
      <div className="mt-8">
        <Button type="button" variant="primary" className="w-full" onClick={onPlanRoute}>
          이 도시로 일정 짜기
        </Button>
      </div>
    </Card>
  );
}
