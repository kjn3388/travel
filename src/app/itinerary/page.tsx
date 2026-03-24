"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { interpretItineraryApiResponse } from "@/lib/itinerary-client-response";
import { Card, CardTitle } from "@/components/ui/card";
import { Button, ButtonLink } from "@/components/ui/button";
import { ItineraryPageSkeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import { EmptyState } from "@/components/ui/empty-state";
import { useTravel } from "@/context/travel-context";
import type {
  ItineraryPlaceCategory,
  ItineraryResult,
  ItineraryTimeSlot,
  TravelPersonalityId,
} from "@/types/travel";

const PLACE_CATEGORY_LABEL: Record<ItineraryPlaceCategory, string> = {
  sightseeing: "관광",
  restaurant: "맛집",
  cafe: "카페",
  museum: "박물관·전시",
  hotel: "숙소",
  shopping: "쇼핑",
  nature: "자연",
  other: "기타",
};

function TimeSlotBlock({ label, slot }: { label: string; slot: ItineraryTimeSlot }) {
  const places = slot.places?.filter((p) => p.name.trim()) ?? [];
  return (
    <div className="group rounded-2xl border border-[var(--tv-border)]/80 bg-white/70 p-4 shadow-sm transition duration-200 hover:border-[color-mix(in_srgb,var(--tv-teal)_18%,var(--tv-border))] hover:shadow-[var(--tv-shadow)] sm:p-5">
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--tv-teal)]">{label}</p>
      <p className="mt-3 text-sm font-semibold leading-relaxed text-[var(--tv-ink)] sm:text-[0.9375rem]">{slot.plan}</p>
      {slot.reason ? (
        <p className="mt-3 text-xs leading-relaxed text-[var(--tv-muted)] sm:text-sm">
          <span className="font-semibold text-[var(--tv-ink)]/80">이렇게 제안하는 이유 · </span>
          {slot.reason}
        </p>
      ) : null}
      {places.length > 0 ? (
        <ul className="mt-4 space-y-3 border-t border-[var(--tv-border)]/60 pt-4">
          {places.map((p, i) => (
            <li key={i} className="text-sm leading-relaxed text-[var(--tv-ink)]/92">
              <div className="flex flex-wrap items-baseline gap-2">
                <span className="inline-flex shrink-0 rounded-full bg-[var(--tv-teal-soft)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--tv-teal)]">
                  {PLACE_CATEGORY_LABEL[p.category]}
                </span>
                <span className="font-semibold text-[var(--tv-ink)]">{p.name}</span>
              </div>
              {p.note ? <p className="mt-1.5 pl-0 text-xs text-[var(--tv-muted)] sm:pl-1 sm:text-sm">{p.note}</p> : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function DayCard({ day }: { day: ItineraryResult["days"][number] }) {
  return (
    <Card className="overflow-hidden border-[var(--tv-border)]/70" padding="p-6 sm:p-8">
      <div className="flex flex-col gap-2 border-b border-[var(--tv-border)]/50 pb-5 sm:flex-row sm:items-end sm:justify-between sm:gap-6">
        <p className="tv-eyebrow text-[var(--tv-accent)]">{day.day}일차</p>
        {day.theme ? (
          <p className="font-display text-lg font-semibold leading-snug text-[var(--tv-ink)] sm:text-right sm:text-xl">
            {day.theme}
          </p>
        ) : null}
      </div>
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <TimeSlotBlock label="오전" slot={day.morning} />
        <TimeSlotBlock label="오후" slot={day.afternoon} />
        <TimeSlotBlock label="저녁" slot={day.evening} />
      </div>
      {day.dailyBudgetNote ? (
        <p className="mt-6 rounded-2xl border border-[var(--tv-border)]/60 bg-gradient-to-br from-[var(--tv-card)]/50 to-white/80 px-4 py-3.5 text-sm leading-relaxed text-[var(--tv-ink)]/90">
          <span className="font-semibold text-[var(--tv-muted)]">오늘 예산 팁 · </span>
          {day.dailyBudgetNote}
        </p>
      ) : null}
    </Card>
  );
}

function TipList({ title, items }: { title: string; items: string[] }) {
  return (
    <Card padding="p-6 sm:p-8">
      <CardTitle className="!text-lg">{title}</CardTitle>
      <ul className="mt-5 space-y-4 text-sm leading-relaxed text-[var(--tv-ink)]/90 sm:text-[0.9375rem]">
        {items.map((t, i) => (
          <li key={i} className="flex gap-4">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[var(--tv-accent-soft)] to-[var(--tv-teal-soft)] text-xs font-bold text-[var(--tv-teal)]">
              {i + 1}
            </span>
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function ItineraryPage() {
  const router = useRouter();
  const { itinerary, itineraryMeta, lastPlan, travelPersonalityId, setItinerary } = useTravel();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const personalityForApi: TravelPersonalityId = travelPersonalityId ?? "city";

  const regenerate = useCallback(async () => {
    if (!lastPlan) {
      router.push("/plan");
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...lastPlan,
          destination: lastPlan.destination.trim(),
          travelPersonalityId: personalityForApi,
        }),
      });

      let json: unknown;
      try {
        json = await res.json();
      } catch {
        throw new Error("서버 응답을 읽을 수 없어요. 연결을 확인한 뒤 다시 시도해 주세요.");
      }

      const out = interpretItineraryApiResponse(json);
      if (!out.ok) {
        throw new Error(out.error);
      }

      setItinerary(out.data, { source: out.source, notice: out.notice });
    } catch (e) {
      setError(e instanceof Error ? e.message : "문제가 발생했어요");
    } finally {
      setLoading(false);
    }
  }, [lastPlan, personalityForApi, router, setItinerary]);

  if (!itinerary) {
    return (
      <EmptyState
        title="아직 일정이 없어요"
        description="일정 설계 페이지에서 조건을 입력하면 하루 단위 초안이 여기에 표시돼요."
        action={<ButtonLink href="/plan">일정 짜기로 가기</ButtonLink>}
      />
    );
  }

  if (loading) {
    return <ItineraryPageSkeleton />;
  }

  const showMockNotice = itineraryMeta && itineraryMeta.source !== "openai" && itineraryMeta.notice;

  return (
    <div className="space-y-12 sm:space-y-14">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-2xl">
          <p className="tv-eyebrow text-[var(--tv-muted)]">나의 일정</p>
          <h1 className="font-display mt-4 text-3xl font-semibold tracking-tight text-[var(--tv-ink)] sm:text-4xl md:text-[2.5rem] md:leading-tight">
            {itinerary.title}
          </h1>
          {lastPlan ? (
            <p className="mt-4 text-sm font-medium text-[var(--tv-muted)] sm:text-base">
              <span className="text-[var(--tv-ink)]/80">{lastPlan.destination}</span>
              <span className="mx-2 text-[var(--tv-border)]">·</span>
              {lastPlan.tripDurationDays}일
              <span className="mx-2 text-[var(--tv-border)]">·</span>
              {lastPlan.travelPace}
              <span className="mx-2 text-[var(--tv-border)]">·</span>
              {lastPlan.budget}
            </p>
          ) : null}
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:shrink-0">
          <Button type="button" variant="secondary" onClick={() => router.push("/plan")} className="sm:min-w-[140px]">
            입력으로 돌아가기
          </Button>
          <Button type="button" variant="primary" onClick={() => void regenerate()} className="sm:min-w-[140px]">
            다시 생성
          </Button>
        </div>
      </div>

      <Card
        className="border-[color-mix(in_srgb,var(--tv-teal)_12%,var(--tv-border))] bg-gradient-to-br from-[var(--tv-surface)] via-white/90 to-[var(--tv-teal-soft)]"
        padding="p-6 sm:p-8"
      >
        <h2 className="font-display text-lg font-semibold tracking-tight text-[var(--tv-ink)] sm:text-xl">한눈에 보기</h2>
        <p className="mt-4 text-base leading-relaxed text-[var(--tv-ink)]/88 sm:text-[1.05rem]">{itinerary.summary}</p>
      </Card>

      {showMockNotice ? (
        <div
          role="status"
          className="rounded-3xl border border-amber-200/90 bg-gradient-to-r from-amber-50/95 to-orange-50/40 px-5 py-4 text-sm leading-relaxed text-amber-950 shadow-[var(--tv-shadow)]"
        >
          <span className="font-semibold">알림 · </span>
          {itineraryMeta.notice}
        </div>
      ) : null}

      {error ? <ErrorState message={error} onRetry={() => void regenerate()} /> : null}

      <section className="space-y-5">
        <div>
          <h2 className="font-display text-xl font-semibold text-[var(--tv-ink)] sm:text-2xl">일차별 일정</h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--tv-muted)]">
            각 블록에는 동선 설명, 맛집·카페·박물관·숙소 등 장소 후보, 그리고 성향·속도·예산에 맞춘 짧은 이유가
            들어 있어요. 실제 방문 전에는 상호·영업시간을 지도나 공식 사이트로 다시 확인하세요.
          </p>
        </div>
        <div className="space-y-6">
          {itinerary.days.map((d) => (
            <DayCard key={d.day} day={d} />
          ))}
        </div>
      </section>

      <section className="grid gap-6 lg:grid-cols-2">
        <TipList title="예산 팁" items={itinerary.budgetTips} />
        <TipList title="여행 팁" items={itinerary.travelTips} />
      </section>
    </div>
  );
}
