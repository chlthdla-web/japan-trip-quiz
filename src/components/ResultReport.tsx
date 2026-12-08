import { Check, Copy, RotateCcw, BookOpen, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import { CITIES, QUESTIONS } from '../data/travelData';
import type { CityId, ScoreSummary } from '../types/travel';
import { EditorialImage } from './EditorialImage';

interface ResultReportProps {
  summary: ScoreSummary;
  answers: Record<string, string>;
  onRetakeQuiz: () => void;
  onEditQuestion: (index: number) => void;
  onOpenArchive: (city: CityId) => void;
}

export function ResultReport({
  summary,
  answers,
  onRetakeQuiz,
  onEditQuestion,
  onOpenArchive,
}: ResultReportProps) {
  const [activeDay, setActiveDay] = useState<1 | 2 | 3>(1);
  const [showAnswerReview, setShowAnswerReview] = useState(false);
  const [copied, setCopied] = useState(false);

  const winnerCity = CITIES[summary.winner];
  const runnerUpCity = CITIES[summary.runnerUp];
  const currentSchedule =
    winnerCity.itinerary.find((d) => d.day === activeDay) || winnerCity.itinerary[0];
  const maxScore = summary.ranked[0]?.score || 1;

  const handleCopySummary = async () => {
    const scoreLines = summary.ranked
      .map((entry) => `${entry.rank}위 ${CITIES[entry.city].nameKo}: ${entry.score}점 (${entry.percentage}%)`)
      .join('\n');
    const dayLines = winnerCity.itinerary
      .map(
        (day) =>
          `[${day.label}] ${day.themeTitle}\n` +
          day.slots.map((s) => `- ${s.time} (${s.neighborhood}) ${s.title}`).join('\n')
      )
      .join('\n\n');

    const text = `[여백과 식탁] 나의 일본 2박 3일 추천 도시: ${winnerCity.nameKo} (${winnerCity.nameJp})\n"${winnerCity.headline}"\n\n4대 도시 점수 분포:\n${scoreLines}\n\n2박 3일 추천 일정:\n${dayLines}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <main className="mx-auto max-w-[1200px] px-5 pt-10 pb-24 sm:px-8 lg:pt-14">
      {/* Section 1: Winning City Hero Reveal */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#686259]">
              <span className="font-semibold text-[#B83B24]">최종 추천 목적지</span>
              <span aria-hidden="true">·</span>
              <span>{winnerCity.issueTag}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                {summary.scores[winnerCity.id]} pts
              </span>
            </div>

            <div className="mt-4 flex items-baseline gap-3">
              <h1 className="font-editorial text-4xl font-bold tracking-tight text-[#1C1917] sm:text-5xl">
                {winnerCity.nameKo}
              </h1>
              <span className="font-editorial text-2xl text-[#686259]">
                {winnerCity.nameJp}
              </span>
              <span className="font-mono text-xs text-[#686259]">
                {winnerCity.nameEn}
              </span>
            </div>

            <p className="font-editorial mt-4 text-xl leading-snug font-semibold text-[#1C1917]">
              {winnerCity.headline}
            </p>

            {summary.isTie && (
              <p className="mt-4 border border-[#E3DDD2] bg-[#F2EFE9] px-4 py-3 text-xs leading-relaxed text-[#44403C]">
                공동 최고점 안내: {summary.tiedCities.map((c) => CITIES[c].nameKo).join(' · ')}
                이(가) 동일한 점수({summary.scores[winnerCity.id]}점)를 기록했으며, 마지막
                여행 잔상 문항의 비중이 더 높았던{' '}
                <strong className="font-semibold text-[#1C1917]">
                  {winnerCity.nameKo}
                </strong>
                를 1순위로 선정했습니다.
              </p>
            )}

            <p className="mt-6 max-w-prose text-[15px] leading-[1.85] text-[#44403C] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-bold first-letter:text-[#B83B24]">
              {winnerCity.curatorEssay}
            </p>
          </div>

          <div className="mt-8 border-t border-[#E3DDD2] pt-5">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#686259]">
              <span className="font-semibold text-[#1C1917]">핵심 키워드</span>
              <span aria-hidden="true">·</span>
              <span>{winnerCity.keywords.join(' · ')}</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#686259]">
              <span className="font-semibold text-[#1C1917]">이동 템포</span>
              <span aria-hidden="true">·</span>
              <span>{winnerCity.paceNote}</span>
            </div>
            <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#686259]">
              <span className="font-semibold text-[#1C1917]">추천 계절</span>
              <span aria-hidden="true">·</span>
              <span>{winnerCity.bestSeason}</span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <EditorialImage
            src={winnerCity.imagePath}
            alt={`${winnerCity.nameKo} 대표 화보`}
            caption={winnerCity.imageCaption}
            cityLabel={winnerCity.nameKo}
            className="h-full"
            aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto min-h-[340px]"
          />
        </div>
      </section>

      {/* Section 2: 4-City Score Breakdown */}
      <section className="mt-16 border-y border-[#E3DDD2] bg-white px-6 py-8 sm:px-8">
        <div className="flex flex-col justify-between gap-4 border-b border-[#E3DDD2] pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium text-[#686259]">
              Score Breakdown · 8문항 가중치 합산 결과
            </p>
            <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#1C1917]">
              4개 도시 취향 적합도 분포
            </h2>
          </div>
          <p className="text-xs text-[#686259]">
            총 누적 가중치{' '}
            <span className="font-mono font-semibold text-[#1C1917] tabular-nums">
              {summary.totalPoints} pts
            </span>{' '}
            기준 · 차순위 추천{' '}
            <button
              type="button"
              onClick={() => onOpenArchive(runnerUpCity.id)}
              className="cursor-pointer font-semibold text-[#1C1917] underline underline-offset-4 hover:text-[#B83B24]"
            >
              {runnerUpCity.nameKo}
            </button>
          </p>
        </div>

        <div className="mt-6 space-y-5">
          {summary.ranked.map((entry) => {
            const city = CITIES[entry.city];
            const isWinner = entry.rank === 1;
            const barRatio = maxScore > 0 ? (entry.score / maxScore) * 100 : 0;
            const rankLabel =
              entry.rank === 1
                ? '1순위 추천'
                : `${entry.rank}순위`;

            return (
              <div key={entry.city} className="grid grid-cols-1 items-center gap-3 sm:grid-cols-12">
                <div className="flex items-baseline justify-between sm:col-span-4 sm:justify-start sm:gap-3">
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isWinner ? 'font-semibold text-[#B83B24]' : 'text-[#686259]'
                    }`}
                  >
                    0{entry.rank}
                  </span>
                  <button
                    type="button"
                    onClick={() => onOpenArchive(entry.city)}
                    className="font-editorial cursor-pointer text-lg font-bold text-[#1C1917] hover:text-[#B83B24] transition-colors"
                  >
                    {city.nameKo}
                  </button>
                  <span className="text-xs text-[#686259]">{rankLabel}</span>
                </div>

                <div className="sm:col-span-6">
                  <div className="h-2.5 w-full bg-[#F2EFE9]">
                    <div
                      className={`h-full transition-transform duration-500 ease-out origin-left ${
                        isWinner ? 'bg-[#B83B24]' : 'bg-[#78716C]'
                      }`}
                      style={{ width: `${Math.max(barRatio, 4)}%` }}
                    />
                  </div>
                </div>

                <div className="flex items-baseline justify-end gap-3 font-mono text-xs tabular-nums sm:col-span-2">
                  <span
                    className={
                      isWinner ? 'font-semibold text-[#B83B24]' : 'font-medium text-[#1C1917]'
                    }
                  >
                    {entry.score} pts
                  </span>
                  <span className="text-[#686259]">({entry.percentage}%)</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Optional Answer Review Accordion */}
        <div className="mt-7 border-t border-[#E3DDD2] pt-4">
          <button
            type="button"
            onClick={() => setShowAnswerReview((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-[#686259] hover:text-[#1C1917]"
          >
            <span>내가 선택한 8개 문항 응답 확인 및 수정하기</span>
            {showAnswerReview ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>

          {showAnswerReview && (
            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {QUESTIONS.map((q, idx) => {
                const chosen = q.options.find((o) => o.id === answers[q.id]);
                return (
                  <div
                    key={q.id}
                    className="flex items-start justify-between gap-3 border border-[#E3DDD2] bg-[#FBF9F5] p-3.5 text-xs"
                  >
                    <div>
                      <p className="font-mono text-[11px] text-[#686259] tabular-nums">
                        {q.indexLabel} · {q.category}
                      </p>
                      <p className="mt-1 font-medium text-[#1C1917]">
                        {chosen ? chosen.label : '미선택'}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onEditQuestion(idx)}
                      className="cursor-pointer text-[11px] font-semibold text-[#B83B24] underline underline-offset-2 whitespace-nowrap shrink-0"
                    >
                      수정
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Section 3: Curated 2박 3일 (Day 1 / Day 2 / Day 3) Editorial Itinerary */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-6 border-b border-[#E3DDD2] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#686259]">
              2박 3일 큐레이션 코스 · {winnerCity.nameKo}
            </p>
            <h2 className="font-editorial mt-1.5 text-3xl font-bold text-[#1C1917]">
              {winnerCity.nameKo}에서 보내는 2박 3일
            </h2>
          </div>

          {/* Functional Day 1 / Day 2 / Day 3 Segmented Control */}
          <div
            role="tablist"
            aria-label="여행 일차 선택"
            className="inline-flex items-center gap-1 border border-[#E3DDD2] bg-[#F2EFE9] p-1 self-start md:self-auto"
          >
            {([1, 2, 3] as const).map((dayNum) => {
              const isSelected = activeDay === dayNum;
              return (
                <button
                  key={dayNum}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveDay(dayNum)}
                  className={`min-h-[38px] cursor-pointer px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B24] ${
                    isSelected
                      ? 'bg-white text-[#1C1917] shadow-xs'
                      : 'text-[#686259] hover:text-[#1C1917]'
                  }`}
                >
                  Day {dayNum}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Day Header & Chronological Timeline */}
        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs font-medium text-[#B83B24] tabular-nums">
              {currentSchedule.label}
            </p>
            <h3 className="font-editorial mt-2 text-2xl font-bold text-[#1C1917]">
              {currentSchedule.themeTitle}
            </h3>
            <p className="mt-3 text-sm leading-[1.75] text-[#57534E]">
              {currentSchedule.summary}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E3DDD2] border-t border-b border-[#E3DDD2]">
              {currentSchedule.slots.map((slot) => (
                <div
                  key={`${currentSchedule.day}-${slot.time}`}
                  className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:gap-6"
                >
                  <div className="flex items-baseline gap-3 sm:col-span-3 sm:flex-col sm:gap-1">
                    <span className="font-mono text-sm font-semibold text-[#1C1917] tabular-nums">
                      {slot.time}
                    </span>
                    <span className="text-xs text-[#686259]">
                      {slot.period} · {slot.neighborhood}
                    </span>
                  </div>

                  <div className="sm:col-span-9">
                    <h4 className="text-base font-semibold text-[#1C1917]">
                      {slot.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-[1.7] text-[#57534E]">
                      {slot.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Recommended Neighborhoods & Action Footer */}
      <section className="mt-16">
        <h2 className="font-editorial text-2xl font-bold text-[#1C1917]">
          {winnerCity.nameKo}에서 꼭 걸어볼 3개 구역
        </h2>
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
          {winnerCity.neighborhoods.map((area, idx) => (
            <article
              key={area.name}
              className="border border-[#E3DDD2] bg-white p-6"
            >
              <div className="flex items-center justify-between text-xs text-[#686259]">
                <span className="font-mono tabular-nums">0{idx + 1}</span>
                <span>{area.role}</span>
              </div>
              <h3 className="font-editorial mt-3 text-lg font-bold text-[#1C1917]">
                {area.name}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#57534E]">
                {area.description}
              </p>
            </article>
          ))}
        </div>

        {/* Bottom Actions */}
        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#E3DDD2] pt-8">
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onRetakeQuiz}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#D5CEC2] bg-white px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#1C1917] whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-4 w-4 text-[#686259]" />
              <span>처음부터 다시 진단하기</span>
            </button>

            <button
              type="button"
              onClick={() => onOpenArchive(runnerUpCity.id)}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 border border-[#D5CEC2] bg-white px-5 py-2.5 text-sm font-medium text-[#1C1917] transition-colors hover:border-[#1C1917] whitespace-nowrap shrink-0"
            >
              <BookOpen className="h-4 w-4 text-[#686259]" />
              <span>다른 도시 일정 비교하기</span>
            </button>
          </div>

          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B83B24] whitespace-nowrap shrink-0"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" />
                <span>결과 및 2박 3일 일정 복사됨</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>결과 및 일정 텍스트 복사</span>
              </>
            )}
          </button>
        </div>
      </section>
    </main>
  );
}
