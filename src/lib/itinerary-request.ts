import type { ItineraryGenerationErrorCode, ItineraryGenerationRequest } from "@/types/itinerary-api";
import type { ItineraryRequestPayload } from "@/lib/mock-itinerary";
import type { TravelPersonalityId } from "@/types/travel";

function isTravelPersonalityId(v: unknown): v is TravelPersonalityId {
  return v === "city" || v === "food" || v === "healing" || v === "activity";
}

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

export function parseItineraryRequestBody(body: unknown):
  | { ok: true; payload: ItineraryRequestPayload }
  | { ok: false; error: string; code: ItineraryGenerationErrorCode } {
  if (!isRecord(body)) {
    return { ok: false, error: "요청 본문은 JSON 객체여야 해요.", code: "INVALID_JSON" };
  }

  const destination = String(body.destination ?? "").trim();
  if (!destination) {
    return {
      ok: false,
      error: "목적지를 입력해 주세요. 일정을 구성하려면 필요해요.",
      code: "VALIDATION_DESTINATION",
    };
  }

  const rawDuration = body.tripDurationDays ?? body.duration;
  const durationNum = Number(rawDuration);
  if (!Number.isFinite(durationNum) || durationNum < 1 || durationNum > 14 || !Number.isInteger(durationNum)) {
    return {
      ok: false,
      error: "여행 기간은 1일 이상 14일 이하의 정수로 입력해 주세요.",
      code: "VALIDATION_DURATION",
    };
  }

  const travelPersonalityId = body.travelPersonalityId;
  if (!isTravelPersonalityId(travelPersonalityId)) {
    return {
      ok: false,
      error: "여행 성향이 없거나 올바르지 않아요. 설문을 완료했는지 확인해 주세요.",
      code: "VALIDATION_PERSONALITY",
    };
  }

  const payload: ItineraryRequestPayload = {
    destination,
    tripDurationDays: durationNum,
    budget: String(body.budget ?? "").trim() || "미지정",
    companionType: String(body.companionType ?? "").trim() || "미지정",
    travelPace: String(body.travelPace ?? "").trim() || "적당히",
    travelInterests: String(body.travelInterests ?? "").trim(),
    preferredCountriesRegions: String(body.preferredCountriesRegions ?? "").trim(),
    budgetDetail: String(body.budgetDetail ?? "").trim(),
    accommodationDetail: String(body.accommodationDetail ?? "").trim(),
    diningCafeDetail: String(body.diningCafeDetail ?? "").trim(),
    cultureSightseeingDetail: String(body.cultureSightseeingDetail ?? "").trim(),
    specialRequests: String(body.specialRequests ?? "").trim(),
    travelPersonalityId,
  };

  return { ok: true, payload };
}

export type ItineraryClientRequestBody = ItineraryGenerationRequest;
