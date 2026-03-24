import type {
  ItineraryDayBlock,
  ItineraryPlace,
  ItineraryPlaceCategory,
  ItineraryResult,
  ItineraryTimeSlot,
} from "@/types/travel";

const DEFAULT_BUDGET_TIPS = [
  "하루에 스플릿할 만한 식사나 체험은 한 번만 정하고, 나머지는 중간 가격대로 맞춰 보세요.",
  "실제 이동 패스에 맞는지 교통 패스·당일권을 비교해 보세요.",
  "시장·택시·현금만 되는 입장료를 위해 소액 현금을 조금 남겨 두세요.",
] as const;

const DEFAULT_TRAVEL_TIPS = [
  "명소를 동네별로 묶어 하루에 시내를 여러 번 가로지르지 않게 하세요.",
  "진짜 꼭 할 것만 예약하고, 컨디션과 날씨에 맞게 순서를 바꿀 여지를 두세요.",
  "오프라인 지도를 저장하고, 오후마다 실내 대안(카페·박물관)을 하나쯤 적어 두세요.",
] as const;

const PLACE_CATEGORIES: ItineraryPlaceCategory[] = [
  "sightseeing",
  "restaurant",
  "cafe",
  "museum",
  "hotel",
  "shopping",
  "nature",
  "other",
];

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

function parsePlaceCategory(raw: string): ItineraryPlaceCategory {
  const s = raw.trim().toLowerCase();
  if (PLACE_CATEGORIES.includes(s as ItineraryPlaceCategory)) return s as ItineraryPlaceCategory;
  return "other";
}

function parsePlaces(v: unknown): ItineraryPlace[] | undefined {
  if (!Array.isArray(v)) return undefined;
  const out: ItineraryPlace[] = [];
  for (const p of v) {
    if (!isRecord(p)) continue;
    const name = String(p.name ?? "").trim();
    if (!name) continue;
    out.push({
      category: parsePlaceCategory(String(p.category ?? "other")),
      name,
      note: String(p.note ?? "").trim() || undefined,
    });
  }
  return out.length > 0 ? out : undefined;
}

function parseTimeSlot(v: unknown): ItineraryTimeSlot {
  if (typeof v === "string") {
    const plan = v.trim();
    return { plan, reason: "" };
  }
  if (!isRecord(v)) return { plan: "", reason: "" };
  return {
    plan: String(v.plan ?? "").trim(),
    reason: String(v.reason ?? "").trim(),
    places: parsePlaces(v.places),
  };
}

function slotHasContent(s: ItineraryTimeSlot): boolean {
  if (s.plan.trim().length > 0) return true;
  return (s.places?.some((p) => p.name.trim().length > 0) ?? false);
}

function dayHasContent(day: ItineraryDayBlock): boolean {
  return slotHasContent(day.morning) || slotHasContent(day.afternoon) || slotHasContent(day.evening);
}

function parseStringArray(
  data: Record<string, unknown>,
  key: string,
  fallbacks: readonly string[],
): string[] {
  const raw = data[key];
  let arr: string[] = [];
  if (Array.isArray(raw)) {
    arr = raw.map((t) => String(t).trim()).filter(Boolean);
  }
  while (arr.length < 3) {
    arr.push(fallbacks[arr.length % fallbacks.length]);
  }
  return arr.slice(0, 3);
}

export function parseItineraryResultObject(data: unknown): ItineraryResult | null {
  if (!isRecord(data)) return null;

  const daysRaw = data.days;
  if (!Array.isArray(daysRaw) || daysRaw.length === 0) return null;

  const days: ItineraryDayBlock[] = daysRaw.map((d, i) => {
    if (!isRecord(d)) {
      return {
        day: i + 1,
        theme: "",
        morning: { plan: "", reason: "" },
        afternoon: { plan: "", reason: "" },
        evening: { plan: "", reason: "" },
        dailyBudgetNote: "",
      };
    }
    const dayNum = typeof d.day === "number" && Number.isFinite(d.day) ? Math.round(d.day) : i + 1;
    return {
      day: dayNum,
      theme: String(d.theme ?? "").trim(),
      morning: parseTimeSlot(d.morning),
      afternoon: parseTimeSlot(d.afternoon),
      evening: parseTimeSlot(d.evening),
      dailyBudgetNote: String(d.dailyBudgetNote ?? "").trim(),
    };
  });

  if (days.some((b) => !dayHasContent(b))) return null;

  const n = days.length;
  const title = String(data.title ?? "").trim() || `${n}일 일정`;
  const summary =
    String(data.summary ?? "").trim() ||
    "여행 성향, 예산, 관심사에 맞춘 여유 있는 일정 초안이에요.";

  return {
    title,
    summary,
    days,
    budgetTips: parseStringArray(data, "budgetTips", DEFAULT_BUDGET_TIPS),
    travelTips: parseStringArray(data, "travelTips", DEFAULT_TRAVEL_TIPS),
  };
}

export function parseItineraryResultJson(raw: string): ItineraryResult | null {
  try {
    const data = JSON.parse(raw);
    return parseItineraryResultObject(data);
  } catch {
    return null;
  }
}

export function parseItineraryResultFromUnknown(data: unknown): ItineraryResult | null {
  if (typeof data === "string") return parseItineraryResultJson(data);
  return parseItineraryResultObject(data);
}

function placeholderDay(dayIndex: number, destination: string): ItineraryDayBlock {
  return {
    day: dayIndex,
    theme: "여유 있는 하루",
    morning: {
      plan: `${destination} 숙소 근처에서 아침을 먹고 짧게 걸으며 방향을 잡아요.`,
      reason: "이동과 시차에 몸이 적응할 시간을 주면 이후 일정이 덜 빡빡해져요.",
      places: [
        { category: "cafe", name: `${destination} 인근 브런치 카페 (현지 검색으로 상호 확인)`, note: "샘플" },
        { category: "sightseeing", name: `${destination} 시청·광장 일대 산책`, note: "동선 익히기" },
      ],
    },
    afternoon: {
      plan: "핵심 활동 하나와 긴 휴식(카페·공원)을 붙여 두어 호흡을 넓혀요.",
      reason: "하이라이트를 연달아 밀어 넣지 않아 하루가 숨 쉴 수 있게 해요.",
      places: [
        { category: "museum", name: `${destination} 대표 박물관·미술관 (공식 사이트로 예약·휴무 확인)`, note: "샘플" },
      ],
    },
    evening: {
      plan: "오후를 마친 동네나 가까운 거리에서 가볍게 저녁을 해결해요.",
      reason: "밤 이동을 줄이면 피로가 덜 쌓이고 동선도 현실적으로 유지돼요.",
      places: [
        { category: "restaurant", name: `${destination} 현지 식재료 맛집 거리 (리뷰·웨이팅 확인)`, note: "샘플" },
        { category: "hotel", name: "숙소 인근 야경·산책 코스", note: "숙소 기준으로 조정" },
      ],
    },
    dailyBudgetNote: "유료 하이라이트는 하루 한 가지 정도로 두고, 간식·교통은 예측 가능하게.",
  };
}

export function normalizeItineraryDayCount(
  result: ItineraryResult,
  expectedDays: number,
  destinationLabel: string,
): ItineraryResult {
  const n = Math.min(14, Math.max(1, Math.round(expectedDays)));
  const dest = destinationLabel.trim() || "목적지";
  const days: ItineraryDayBlock[] = result.days.slice(0, n).map((d, i) => ({ ...d, day: i + 1 }));
  while (days.length < n) {
    days.push(placeholderDay(days.length + 1, dest));
  }
  return { ...result, days };
}
