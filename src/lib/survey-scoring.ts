import type { SurveyAnswerIndex, TravelPersonalityId } from "@/types/travel";

const ORDER: TravelPersonalityId[] = ["city", "food", "healing", "activity"];

/**
 * Maps each answer letter to a personality bucket:
 * A → city, B → food, C → healing, D → activity
 */
function bucketForAnswer(value: SurveyAnswerIndex): TravelPersonalityId {
  switch (value) {
    case 0:
      return "city";
    case 1:
      return "food";
    case 2:
      return "healing";
    case 3:
    default:
      return "activity";
  }
}

/**
 * Tallies eight answers and returns the winning travel personality.
 * Ties break in stable order: City Explorer → Food → Healing → Activity.
 */
export function scoreSurvey(answers: SurveyAnswerIndex[]): TravelPersonalityId {
  const counts: Record<TravelPersonalityId, number> = {
    city: 0,
    food: 0,
    healing: 0,
    activity: 0,
  };

  for (const a of answers) {
    counts[bucketForAnswer(a)] += 1;
  }

  let best: TravelPersonalityId = "city";
  let max = -1;
  for (const id of ORDER) {
    if (counts[id] > max) {
      max = counts[id];
      best = id;
    }
  }
  return best;
}
