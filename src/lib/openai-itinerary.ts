import { parseItineraryResultJson } from "@/lib/itinerary-parse";
import type { ItineraryResult } from "@/types/travel";
import type { ItineraryRequestPayload } from "@/lib/mock-itinerary";

const OPENAI_CHAT_URL = "https://api.openai.com/v1/chat/completions";

export type OpenAIItineraryOutcome =
  | { ok: true; data: ItineraryResult; rawContent: string }
  | { ok: false; reason: "http_error" | "empty_content" | "invalid_json"; status?: number; detail?: string };

const SYSTEM_PROMPT = `당신은 한국어로 소통하는 베테랑 여행 플래너입니다. 사용자의 목적지, 예산·예산 세부, 기간, 동행, 여행 성향, 속도, 관심사, 희망 국가·지역, 숙소·맛집·문화 취향, 특별 요청을 바탕으로 실용적이고 구체적인 일정 JSON을 만듭니다.

언어 (필수):
- JSON 안의 모든 자연어 문자열(title, summary, theme, plan, reason, dailyBudgetNote, budgetTips, travelTips, places의 name·note)은 반드시 자연스러운 한국어로 작성하세요. 영어 문장을 넣지 마세요.

출력 규칙:
- JSON만 출력. 마크다운, 코드 펜스, JSON 바깥의 설명 금지.

필수 JSON 형태:
{
  "title": "string",
  "summary": "string",
  "days": [
    {
      "day": 1,
      "theme": "string",
      "morning": {
        "plan": "string",
        "reason": "string",
        "places": [
          { "category": "cafe", "name": "실제로 검색 가능한 상호·시설명", "note": "선택: 예약·휴무·팁 한 줄" }
        ]
      },
      "afternoon": { "plan": "string", "reason": "string", "places": [ ... ] },
      "evening": { "plan": "string", "reason": "string", "places": [ ... ] },
      "dailyBudgetNote": "string"
    }
  ],
  "budgetTips": ["string", "string", "string"],
  "travelTips": ["string", "string", "string"]
}

places 규칙 (매우 중요):
- 오전·오후·저녁 각각 places 배열에 최소 2개, 최대 5개의 장소를 넣으세요.
- 각 장소는 반드시 구체적인 이름을 가집니다: 실제 존재할 법한 호텔·레스토랑·카페·박물관·랜드마크·공원 등. 목적지 도시/지역 맥락에 맞게 작성하세요. (가짜 브랜드라도 현지스러운 상호 형태로)
- category는 반드시 다음 중 하나만 사용: sightseeing, restaurant, cafe, museum, hotel, shopping, nature, other
- 하루 동선이 현실적으로 이어지게: 같은 구역·이동 거리가 짧은 조합. 오전은 아침·가벼운 관광, 오후는 핵심 관광·식사, 저녁은 식사·야경·숙소 근처 등.
- 사용자가 숙소·맛집·문화 취향을 적었으면 places와 plan에 반영하세요.

품질 규칙:
1) 과밀 일정 금지: 각 타임블록의 plan은 2~4문장. 한 블록에 관광지만 나열하지 말고, places가 구체성을 담당합니다.
2) 여행 성향을 강하게 반영: 아래 정의에 맞춰 추천과 reason 문구를 쓸 것.
3) 날짜별로 days 배열 정렬, day는 1부터 연속.
4) 사용자가 준 durationDays와 정확히 같은 개수의 일 객체를 생성할 것.
5) 지리적으로 현실적으로: 하루는 1~2개 인접 구역 위주.
6) 예산: dailyBudgetNote와 활동이 사용자 예산·예산 세부 톤에 맞게. budgetTips는 이 여행·목적지에 특화된 돈 팁 3개(한국어).
7) travelTips는 실무 팁 3개(교통, 문화, 안전, 날씨, 동선 등, 한국어).
8) theme은 짧은 하루 제목(한글, 과장 없이).

여행 성향 정의 (id/이름에 맞는 것을 사용):
- 도시 탐험가(city): 랜드마크, 쇼핑, 도시 전망, 효율적인 이동.
- 미식 탐험가(food): 맛집, 카페, 시장, 로컬 푸드 탐험.
- 힐링 여행가(healing): 휴식, 풍경, 고요한 공간, 느린 이동.
- 액티비티 헌터(activity): 활동, 모험, 새로운 도전.

속도(여유롭게/적당히/빽빽하게/즉흥적으로)에 따라 밀도를 조절하되, 빽빽해도 지리적으로는 과도한 이동을 피할 것.

summary는 3~5문장으로 개인화(희망 지역·예산 세부·숙소·식문화·문화 취향이 있으면 언급). title은 목적지와 분위기를 담아 친근하게.`;

export interface OpenAIItineraryInput {
  payload: ItineraryRequestPayload;
  personalityName: string;
  personalityDescription: string;
}

function optionalBlock(label: string, value: string): string {
  const v = value.trim();
  return v ? `- ${label}: ${v}` : `- ${label}: (없음)`;
}

function buildUserPrompt(input: OpenAIItineraryInput): string {
  const { payload, personalityName, personalityDescription } = input;
  const interests = payload.travelInterests.trim() || "특별히 없음";
  const specialRequests = payload.specialRequests.trim() || "없음";
  const travelPersonality = `${personalityName} (${payload.travelPersonalityId}) — ${personalityDescription}`;
  const duration = String(payload.tripDurationDays);

  return `맞춤 여행 일정을 만들어 주세요.

사용자 프로필:
- 목적지: ${payload.destination}
- 기간: ${duration}일
- 예산(대략 톤): ${payload.budget}
${optionalBlock("예산 세부 (숙박·식사·교통·입장료 등)", payload.budgetDetail)}
- 동행: ${payload.companionType}
- 여행 성향: ${travelPersonality}
- 여행 속도: ${payload.travelPace}
- 관심사: ${interests}
${optionalBlock("희망 국가·도시·지역", payload.preferredCountriesRegions)}
${optionalBlock("숙소 선호 (등급·동네·조식 등)", payload.accommodationDetail)}
${optionalBlock("맛집·카페 취향", payload.diningCafeDetail)}
${optionalBlock("문화·관광 취향 (박물관·랜드마크 등)", payload.cultureSightseeingDetail)}
- 특별 요청: ${specialRequests}

출력 요구:
- JSON만 (마크다운·코드펜스·앞뒤 설명 없음)
- title, 개인화된 summary 포함
- 정확히 ${duration}일치 day-by-day (day 번호 1..${duration})
- 각 일마다 오전/오후/저녁 각각 plan, reason, places (각 places는 최소 2개, category·name 필수, note 선택)
- 각 일마다 dailyBudgetNote
- budgetTips 문자열 배열 정확히 3개
- travelTips 문자열 배열 정확히 3개
- 모든 한글 사용자 문구는 자연스러운 한국어로
- 장소 이름은 목적지 맥락에 맞는 구체적 상호·시설명으로

시스템 지시의 JSON 스키마를 따르세요.`;
}

export async function generateItineraryWithOpenAI(
  input: OpenAIItineraryInput,
  apiKey: string,
): Promise<OpenAIItineraryOutcome> {
  const userContent = buildUserPrompt(input);

  let res: Response;
  try {
    res = await fetch(OPENAI_CHAT_URL, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "gpt-4o-mini",
        temperature: 0.55,
        response_format: { type: "json_object" },
        messages: [
          { role: "system", content: SYSTEM_PROMPT },
          { role: "user", content: userContent },
        ],
      }),
      signal: AbortSignal.timeout(90_000),
    });
  } catch (e) {
    const msg = e instanceof Error ? e.message : "Network error";
    return { ok: false, reason: "http_error", detail: msg };
  }

  if (!res.ok) {
    const text = await res.text().catch(() => "");
    return { ok: false, reason: "http_error", status: res.status, detail: text.slice(0, 500) };
  }

  const json = (await res.json()) as {
    choices?: { message?: { content?: string | null } }[];
  };
  const content = json.choices?.[0]?.message?.content;
  if (!content || !content.trim()) {
    return { ok: false, reason: "empty_content" };
  }

  const data = parseItineraryResultJson(content);
  if (!data) {
    return { ok: false, reason: "invalid_json", detail: content.slice(0, 400) };
  }

  return { ok: true, data, rawContent: content };
}
