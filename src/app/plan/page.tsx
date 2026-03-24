"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { getDestinationBySlug } from "@/data/personality-destinations";
import { interpretItineraryApiResponse } from "@/lib/itinerary-client-response";
import { Card, CardMuted, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlanFormSkeleton } from "@/components/ui/skeleton";
import { ErrorState } from "@/components/ui/error-state";
import { useTravel } from "@/context/travel-context";
import type { PlanFormValues, TravelPersonalityId } from "@/types/travel";

const COMPANIONS = ["혼자", "연인", "친구", "가족", "단체·투어"];
const PACES = ["여유롭게", "적당히", "빽빽하게", "즉흥적으로"];
const BUDGETS = ["가성비", "보통", "여유 있게", "럭셔리"];

function defaultForm(destinationName: string): PlanFormValues {
  return {
    destination: destinationName,
    tripDurationDays: 3,
    budget: "보통",
    companionType: "연인",
    travelPace: "적당히",
    travelInterests: "동네 산책, 대표 박물관 하나, 현지 카페",
    preferredCountriesRegions: "",
    budgetDetail: "",
    accommodationDetail: "",
    diningCafeDetail: "",
    cultureSightseeingDetail: "",
    specialRequests: "",
  };
}

function PlanPageContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { selectedDestination, travelPersonalityId, setLastPlan, setItinerary, selectDestination } = useTravel();

  const [form, setForm] = useState<PlanFormValues>(() => defaultForm(selectedDestination?.name ?? ""));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const slug = searchParams.get("destination");
    if (slug) {
      const d = getDestinationBySlug(slug);
      if (d) {
        selectDestination(d);
        setForm((f) => ({ ...f, destination: d.name }));
      }
    } else if (selectedDestination?.name) {
      setForm((f) => ({ ...f, destination: selectedDestination.name }));
    }
  }, [searchParams, selectedDestination, selectDestination]);

  const personalityForApi: TravelPersonalityId = travelPersonalityId ?? "city";

  const hint = useMemo(() => {
    if (!travelPersonalityId) {
      return "설문을 먼저 완료하면 여행 유형에 더 맞는 일정 초안을 받기 쉬워요.";
    }
    return null;
  }, [travelPersonalityId]);

  const submit = useCallback(async () => {
    setError(null);
    setLoading(true);
    setLastPlan(form);
    try {
      const res = await fetch("/api/itinerary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          destination: form.destination.trim(),
          tripDurationDays: form.tripDurationDays,
          budget: form.budget,
          companionType: form.companionType,
          travelPersonalityId: personalityForApi,
          travelPace: form.travelPace,
          travelInterests: form.travelInterests,
          preferredCountriesRegions: form.preferredCountriesRegions,
          budgetDetail: form.budgetDetail,
          accommodationDetail: form.accommodationDetail,
          diningCafeDetail: form.diningCafeDetail,
          cultureSightseeingDetail: form.cultureSightseeingDetail,
          specialRequests: form.specialRequests,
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
      router.push("/itinerary");
    } catch (e) {
      setError(e instanceof Error ? e.message : "문제가 발생했어요");
    } finally {
      setLoading(false);
    }
  }, [form, personalityForApi, router, setItinerary, setLastPlan]);

  if (loading) {
    return <PlanFormSkeleton />;
  }

  return (
    <div className="mx-auto max-w-2xl space-y-10">
      <div className="text-center">
        <p className="tv-eyebrow text-[var(--tv-muted)]">일정 설계</p>
        <h1 className="font-display mt-4 text-3xl font-semibold tracking-tight text-[var(--tv-ink)] sm:text-4xl">
          여행을 구체화해 볼까요
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-[var(--tv-muted)] sm:text-base">
          입력 내용은 서버에서만 처리돼요. API 키는 절대 브라우저로 나가지 않아요.{" "}
          <code className="rounded-md bg-[var(--tv-card)] px-1.5 py-0.5 text-xs font-medium text-[var(--tv-ink)]">
            OPENAI_API_KEY
          </code>
          를 서버에 두면 AI 일정 생성을 쓸 수 있어요.
        </p>
      </div>

      {!form.destination.trim() ? (
        <div className="rounded-2xl border border-dashed border-[var(--tv-border)] bg-[var(--tv-surface)]/90 px-5 py-4 text-center text-sm text-[var(--tv-muted)] shadow-sm">
          아래 양식에 목적지를 적거나,{" "}
          <Link
            href="/survey/start"
            className="font-semibold text-[var(--tv-accent)] underline decoration-[var(--tv-accent)]/30 underline-offset-4 transition hover:decoration-[var(--tv-accent)]"
          >
            설문
          </Link>
          에서 맞춤 추천을 받아 보세요.
        </div>
      ) : null}

      {error ? <ErrorState message={error} onRetry={() => void submit()} /> : null}

      <Card padding="p-6 sm:p-9">
        <CardTitle>여행 정보</CardTitle>
        {hint ? (
          <CardMuted>{hint}</CardMuted>
        ) : (
          <CardMuted>목적지를 고르고 들어오면 알고 있는 값은 미리 채워 둘게요.</CardMuted>
        )}

        <div className="mt-10 space-y-6">
          <label className="block">
            <span className="text-sm font-semibold text-[var(--tv-ink)]">목적지</span>
            <input
              className="tv-field"
              value={form.destination}
              onChange={(e) => setForm((f) => ({ ...f, destination: e.target.value }))}
              placeholder="예: 리스본, 교토, 방콕"
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[var(--tv-ink)]">여행 기간 (일)</span>
            <input
              type="number"
              min={1}
              max={14}
              className="tv-field tabular-nums"
              value={form.tripDurationDays}
              onChange={(e) => setForm((f) => ({ ...f, tripDurationDays: Number(e.target.value) || 1 }))}
            />
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[var(--tv-ink)]">예산</span>
            <select
              className="tv-field cursor-pointer appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364605c'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
              }}
              value={form.budget}
              onChange={(e) => setForm((f) => ({ ...f, budget: e.target.value }))}
            >
              {BUDGETS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[var(--tv-ink)]">동행</span>
            <select
              className="tv-field cursor-pointer appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364605c'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
              }}
              value={form.companionType}
              onChange={(e) => setForm((f) => ({ ...f, companionType: e.target.value }))}
            >
              {COMPANIONS.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[var(--tv-ink)]">여행 속도</span>
            <select
              className="tv-field cursor-pointer appearance-none bg-[length:1rem] bg-[right_1rem_center] bg-no-repeat pr-10"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%2364605c'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'/%3E%3C/svg%3E")`,
              }}
              value={form.travelPace}
              onChange={(e) => setForm((f) => ({ ...f, travelPace: e.target.value }))}
            >
              {PACES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-sm font-semibold text-[var(--tv-ink)]">관심사</span>
            <textarea
              rows={3}
              className="tv-field min-h-[5.5rem] resize-y"
              value={form.travelInterests}
              onChange={(e) => setForm((f) => ({ ...f, travelInterests: e.target.value }))}
            />
          </label>

          <div className="border-t border-[var(--tv-border)]/70 pt-8">
            <p className="text-sm font-semibold text-[var(--tv-ink)]">상세 요청 (선택)</p>
            <p className="mt-2 text-xs leading-relaxed text-[var(--tv-muted)] sm:text-sm">
              예산 나누기, 희망 국가·동네, 숙소·맛집·문화 취향을 적을수록 일정에 반영하기 쉬워요. AI 생성 시 각 블록마다 카페·맛집·박물관·호텔 등
              구체 장소 후보도 더 풍부해집니다.
            </p>
            <div className="mt-6 space-y-6">
              <label className="block">
                <span className="text-sm font-semibold text-[var(--tv-ink)]">희망 국가·도시·지역</span>
                <textarea
                  rows={2}
                  className="tv-field mt-1.5 min-h-[4rem] resize-y"
                  value={form.preferredCountriesRegions}
                  onChange={(e) => setForm((f) => ({ ...f, preferredCountriesRegions: e.target.value }))}
                  placeholder="예: 포르투갈 전체 / 리스본+포르투 / 교토 동쪽만"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-[var(--tv-ink)]">예산 세부</span>
                <textarea
                  rows={3}
                  className="tv-field mt-1.5 min-h-[5rem] resize-y"
                  value={form.budgetDetail}
                  onChange={(e) => setForm((f) => ({ ...f, budgetDetail: e.target.value }))}
                  placeholder="숙박·식사·교통·입장료·쇼핑에 얼마씩 쓰고 싶은지, 현금/카드 비중 등"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-[var(--tv-ink)]">숙소 선호</span>
                <textarea
                  rows={2}
                  className="tv-field mt-1.5 min-h-[4rem] resize-y"
                  value={form.accommodationDetail}
                  onChange={(e) => setForm((f) => ({ ...f, accommodationDetail: e.target.value }))}
                  placeholder="등급, 브랜드, 조식, 조용한 동네, 역과의 거리 등"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-[var(--tv-ink)]">맛집·카페 취향</span>
                <textarea
                  rows={2}
                  className="tv-field mt-1.5 min-h-[4rem] resize-y"
                  value={form.diningCafeDetail}
                  onChange={(e) => setForm((f) => ({ ...f, diningCafeDetail: e.target.value }))}
                  placeholder="로컬 푸드, 미슐랭, 브런치, 디저트, 피하고 싶은 음식 등"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-[var(--tv-ink)]">문화·관광 취향</span>
                <textarea
                  rows={2}
                  className="tv-field mt-1.5 min-h-[4rem] resize-y"
                  value={form.cultureSightseeingDetail}
                  onChange={(e) => setForm((f) => ({ ...f, cultureSightseeingDetail: e.target.value }))}
                  placeholder="박물관·미술관, 랜드마크, 쇼핑, 야경, 사진 스팟 등"
                />
              </label>
            </div>
          </div>

          <label className="block">
            <span className="text-sm font-semibold text-[var(--tv-ink)]">특별 요청</span>
            <textarea
              rows={2}
              className="tv-field min-h-[4rem] resize-y"
              value={form.specialRequests}
              onChange={(e) => setForm((f) => ({ ...f, specialRequests: e.target.value }))}
              placeholder="식단, 이동 편의, 꼭 가고 싶은 곳 등"
            />
          </label>
        </div>

        <div className="mt-12 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between sm:gap-4">
          <Button type="button" variant="secondary" onClick={() => router.back()} className="sm:min-w-[120px]">
            뒤로
          </Button>
          <Button
            type="button"
            variant="primary"
            onClick={() => void submit()}
            disabled={!form.destination.trim()}
            className="sm:min-w-[200px]"
          >
            일정 생성하기
          </Button>
        </div>
      </Card>
    </div>
  );
}

export default function PlanPage() {
  return (
    <Suspense fallback={<PlanFormSkeleton />}>
      <PlanPageContent />
    </Suspense>
  );
}
