import type { ItineraryResult, TravelPersonalityId } from "@/types/travel";

/** 클라이언트 → POST /api/itinerary 본문 */
export interface ItineraryGenerationRequest {
  destination: string;
  tripDurationDays: number;
  budget: string;
  companionType: string;
  travelPersonalityId: TravelPersonalityId;
  travelPace: string;
  travelInterests: string;
  preferredCountriesRegions: string;
  budgetDetail: string;
  accommodationDetail: string;
  diningCafeDetail: string;
  cultureSightseeingDetail: string;
  specialRequests: string;
}

export type ItineraryGenerationSource =
  | "openai"
  | "mock_no_api_key"
  | "mock_openai_http_error"
  | "mock_openai_empty_content"
  | "mock_invalid_model_json";

export type ItineraryGenerationErrorCode =
  | "INVALID_JSON"
  | "VALIDATION_DESTINATION"
  | "VALIDATION_DURATION"
  | "VALIDATION_PERSONALITY"
  | "INTERNAL_ERROR";

export interface ItineraryGenerationSuccessResponse {
  success: true;
  data: ItineraryResult;
  source: ItineraryGenerationSource;
  notice?: string;
}

export interface ItineraryGenerationErrorResponse {
  success: false;
  error: string;
  code: ItineraryGenerationErrorCode;
}

export type ItineraryGenerationResponse =
  | ItineraryGenerationSuccessResponse
  | ItineraryGenerationErrorResponse;
