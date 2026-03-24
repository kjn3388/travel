"use client";

import { useRouter } from "next/navigation";
import { useCallback, useMemo, useState } from "react";
import { SURVEY_QUESTIONS } from "@/data/survey-questions";
import { SurveyQuestionStep } from "@/components/survey/survey-question-step";
import { useTravel } from "@/context/travel-context";
import type { SurveyAnswerIndex } from "@/types/travel";

export default function SurveyQuestionsPage() {
  const router = useRouter();
  const { completeSurvey } = useTravel();
  const total = SURVEY_QUESTIONS.length;
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<(SurveyAnswerIndex | null)[]>(() =>
    Array.from({ length: total }, () => null),
  );

  const question = SURVEY_QUESTIONS[step];
  const selected = answers[step];

  const canGoNext = selected !== null;

  const onSelect = useCallback((v: SurveyAnswerIndex) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[step] = v;
      return next;
    });
  }, [step]);

  const onNext = useCallback(() => {
    if (!canGoNext) return;
    if (step >= total - 1) {
      const filled = answers.map((a, i) => (i === step ? (selected as SurveyAnswerIndex) : a)) as SurveyAnswerIndex[];
      completeSurvey(filled);
      router.push("/survey/result");
      return;
    }
    setStep((s) => s + 1);
  }, [answers, canGoNext, completeSurvey, router, selected, step, total]);

  const onPrev = useCallback(() => {
    setStep((s) => Math.max(0, s - 1));
  }, []);

  const isLast = step === total - 1;

  const key = useMemo(() => question.id, [question.id]);

  return (
    <div key={key}>
      <SurveyQuestionStep
        question={question}
        index={step}
        total={total}
        selected={selected}
        onSelect={onSelect}
        onNext={onNext}
        onPrev={onPrev}
        canGoNext={canGoNext}
        isLast={isLast}
      />
    </div>
  );
}
