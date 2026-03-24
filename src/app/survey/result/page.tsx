"use client";

import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { DESTINATIONS_BY_PERSONALITY, TRAVEL_PERSONALITIES } from "@/data/personality-destinations";
import { DestinationCard } from "@/components/destinations/destination-card";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardMuted } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/empty-state";
import { useTravel } from "@/context/travel-context";

export default function SurveyResultPage() {
  const router = useRouter();
  const { travelPersonalityId, selectDestination } = useTravel();

  const personality = travelPersonalityId ? TRAVEL_PERSONALITIES[travelPersonalityId] : null;
  const destinations = travelPersonalityId ? DESTINATIONS_BY_PERSONALITY[travelPersonalityId] : [];

  const empty = useMemo(
    () => (
      <EmptyState
        title="아직 설문 결과가 없어요"
        description="설문을 완료하면 여행 유형과 추천 목적지를 볼 수 있어요."
        action={<ButtonLink href="/survey/start">설문 시작</ButtonLink>}
      />
    ),
    [],
  );

  if (!personality) return empty;

  return (
    <div className="space-y-12 sm:space-y-14">
      <section className="mx-auto max-w-2xl text-center">
        <p className="tv-eyebrow text-[var(--tv-muted)]">당신의 여행 유형</p>
        <h1 className="font-display mt-4 text-3xl font-semibold tracking-tight text-[var(--tv-ink)] sm:text-4xl md:text-[2.75rem]">
          {personality.name}
        </h1>
        <Card className="mx-auto mt-8 max-w-xl text-left" padding="p-6 sm:p-8">
          <p className="text-base leading-relaxed text-[var(--tv-muted)] sm:text-lg">{personality.description}</p>
        </Card>
      </section>

      <section>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[var(--tv-ink)]">
              어울릴 만한 목적지
            </h2>
            <CardMuted className="!mt-2 max-w-lg !text-sm">
              리듬에 맞춰 고른 세 곳이에요. 마음에 드는 카드에서 일정으로 넘어가 보세요.
            </CardMuted>
          </div>
          <ButtonLink href="/survey/questions" variant="secondary" className="shrink-0 self-start sm:self-auto">
            설문 다시 하기
          </ButtonLink>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {destinations.map((d) => (
            <DestinationCard
              key={d.slug}
              destination={d}
              onPlanRoute={() => {
                selectDestination(d);
                router.push(`/plan?destination=${encodeURIComponent(d.slug)}`);
              }}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
