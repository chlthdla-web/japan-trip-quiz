import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { CITIES, CITY_ORDER } from '../data/travelData';
import type { CityId } from '../types/travel';
import { EditorialImage } from './EditorialImage';

interface CityArchiveProps {
  selectedCity: CityId;
  onSelectCity: (city: CityId) => void;
  onStartQuiz: () => void;
}

export function CityArchive({
  selectedCity,
  onSelectCity,
  onStartQuiz,
}: CityArchiveProps) {
  const [activeDay, setActiveDay] = useState<1 | 2 | 3>(1);
  const city = CITIES[selectedCity];
  const schedule = city.itinerary.find((d) => d.day === activeDay) || city.itinerary[0];

  return (
    <main className="mx-auto max-w-[1200px] px-5 pt-10 pb-24 sm:px-8 lg:pt-14">
      {/* Header & City Switcher */}
      <div className="flex flex-col justify-between gap-6 border-b border-[#E3DDD2] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[#686259]">
            City Archive · 일본 4대 도시 에디토리얼 도감
          </p>
          <h1 className="font-editorial mt-2 text-3xl font-bold text-[#1C1917] sm:text-4xl">
            도시별 취향과 2박 3일 가이드
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="도시 선택"
          className="inline-flex flex-wrap items-center gap-1 border border-[#E3DDD2] bg-[#F2EFE9] p-1 self-start md:self-auto"
        >
          {CITY_ORDER.map((id) => {
            const c = CITIES[id];
            const isSelected = id === selectedCity;
            return (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  onSelectCity(id);
                  setActiveDay(1);
                }}
                className={`min-h-[38px] cursor-pointer px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B24] ${
                  isSelected
                    ? 'bg-white text-[#1C1917] shadow-xs'
                    : 'text-[#686259] hover:text-[#1C1917]'
                }`}
              >
                {c.nameKo} ({c.nameJp})
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected City Editorial Spread */}
      <section className="mt-10 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <EditorialImage
            src={city.imagePath}
            alt={`${city.nameKo} 아카이브 화보`}
            caption={city.imageCaption}
            cityLabel={city.nameKo}
            className="h-full"
            aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto min-h-[320px]"
          />
        </div>

        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <p className="text-xs text-[#686259]">{city.issueTag}</p>
            <div className="mt-2 flex items-baseline gap-3">
              <h2 className="font-editorial text-3xl font-bold text-[#1C1917] sm:text-4xl">
                {city.nameKo}
              </h2>
              <span className="font-editorial text-xl text-[#686259]">
                {city.nameJp} · {city.nameEn}
              </span>
            </div>
            <p className="font-editorial mt-4 text-xl font-semibold leading-snug text-[#1C1917]">
              {city.headline}
            </p>
            <p className="mt-4 max-w-prose text-sm leading-[1.8] text-[#44403C] sm:text-[15px]">
              {city.curatorEssay}
            </p>
          </div>

          <div className="mt-8 space-y-2 border-t border-[#E3DDD2] pt-5 text-xs text-[#686259]">
            <p>
              <strong className="font-semibold text-[#1C1917]">키워드</strong> ·{' '}
              {city.keywords.join(' · ')}
            </p>
            <p>
              <strong className="font-semibold text-[#1C1917]">이동 템포</strong> ·{' '}
              {city.paceNote}
            </p>
            <p>
              <strong className="font-semibold text-[#1C1917]">추천 계절</strong> ·{' '}
              {city.bestSeason}
            </p>
          </div>
        </div>
      </section>

      {/* City 2박 3일 Itinerary */}
      <section className="mt-14 border-t border-[#E3DDD2] pt-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h3 className="font-editorial text-2xl font-bold text-[#1C1917]">
              {city.nameKo} 2박 3일 추천 일정
            </h3>
            <p className="mt-1 text-xs text-[#686259]">
              {schedule.label} — {schedule.themeTitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="도감 일정 일차 선택"
            className="inline-flex items-center gap-1 border border-[#E3DDD2] bg-[#F2EFE9] p-1 self-start"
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
                  className={`min-h-[36px] cursor-pointer px-4 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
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

        <div className="mt-6 divide-y divide-[#E3DDD2] border-y border-[#E3DDD2]">
          {schedule.slots.map((slot) => (
            <div
              key={`${schedule.day}-${slot.time}`}
              className="grid grid-cols-1 gap-3 py-5 sm:grid-cols-12 sm:gap-6"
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
                <h4 className="text-base font-semibold text-[#1C1917]">{slot.title}</h4>
                <p className="mt-1 text-sm leading-relaxed text-[#57534E]">
                  {slot.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-end">
          <button
            type="button"
            onClick={onStartQuiz}
            className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 bg-[#B83B24] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#992D19] whitespace-nowrap shrink-0"
          >
            <span>내 취향에 맞는 도시 진단하기</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
    </main>
  );
}
