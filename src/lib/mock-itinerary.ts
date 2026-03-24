import { TRAVEL_PERSONALITIES } from "@/data/personality-destinations";
import type {
  ItineraryDayBlock,
  ItineraryPlace,
  ItineraryResult,
  PlanFormValues,
  TravelPersonalityId,
} from "@/types/travel";

export interface ItineraryRequestPayload extends PlanFormValues {
  travelPersonalityId: TravelPersonalityId;
}

function clampDays(n: number): number {
  if (!Number.isFinite(n) || n < 1) return 3;
  return Math.min(14, Math.max(1, Math.round(n)));
}

function morningPlaces(destination: string, personalityId: TravelPersonalityId): ItineraryPlace[] {
  const d = destination;
  const base: ItineraryPlace[] = [
    {
      category: "cafe",
      name: `${d} 시내·숙소 인근 브런치 카페 (지도에서 평점·영업시간 확인)`,
      note: "샘플",
    },
    {
      category: "sightseeing",
      name: `${d} 대표 광장·올드타운 산책 코스`,
      note: "동선 익히기",
    },
  ];
  if (personalityId === "food") {
    return [
      {
        category: "cafe",
        name: `${d} 현지 로스터리·베이커리 (아침 회전율 낮은 시간대 추천)`,
        note: "샘플",
      },
      {
        category: "restaurant",
        name: `${d} 전통 아침 식사 맛집 거리`,
        note: "웨이팅·현금 여부 확인",
      },
    ];
  }
  if (personalityId === "healing") {
    return [
      {
        category: "cafe",
        name: `${d} 한적한 동네 카페 (테라스·창가 좌석)`,
        note: "샘플",
      },
      {
        category: "nature",
        name: `${d} 근교 공원·강변 산책로`,
        note: "날씨에 맞게 조정",
      },
    ];
  }
  return base;
}

function afternoonPlaces(destination: string, personalityId: TravelPersonalityId, day: number): ItineraryPlace[] {
  const d = destination;
  const museumAlt = day % 2 === 0 ? "미술관" : "박물관";
  if (personalityId === "activity") {
    return [
      {
        category: "sightseeing",
        name: `${d} 하이킹·전망·액티비티 존 (예약·장비 확인)`,
        note: "샘플",
      },
      {
        category: "cafe",
        name: `${d} 활동 후 휴식 카페`,
        note: "샘플",
      },
    ];
  }
  if (personalityId === "city") {
    return [
      {
        category: "museum",
        name: `${d} 시립 ${museumAlt} 또는 대형 전시관 (공식 예약·휴무일 확인)`,
        note: "샘플",
      },
      {
        category: "shopping",
        name: `${d} 백화점·에스닉 마켓·부티크 거리`,
        note: "세일·영업시간 확인",
      },
    ];
  }
  return [
    {
      category: "museum",
      name: `${d} 대표 ${museumAlt} (오디오가이드·사전 예약)`,
      note: "샘플",
    },
    {
      category: "cafe",
      name: `${d} 전시장 인근 디저트·티 하우스`,
      note: "샘플",
    },
  ];
}

function eveningPlaces(destination: string, personalityId: TravelPersonalityId): ItineraryPlace[] {
  const d = destination;
  if (personalityId === "food") {
    return [
      {
        category: "restaurant",
        name: `${d} 현지 셰프 레스토랑 또는 미슐랭 가이드 입문 코스 (예약 필수 여부 확인)`,
        note: "샘플",
      },
      {
        category: "cafe",
        name: `${d} 야경 보이는 루프탑·와인 바`,
        note: "샘플",
      },
    ];
  }
  return [
    {
      category: "restaurant",
      name: `${d} 동네 비스트로·현지인 단골 식당 (리뷰·웨이팅 확인)`,
      note: "샘플",
    },
    {
      category: "hotel",
      name: `${d} 숙소 인근 야경·산책 (동선은 숙소 기준으로 조정)`,
      note: "샘플",
    },
  ];
}

function dayBlock(
  day: number,
  destination: string,
  personalityName: string,
  personalityId: TravelPersonalityId,
  pace: string,
  interests: string,
  companion: string,
  budget: string,
  special: string,
  diningHint: string,
  cultureHint: string,
): ItineraryDayBlock {
  const spec = special ? ` (${special} 반영)` : "";
  const dine = diningHint ? ` ${diningHint}` : "";
  const cult = cultureHint ? ` ${cultureHint}` : "";
  return {
    day,
    theme: `${personalityName}에 맞는 하루`,
    morning: {
      plan: `${destination} 숙소 근처에서 아침 식사와 짧은 산책으로 하루를 열어요. 같은 동네 안에서 움직이며 카페와 산책 코스를 묶습니다.${dine}`,
      reason: `${pace} 속도에 맞춰 ${companion} 동행에 부담 없이 시작하고, 예약이 있는 활동 전에 리듬을 맞추기 좋아요.${spec}`,
      places: morningPlaces(destination, personalityId),
    },
    afternoon: {
      plan: `${interests || "관심사"}와 ${cultureHint || "문화·관광"}에 맞춰 핵심 스팟 하나와 근처 휴식(카페·공원)을 붙여요. 한 오후에 동선이 멀어지지 않게 합니다.${cult}`,
      reason: "한 블록에 과밀하지 않게 해서 이동 피로 대비 즐거움이 커지도록 해요.",
      places: afternoonPlaces(destination, personalityId, day),
    },
    evening: {
      plan: "오후를 마친 동네나 짧은 이동 거리 안에서 저녁 식사와 가벼운 산책·야경으로 마무리해요.",
      reason: `저녁은 가볍게 마무리해 하루가 꽉 찬 느낌은 주되 과속하지 않게 하고, ${budget} 수준에 맞는 한 끼를 노려요.`,
      places: eveningPlaces(destination, personalityId),
    },
    dailyBudgetNote: `${budget} 기준으로 유료 입장·시식·체험은 하루 한 번 정도, 나머지는 가벼운 식사와 교통에 맞추면 균형이 잡혀요.`,
  };
}

function trimJoin(parts: string[]): string {
  return parts.map((s) => s.trim()).filter(Boolean).join(" ");
}

export function buildMockItinerary(input: ItineraryRequestPayload): ItineraryResult {
  const daysCount = clampDays(input.tripDurationDays);
  const personality = TRAVEL_PERSONALITIES[input.travelPersonalityId];

  const diningHint =
    input.diningCafeDetail.trim() ||
    (input.travelPersonalityId === "food" ? "미식 코스는 예약·웨이팅을 미리 확인하세요." : "");
  const cultureHint = input.cultureSightseeingDetail.trim();

  const days: ItineraryDayBlock[] = Array.from({ length: daysCount }, (_, i) =>
    dayBlock(
      i + 1,
      input.destination,
      personality.name,
      input.travelPersonalityId,
      input.travelPace,
      input.travelInterests,
      input.companionType,
      input.budget,
      input.specialRequests,
      diningHint,
      cultureHint,
    ),
  );

  const extraContext = trimJoin([
    input.preferredCountriesRegions ? `희망 지역·국가: ${input.preferredCountriesRegions}` : "",
    input.budgetDetail ? `예산 세부: ${input.budgetDetail}` : "",
    input.accommodationDetail ? `숙소: ${input.accommodationDetail}` : "",
  ]);

  return {
    title: `${input.destination} · ${daysCount}일 · ${personality.name}`,
    summary: trimJoin([
      `${input.travelPace} 속도로 ${input.companionType}과 떠나는 ${input.destination} 여행 초안이에요.`,
      `${personality.name} 성향—${personality.description.slice(0, 100).trim()}…`,
      input.travelInterests.trim() ? `관심사: ${input.travelInterests.trim()}.` : "",
      extraContext ? extraContext + "." : "",
      "장소 이름은 샘플이므로 출발 전 지도·공식 사이트로 상호·영업시간을 꼭 확인하세요.",
    ]),
    days,
    budgetTips: [
      input.budgetDetail
        ? `예산 세부 메모를 반영해요: ${input.budgetDetail.slice(0, 200)}${input.budgetDetail.length > 200 ? "…" : ""}`
        : `"${input.budget}"이면 하루에 스플릿할 만한 식사나 체험은 한 번, 나머지는 동네 단가에 맞추면 좋아요.`,
      `교통 패스·당일권이 이동 패턴에 맞는지 비교해 보세요.`,
      `${input.destination}에서는 커피·간식 같은 작은 지출이 금방 쌓이니 소액도 가볍게 기록해 두세요.`,
    ],
    travelTips: [
      input.preferredCountriesRegions
        ? `희망 국가·지역(${input.preferredCountriesRegions})을 염두에 두고 동선을 한 구역씩 묶으면 이동이 줄어요.`
        : `${input.destination}에서는 하루 동선을 1~2개 인접 구역으로 묶으면 체력과 시간이 아껴져요.`,
      input.accommodationDetail
        ? `숙소 조건을 반영해요: ${input.accommodationDetail.slice(0, 180)}${input.accommodationDetail.length > 180 ? "…" : ""}`
        : `첫날은 시차·기후 적응을 위해 일정을 한 단계 가볍게 두는 것도 좋아요.`,
      `꼭 가야 할 곳은 영업·휴무를 다시 확인하고, 같은 구역 안에서 순서만 바꿔도 여유가 생겨요.`,
    ],
  };
}
