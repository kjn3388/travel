import { TRAVEL_PERSONALITIES } from "@/data/personality-destinations";
import { buildMockItinerary } from "@/lib/mock-itinerary";
import { normalizeItineraryDayCount } from "@/lib/itinerary-parse";
import { parseItineraryRequestBody } from "@/lib/itinerary-request";
import { generateItineraryWithOpenAI } from "@/lib/openai-itinerary";
import type { ItineraryGenerationSuccessResponse } from "@/types/itinerary-api";
import { NextResponse } from "next/server";

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      {
        success: false,
        error: "요청이 올바른 JSON이 아니에요. 페이지를 새로고침한 뒤 다시 시도해 주세요.",
        code: "INVALID_JSON",
      },
      { status: 400 },
    );
  }

  const parsed = parseItineraryRequestBody(body);
  if (!parsed.ok) {
    return NextResponse.json(
      { success: false, error: parsed.error, code: parsed.code },
      { status: 400 },
    );
  }

  const { payload } = parsed;
  const personality = TRAVEL_PERSONALITIES[payload.travelPersonalityId];
  const apiKey = process.env.OPENAI_API_KEY?.trim();

  const successJson = (row: ItineraryGenerationSuccessResponse) => NextResponse.json(row);

  const respondWithMock = async (
    source: ItineraryGenerationSuccessResponse["source"],
    notice: string,
  ): Promise<NextResponse> => {
    await delay(450);
    const data = normalizeItineraryDayCount(
      buildMockItinerary(payload),
      payload.tripDurationDays,
      payload.destination,
    );
    return successJson({ success: true, data, source, notice });
  };

  if (!apiKey) {
    return respondWithMock(
      "mock_no_api_key",
      "서버에 OPENAI_API_KEY가 설정되어 있지 않아요. 지금 보시는 것은 샘플 일정이에요. 프로젝트 루트의 .env.local(서버 전용)에 키를 넣으면 AI 생성 일정을 쓸 수 있어요.",
    );
  }

  try {
    const outcome = await generateItineraryWithOpenAI(
      {
        payload,
        personalityName: personality.name,
        personalityDescription: personality.description,
      },
      apiKey,
    );

    if (outcome.ok) {
      const data = normalizeItineraryDayCount(
        outcome.data,
        payload.tripDurationDays,
        payload.destination,
      );
      return successJson({ success: true, data, source: "openai" });
    }

    let notice =
      "이번에는 AI 일정을 완성하지 못했어요. 대신 샘플 일정을 보여 드릴게요. 수정하거나 다시 생성해 보세요.";
    let source: ItineraryGenerationSuccessResponse["source"] = "mock_openai_http_error";

    if (outcome.reason === "http_error") {
      const status = outcome.status;
      notice = status
        ? `AI 서비스가 HTTP ${status} 오류를 반환했어요. 샘플 일정을 대신 표시합니다.`
        : `AI 요청에 실패했어요 (${outcome.detail?.slice(0, 120) || "네트워크 오류"}). 샘플 일정을 표시합니다.`;
      source = "mock_openai_http_error";
    } else if (outcome.reason === "empty_content") {
      notice = "모델이 빈 응답을 보냈어요. 샘플 일정을 표시합니다.";
      source = "mock_openai_empty_content";
    } else if (outcome.reason === "invalid_json") {
      notice = "모델 응답이 일정 JSON 형식이 아니에요. 샘플 일정을 표시합니다.";
      source = "mock_invalid_model_json";
    }

    return respondWithMock(source, notice);
  } catch (e) {
    console.error("Itinerary route internal error:", e);
    return NextResponse.json(
      {
        success: false,
        error: "서버에서 예기치 않은 오류가 났어요. 잠시 후 다시 시도해 주세요.",
        code: "INTERNAL_ERROR",
      },
      { status: 500 },
    );
  }
}
