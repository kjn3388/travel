/** Survey answer index: 0 = A, 1 = B, 2 = C, 3 = D */
export type SurveyAnswerIndex = 0 | 1 | 2 | 3;

export type TravelPersonalityId = "city" | "food" | "healing" | "activity";

export interface TravelPersonality {
  id: TravelPersonalityId;
  name: string;
  description: string;
}

export interface Destination {
  slug: string;
  name: string;
  recommendationReason: string;
  keywords: string[];
  budgetStyle: string;
  personalityId: TravelPersonalityId;
}

export interface SurveyQuestion {
  id: number;
  prompt: string;
  options: { label: string; value: SurveyAnswerIndex }[];
}

export interface PlanFormValues {
  destination: string;
  tripDurationDays: number;
  budget: string;
  companionType: string;
  travelPace: string;
  travelInterests: string;
  /** 희망 국가·도시·지역 (복수 가능, 자유 입력) */
  preferredCountriesRegions: string;
  /** 예산을 숙박·식사·교통·입장료 등으로 나눈 세부 메모 */
  budgetDetail: string;
  /** 숙소 등급, 브랜드 선호, 동네, 조식 등 */
  accommodationDetail: string;
  /** 맛집·카페 스타일, 피하고 싶은 음식 등 */
  diningCafeDetail: string;
  /** 박물관·미술관·랜드마크·쇼핑 등 문화·관광 취향 */
  cultureSightseeingDetail: string;
  specialRequests: string;
}

/** 시간대별 추천 장소 (실제 상호·시설명을 모델이 채움) */
export type ItineraryPlaceCategory =
  | "sightseeing"
  | "restaurant"
  | "cafe"
  | "museum"
  | "hotel"
  | "shopping"
  | "nature"
  | "other";

export interface ItineraryPlace {
  category: ItineraryPlaceCategory;
  name: string;
  note?: string;
}

/** 하루 중 한 타임블록 */
export interface ItineraryTimeSlot {
  plan: string;
  reason: string;
  /** 맛집·카페·박물관·호텔 등 구체 장소 (선택, 없을 수 있음) */
  places?: ItineraryPlace[];
}

export interface ItineraryDayBlock {
  day: number;
  theme: string;
  morning: ItineraryTimeSlot;
  afternoon: ItineraryTimeSlot;
  evening: ItineraryTimeSlot;
  dailyBudgetNote: string;
}

export interface ItineraryResult {
  title: string;
  summary: string;
  days: ItineraryDayBlock[];
  budgetTips: string[];
  travelTips: string[];
}
