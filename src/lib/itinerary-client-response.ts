import type { ItineraryGenerationSource } from "@/types/itinerary-api";
import type { ItineraryResult } from "@/types/travel";
import { parseItineraryResultFromUnknown } from "@/lib/itinerary-parse";

function isRecord(v: unknown): v is Record<string, unknown> {
  return typeof v === "object" && v !== null && !Array.isArray(v);
}

const SOURCES: ItineraryGenerationSource[] = [
  "openai",
  "mock_no_api_key",
  "mock_openai_http_error",
  "mock_openai_empty_content",
  "mock_invalid_model_json",
];

function isSource(v: unknown): v is ItineraryGenerationSource {
  return typeof v === "string" && (SOURCES as string[]).includes(v);
}

export function interpretItineraryApiResponse(json: unknown):
  | { ok: true; data: ItineraryResult; source: ItineraryGenerationSource; notice?: string }
  | { ok: false; error: string; code?: string } {
  if (!isRecord(json)) {
    return { ok: false, error: "서버 응답을 해석할 수 없어요. 잠시 후 다시 시도해 주세요.", code: "INVALID_RESPONSE" };
  }

  if (json.success === false) {
    const err = String(json.error ?? "일정을 만드는 중 오류가 났어요.");
    const code = typeof json.code === "string" ? json.code : undefined;
    return { ok: false, error: err, code };
  }

  if (json.success !== true) {
    return { ok: false, error: "서버 응답 형식이 예상과 달라요. 다시 시도해 주세요.", code: "INVALID_RESPONSE" };
  }

  const data = parseItineraryResultFromUnknown(json.data);
  if (!data) {
    return {
      ok: false,
      error: "일정 데이터를 화면에 표시할 수 없어요. 다시 생성해 보세요.",
      code: "INVALID_ITINERARY",
    };
  }

  if (!isSource(json.source)) {
    return { ok: false, error: "서버 메타데이터가 올바르지 않아요.", code: "INVALID_RESPONSE" };
  }

  const notice = typeof json.notice === "string" && json.notice.trim() ? json.notice.trim() : undefined;

  return { ok: true, data, source: json.source, notice };
}
