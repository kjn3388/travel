import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { Card, CardMuted, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-16 sm:gap-20">
      <section className="relative mx-auto max-w-3xl text-center">
        <div className="tv-eyebrow text-[var(--tv-teal)]">트래블 바이브 앱</div>
        <h1 className="font-display mt-6 text-[2rem] font-semibold leading-[1.15] tracking-tight text-[var(--tv-ink)] sm:text-5xl sm:leading-[1.1] md:text-[3.25rem]">
          나만의 여행{" "}
          <span className="bg-gradient-to-r from-[var(--tv-accent)] to-[var(--tv-teal)] bg-clip-text text-transparent">
            리듬
          </span>
          을 찾고, 그에 맞는 루트를 짜 보세요.
        </h1>
        <p className="mx-auto mt-8 max-w-xl text-base leading-relaxed text-[var(--tv-muted)] sm:text-lg">
          짧은 성향 설문, 나와 맞는 분위기의 목적지 추천, 그리고 하루 단위 일정까지—서버에서 안전하게 이어지는 여행
          계획 경험을 만나 보세요.
        </p>
        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5">
          <ButtonLink href="/survey/start" className="min-w-[200px] px-8 py-3.5">
            설문 시작하기
          </ButtonLink>
          <Link
            href="/plan"
            className="group text-sm font-semibold text-[var(--tv-muted)] transition hover:text-[var(--tv-accent)]"
          >
            <span className="border-b border-transparent pb-0.5 transition group-hover:border-[var(--tv-accent)]/40">
              설문 건너뛰고 일정만 짜기
            </span>
          </Link>
        </div>
      </section>

      <section className="grid gap-5 sm:grid-cols-3">
        <Card hover className="text-left" padding="p-6 sm:p-7">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--tv-accent-soft)] text-lg font-display font-semibold text-[var(--tv-accent)]">
            1
          </div>
          <CardTitle className="!text-lg sm:!text-xl">설문</CardTitle>
          <CardMuted className="!mt-2 !text-sm">
            여덟 가지 질문으로 세상을 어떻게 즐기고 싶은지 가늠해 봅니다.
          </CardMuted>
        </Card>
        <Card hover className="text-left" padding="p-6 sm:p-7">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--tv-teal-soft)] text-lg font-display font-semibold text-[var(--tv-teal)]">
            2
          </div>
          <CardTitle className="!text-lg sm:!text-xl">매칭</CardTitle>
          <CardMuted className="!mt-2 !text-sm">
            여행 유형과 그에 어울리는 목적지 셋을 제안합니다.
          </CardMuted>
        </Card>
        <Card hover className="text-left" padding="p-6 sm:p-7">
          <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[var(--tv-accent-soft)] to-[var(--tv-teal-soft)] text-lg font-display font-semibold text-[var(--tv-accent)]">
            3
          </div>
          <CardTitle className="!text-lg sm:!text-xl">일정</CardTitle>
          <CardMuted className="!mt-2 !text-sm">
            여행 조건을 넣으면 오전·오후·저녁으로 정리된 일정 초안을 받아 봅니다.
          </CardMuted>
        </Card>
      </section>
    </div>
  );
}
