import type { SurveyQuestion } from "@/types/travel";

/**
 * 8문항. 채점: A→도시+1, B→미식+1, C→힐링+1, D→액티비티+1 (survey-scoring.ts)
 */
export const SURVEY_QUESTIONS: SurveyQuestion[] = [
  {
    id: 1,
    prompt: "여행에서 가장 기대되는 것은 무엇인가요?",
    options: [
      { label: "유명 랜드마크와 관광", value: 0 },
      { label: "맛집과 카페", value: 1 },
      { label: "휴식과 힐링", value: 2 },
      { label: "액티비티와 새로운 경험", value: 3 },
    ],
  },
  {
    id: 2,
    prompt: "선호하는 일정 스타일은?",
    options: [
      { label: "빽빽하지만 효율적으로", value: 0 },
      { label: "적당히 + 여유 시간", value: 1 },
      { label: "느긋하고 여유롭게", value: 2 },
      { label: "즉흥적이고 유연하게", value: 3 },
    ],
  },
  {
    id: 3,
    prompt: "어떤 곳이 더 끌리나요?",
    options: [
      { label: "대도시, 쇼핑 거리, 야경", value: 0 },
      { label: "재래시장과 숨은 맛집", value: 1 },
      { label: "해변, 자연, 조용한 곳", value: 2 },
      { label: "볼거리와 할 일이 많은 곳", value: 3 },
    ],
  },
  {
    id: 4,
    prompt: "누구와 여행하는 것을 가장 즐기나요?",
    options: [
      { label: "친구", value: 0 },
      { label: "연인", value: 1 },
      { label: "혼자", value: 2 },
      { label: "가족", value: 3 },
    ],
  },
  {
    id: 5,
    prompt: "돈을 가장 기꺼이 쓰는 항목은?",
    options: [
      { label: "관광과 입장권", value: 0 },
      { label: "음식", value: 1 },
      { label: "숙소", value: 2 },
      { label: "액티비티와 체험", value: 3 },
    ],
  },
  {
    id: 6,
    prompt: "가장 이상적인 여행 순간은?",
    options: [
      { label: "랜드마크에서 사진 남기기", value: 0 },
      { label: "현지 맛집 발견", value: 1 },
      { label: "좋은 호텔이나 카페에서 쉬기", value: 2 },
      { label: "새롭고 짜릿한 것 도전", value: 3 },
    ],
  },
  {
    id: 7,
    prompt: "여행 중 갑자기 빈 시간이 생기면?",
    options: [
      { label: "근처 다른 명소 찾아보기", value: 0 },
      { label: "맛집이나 디저트 카페 찾기", value: 1 },
      { label: "쉬거나 산책", value: 2 },
      { label: "근처 재미있는 액티비티 찾기", value: 3 },
    ],
  },
  {
    id: 8,
    prompt: "여행 후 가장 기억에 남기고 싶은 것은?",
    options: [
      { label: "알차고 꽉 찬 일정", value: 0 },
      { label: "맛있는 음식 추억", value: 1 },
      { label: "재충전되고 상쾌한 기분", value: 2 },
      { label: "특별한 경험과 짜릿한 추억", value: 3 },
    ],
  },
];
