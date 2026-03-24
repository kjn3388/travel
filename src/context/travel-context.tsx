"use client";

import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import { scoreSurvey } from "@/lib/survey-scoring";
import type { ItineraryGenerationSource } from "@/types/itinerary-api";
import type {
  Destination,
  ItineraryResult,
  PlanFormValues,
  SurveyAnswerIndex,
  TravelPersonalityId,
} from "@/types/travel";

export interface ItineraryGenerationMeta {
  source: ItineraryGenerationSource;
  notice?: string;
}

interface TravelState {
  surveyAnswers: SurveyAnswerIndex[] | null;
  travelPersonalityId: TravelPersonalityId | null;
  selectedDestination: Destination | null;
  lastPlan: PlanFormValues | null;
  itinerary: ItineraryResult | null;
  itineraryMeta: ItineraryGenerationMeta | null;
}

interface TravelContextValue extends TravelState {
  completeSurvey: (answers: SurveyAnswerIndex[]) => void;
  resetSurveyFlow: () => void;
  selectDestination: (destination: Destination | null) => void;
  setLastPlan: (plan: PlanFormValues | null) => void;
  setItinerary: (
    itinerary: ItineraryResult | null,
    meta?: { source?: ItineraryGenerationSource; notice?: string },
  ) => void;
}

const TravelContext = createContext<TravelContextValue | null>(null);

export function TravelProvider({ children }: { children: ReactNode }) {
  const [surveyAnswers, setSurveyAnswers] = useState<SurveyAnswerIndex[] | null>(null);
  const [travelPersonalityId, setTravelPersonalityId] = useState<TravelPersonalityId | null>(null);
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [lastPlan, setLastPlan] = useState<PlanFormValues | null>(null);
  const [itinerary, setItineraryState] = useState<ItineraryResult | null>(null);
  const [itineraryMeta, setItineraryMeta] = useState<ItineraryGenerationMeta | null>(null);

  const setItinerary = useCallback(
    (next: ItineraryResult | null, meta?: { source?: ItineraryGenerationSource; notice?: string }) => {
      setItineraryState(next);
      if (next === null) {
        setItineraryMeta(null);
        return;
      }
      if (meta?.source) {
        setItineraryMeta({ source: meta.source, notice: meta.notice });
      } else {
        setItineraryMeta(null);
      }
    },
    [],
  );

  const completeSurvey = useCallback(
    (answers: SurveyAnswerIndex[]) => {
      setSurveyAnswers(answers);
      setTravelPersonalityId(scoreSurvey(answers));
      setItinerary(null);
    },
    [setItinerary],
  );

  const resetSurveyFlow = useCallback(() => {
    setSurveyAnswers(null);
    setTravelPersonalityId(null);
    setSelectedDestination(null);
    setLastPlan(null);
    setItinerary(null);
  }, [setItinerary]);

  const selectDestination = useCallback(
    (destination: Destination | null) => {
      setSelectedDestination(destination);
      setItinerary(null);
    },
    [setItinerary],
  );

  const value = useMemo(
    () => ({
      surveyAnswers,
      travelPersonalityId,
      selectedDestination,
      lastPlan,
      itinerary,
      itineraryMeta,
      completeSurvey,
      resetSurveyFlow,
      selectDestination,
      setLastPlan,
      setItinerary,
    }),
    [
      surveyAnswers,
      travelPersonalityId,
      selectedDestination,
      lastPlan,
      itinerary,
      itineraryMeta,
      completeSurvey,
      resetSurveyFlow,
      selectDestination,
      setItinerary,
    ],
  );

  return <TravelContext.Provider value={value}>{children}</TravelContext.Provider>;
}

export function useTravel() {
  const ctx = useContext(TravelContext);
  if (!ctx) throw new Error("useTravel must be used within TravelProvider");
  return ctx;
}
