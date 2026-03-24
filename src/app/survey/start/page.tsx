import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardMuted, CardTitle } from "@/components/ui/card";

export default function SurveyStartPage() {
  return (
    <div className="mx-auto max-w-xl">
      <Card padding="p-6 sm:p-10">
        <p className="tv-eyebrow text-[var(--tv-muted)]">시작하기 전에</p>
        <CardTitle className="!mt-3">여행 성향 설문</CardTitle>
        <CardMuted>
          여덟 문항, 약 2분이면 끝나요. 정답은 없어요—당신이 여행을 즐기는 방식만 궁금해요. 결과로 목적지 추천과 더
          맞는 일정 설계가 열립니다.
        </CardMuted>
        <ul className="mt-8 space-y-3">
          {[
            { t: "한 번에 한 질문, 부드러운 진행 표시", c: "from-[var(--tv-accent-soft)] text-[var(--tv-accent)]" },
            { t: "마음이 바뀌면 언제든 이전으로", c: "from-[var(--tv-teal-soft)] text-[var(--tv-teal)]" },
            { t: "이번 세션 동안 결과가 유지되어 일정까지 이어져요", c: "from-stone-200/80 text-[var(--tv-muted)]" },
          ].map((row) => (
            <li
              key={row.t}
              className="flex items-center gap-3 rounded-2xl border border-[var(--tv-border)]/80 bg-white/50 px-4 py-3 text-sm font-medium text-[var(--tv-ink)]/90 shadow-sm transition hover:bg-[var(--tv-surface)]"
            >
              <span
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${row.c} text-xs font-display font-bold`}
              >
                ✓
              </span>
              {row.t}
            </li>
          ))}
        </ul>
        <div className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <ButtonLink href="/survey/questions" className="w-full justify-center sm:w-auto sm:min-w-[200px]">
            질문 시작
          </ButtonLink>
          <Link
            href="/"
            className="text-center text-sm font-semibold text-[var(--tv-muted)] transition hover:text-[var(--tv-accent)] sm:text-left"
          >
            ← 홈으로
          </Link>
        </div>
      </Card>
    </div>
  );
}
