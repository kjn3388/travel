"use client";

import type { SurveyQuestion, SurveyAnswerIndex } from "@/types/travel";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ProgressBar } from "@/components/ui/progress-bar";

export function SurveyQuestionStep({
  question,
  index,
  total,
  selected,
  onSelect,
  onNext,
  onPrev,
  canGoNext,
  isLast,
}: {
  question: SurveyQuestion;
  index: number;
  total: number;
  selected: SurveyAnswerIndex | null;
  onSelect: (v: SurveyAnswerIndex) => void;
  onNext: () => void;
  onPrev: () => void;
  canGoNext: boolean;
  isLast: boolean;
}) {
  return (
    <Card className="mx-auto max-w-xl" padding="p-6 sm:p-10">
      <ProgressBar value={index + 1} max={total} />
      <p className="tv-eyebrow mt-8 text-[var(--tv-muted)]">
        질문 {index + 1} / {total}
      </p>
      <h1 className="font-display mt-3 text-2xl font-semibold leading-snug tracking-tight text-[var(--tv-ink)] sm:text-3xl">
        {question.prompt}
      </h1>
      <ul className="mt-10 flex flex-col gap-3">
        {question.options.map((opt) => {
          const active = selected === opt.value;
          return (
            <li key={opt.value}>
              <button
                type="button"
                onClick={() => onSelect(opt.value)}
                className={`group w-full rounded-2xl border px-4 py-4 text-left text-sm transition duration-200 sm:px-5 sm:py-4 sm:text-base ${
                  active
                    ? "border-[var(--tv-accent)]/50 bg-gradient-to-br from-[var(--tv-accent-soft)] to-white shadow-[var(--tv-shadow)] ring-2 ring-[var(--tv-accent)]/20"
                    : "border-[var(--tv-border)] bg-white/60 shadow-sm hover:-translate-y-0.5 hover:border-[color-mix(in_srgb,var(--tv-teal)_22%,var(--tv-border))] hover:bg-[var(--tv-surface)] hover:shadow-[var(--tv-shadow)] active:scale-[0.99]"
                }`}
              >
                <span
                  className={`font-medium transition ${active ? "text-[var(--tv-ink)]" : "text-[var(--tv-ink)] group-hover:text-[var(--tv-teal)]"}`}
                >
                  {opt.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <div className="mt-12 flex flex-col-reverse gap-3 sm:flex-row sm:justify-between sm:gap-4">
        <Button type="button" variant="ghost" onClick={onPrev} disabled={index === 0} className="sm:min-w-[120px]">
          이전
        </Button>
        <Button type="button" variant="primary" onClick={onNext} disabled={!canGoNext} className="sm:min-w-[180px]">
          {isLast ? "내 여행 유형 보기" : "다음"}
        </Button>
      </div>
    </Card>
  );
}
