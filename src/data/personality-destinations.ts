import type { Destination, TravelPersonality, TravelPersonalityId } from "@/types/travel";

export const TRAVEL_PERSONALITIES: Record<TravelPersonalityId, TravelPersonality> = {
  city: {
    id: "city",
    name: "도시 탐험가",
    description:
      "랜드마크, 쇼핑, 효율적인 도시 이동, 야경을 좋아합니다. 상징적인 명소와 활기 넘치는 거리의 리듬이 어우러진 여행이 이상적입니다.",
  },
  food: {
    id: "food",
    name: "미식 탐험가",
    description:
      "현지 식당, 카페, 길거리 음식, 시장이 나침반이 됩니다. 이야기가 담긴 맛을 찾아 떠나는 여행을 즐깁니다.",
  },
  healing: {
    id: "healing",
    name: "힐링 여행가",
    description:
      "휴식, 자연 풍경, 느린 여행, 고요한 공간에서 회복합니다. 숨 쉴 공간과 일상의 소음을 잠재우는 풍경을 찾습니다.",
  },
  activity: {
    id: "activity",
    name: "액티비티 헌터",
    description:
      "움직임, 모험, 체험, 활동적인 일정에서 영감을 받습니다. 속도감 있게 채워지고 나중에 들려줄 이야기가 많은 하루를 원합니다.",
  },
};

/** 성향별 추천 도시 (목 데이터) */
export const DESTINATIONS_BY_PERSONALITY: Record<TravelPersonalityId, Destination[]> = {
  city: [
    {
      slug: "tokyo",
      name: "도쿄",
      personalityId: "city",
      recommendationReason:
        "네온 스카이라인, 빠른 교통, 겹겹이 쌓인 동네가 호기심 많은 도시 탐험가에게 딱 맞는 놀이터예요.",
      keywords: ["랜드마크", "야경", "쇼핑", "교통"],
      budgetStyle: "식사·전망은 중~상, 교통 패스로 절약",
    },
    {
      slug: "taipei",
      name: "타이베이",
      personalityId: "city",
      recommendationReason:
        "야시장과 현대적 타워가 만나 낮에는 관광, 밤에는 빛나는 거리를 즐기기 좋아요.",
      keywords: ["야시장", "문화", "카페", "도보"],
      budgetStyle: "식비 부담 적음, 스카이 다이닝 한 번은 스플릿 추천",
    },
    {
      slug: "seoul",
      name: "서울",
      personalityId: "city",
      recommendationReason:
        "트렌디한 동네와 궁궐이 한 도시에—빽빽하고 사진 맛집 일정에 잘 맞아요.",
      keywords: ["동네", "역사", "카페", "쇼핑"],
      budgetStyle: "유연함, 길거리 음식 + 시그니처 체험 한 번",
    },
  ],
  food: [
    {
      slug: "osaka",
      name: "오사카",
      personalityId: "food",
      recommendationReason:
        "도톤보리의 에너지와 쿠시카츠 골목—먹으러 가는 축제 같은 도시예요.",
      keywords: ["길거리 음식", "시장", "로컬 맛집"],
      budgetStyle: "가성비 좋은 한 입들, 특별 코스는 따로 예산",
    },
    {
      slug: "fukuoka",
      name: "후쿠오카",
      personalityId: "food",
      recommendationReason:
        "야타이 포장마차와 라멘 문화—골목 따라 맛을 쫓는 여행에 보상이 커요.",
      keywords: ["야타이", "라멘", "해안 맛"],
      budgetStyle: "보통, 야타이 몇 곳은 부담 없는 하이라이트",
    },
    {
      slug: "bangkok",
      name: "방콕",
      personalityId: "food",
      recommendationReason:
        "수상시장부터 심야 국수까지—맛이 멀리 있지 않아요.",
      keywords: ["시장", "길거리 음식", "향신료", "카페"],
      budgetStyle: "매우 유연, 루프탑이나 테이스팅 한 번은 스플릿",
    },
  ],
  healing: [
    {
      slug: "jeju",
      name: "제주",
      personalityId: "healing",
      recommendationReason:
        "화산 해안과 느린 도로가 서두르지 않는 하루와 탁 트인 하늘을 초대해요.",
      keywords: ["자연", "해안", "슬로우", "조용"],
      budgetStyle: "뷰 좋은 숙소는 중간대, 렌트는 선택",
    },
    {
      slug: "okinawa",
      name: "오키나와",
      personalityId: "healing",
      recommendationReason:
        "섬의 푸름과 느린 리듬—속도를 리셋하기 좋아요.",
      keywords: ["해변", "섬", "웰니스"],
      budgetStyle: "성수기엔 숙소 일찍, 비치프런트는 가치 있음",
    },
    {
      slug: "da-nang",
      name: "다낭",
      personalityId: "healing",
      recommendationReason:
        "강·산·바다가 가까워 서두르지 않고도 풍경이 다양해요.",
      keywords: ["해변", "강변", "풍경", "휴식"],
      budgetStyle: "가성비 좋음, 스파·리조트는 업그레이드 여지",
    },
  ],
  activity: [
    {
      slug: "sapporo",
      name: "삿포로",
      personalityId: "activity",
      recommendationReason:
        "시즌별 모험—파우더 스키부터 페스티벌 밤까지 에너지가 이어져요.",
      keywords: ["아웃도어", "시즌", "체험"],
      budgetStyle: "액티비티 패스 합산되니 앵커 1~2개만 정해두기",
    },
    {
      slug: "busan",
      name: "부산",
      personalityId: "activity",
      recommendationReason:
        "해안 하이킹, 시장, 도시의 활력이 움직임과 발견을 함께 줘요.",
      keywords: ["하이킹", "해안", "도시 에너지"],
      budgetStyle: "보통, 무료 산책 + 유료 체험 믹스",
    },
    {
      slug: "chiang-mai",
      name: "치앙마이",
      personalityId: "activity",
      recommendationReason:
        "사원 산책, 정글 당일치기, 공방 클래스로 하루가 꽉 차요.",
      keywords: ["트레킹", "문화", "워크숍"],
      budgetStyle: "부담 적음, 투어는 페이스에 맞춰 조절",
    },
  ],
};

export function getDestinationBySlug(slug: string): Destination | undefined {
  const all = Object.values(DESTINATIONS_BY_PERSONALITY).flat();
  return all.find((d) => d.slug === slug);
}
