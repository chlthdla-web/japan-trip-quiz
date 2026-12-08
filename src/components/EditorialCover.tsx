import { ArrowRight, BookOpen } from 'lucide-react';
import { CITIES, CITY_ORDER, COVER_IMAGE_PATH } from '../data/travelData';
import type { CityId } from '../types/travel';
import { EditorialImage } from './EditorialImage';

interface EditorialCoverProps {
  savedWinner: CityId | null;
  onStartQuiz: () => void;
  onOpenArchive: (city?: CityId) => void;
  onViewSavedResult: () => void;
}

export function EditorialCover({
  savedWinner,
  onStartQuiz,
  onOpenArchive,
  onViewSavedResult,
}: EditorialCoverProps) {
  return (
    <main className="mx-auto max-w-[1200px] px-5 pt-10 pb-20 sm:px-8 lg:pt-14">
      {/* Split-Screen Editorial Hero */}
      <section className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-between lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs tracking-wide text-[#686259]">
              <span>특집 호</span>
              <span aria-hidden="true">·</span>
              <span>도쿄 · 오사카 · 교토 · 후쿠오카</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">2박 3일 가이드</span>
            </div>

            <h1 className="font-editorial mt-5 text-3xl leading-[1.22] font-bold tracking-tight text-[#1C1917] sm:text-5xl">
              지금 당신의 계절은
              <br />
              어느 도시에 닿아 있나요
            </h1>

            <p className="mt-6 max-w-prose text-base leading-[1.75] text-[#44403C]">
              같은 일본이라도 어떤 밤의 식탁을 원하느냐에 따라, 아침에 걷고 싶은 거리의
              온도에 따라 전혀 다른 도시가 답이 됩니다. 라이프스타일과 미식 취향을 묻는
              8개의 질문으로 4개 도시의 가중치 점수를 계산하고, 나에게 꼭 맞는 2박 3일
              여정을 받아보세요.
            </p>
          </div>

          <div className="mt-10 space-y-5">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onStartQuiz}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2.5 bg-[#B83B24] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#992D19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
              >
                <span>취향 진단 시작하기</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={() => onOpenArchive('Tokyo')}
                className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 border border-[#D5CEC2] bg-white px-5 py-3 text-sm font-medium text-[#1C1917] transition-colors duration-150 hover:border-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B24]"
              >
                <BookOpen className="h-4 w-4 text-[#686259]" />
                <span>4대 도시 도감 보기</span>
              </button>
            </div>

            {savedWinner && (
              <div className="flex items-center justify-between border border-[#E3DDD2] bg-[#F2EFE9] px-4 py-3 text-sm">
                <div className="flex items-center gap-2 text-[#44403C]">
                  <span>최근 진단 결과</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-editorial font-semibold text-[#1C1917]">
                    {CITIES[savedWinner].nameKo} ({CITIES[savedWinner].nameJp})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onViewSavedResult}
                  className="cursor-pointer text-xs font-semibold text-[#B83B24] underline underline-offset-4 hover:text-[#992D19] whitespace-nowrap shrink-0"
                >
                  결과 다시 보기
                </button>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          <EditorialImage
            src={COVER_IMAGE_PATH}
            alt="해 질 녘 불이 켜진 일본 전통 목조 골목과 등불 풍경"
            caption="Cover — 어스름한 블루아워, 등불이 하나둘 켜지는 일본의 뒷골목 풍경."
            cityLabel="여백과 식탁 · 특집 화보"
            className="h-full"
            aspectClassName="aspect-[4/3] lg:h-full lg:aspect-auto min-h-[340px]"
          />
        </div>
      </section>

      {/* Full-Width 4-City Index Strip */}
      <section className="mt-16 border-y border-[#E3DDD2] py-8">
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h2 className="font-editorial text-lg font-semibold text-[#1C1917]">
            이번 호에서 다루는 4개 도시 인덱스
          </h2>
          <span className="font-mono text-xs text-[#686259] tabular-nums">
            04 DESTINATIONS
          </span>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CITY_ORDER.map((cityId, idx) => {
            const city = CITIES[cityId];
            return (
              <button
                key={cityId}
                type="button"
                onClick={() => onOpenArchive(cityId)}
                className="group cursor-pointer border-t border-[#E3DDD2] pt-4 text-left transition-colors duration-150 sm:border-t-0 sm:border-l sm:pl-5 sm:first:border-l-0 sm:first:pl-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83B24]"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-xs text-[#686259] tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-xs text-[#686259] group-hover:text-[#B83B24] transition-colors">
                    도감 보기 →
                  </span>
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-editorial text-xl font-bold text-[#1C1917] group-hover:text-[#B83B24] transition-colors">
                    {city.nameKo}
                  </span>
                  <span className="text-xs text-[#686259]">{city.nameJp}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#57534E] line-clamp-2">
                  {city.headline}
                </p>
                <p className="mt-3 text-[11px] text-[#686259]">
                  {city.keywords.join(' · ')}
                </p>
              </button>
            );
          })}
        </div>
      </section>

      {/* Visual Gallery & Scoring Methodology Section */}
      <section className="mt-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-xs font-medium tracking-wide text-[#686259]">
              선정 방식 · Weighted Scoring
            </p>
            <h2 className="font-editorial mt-3 text-2xl font-bold leading-snug text-[#1C1917]">
              단순한 1:1 매칭이 아닌,
              <br />
              다중 가중치 점수 합산
            </h2>
            <p className="mt-4 text-sm leading-[1.75] text-[#57534E]">
              여행 취향은 칼로 자르듯 하나로 나뉘지 않습니다. 매 질문의 선택지마다
              도쿄·오사카·교토·후쿠오카 4개 도시에 서로 다른 비중의 점수가 누적되며,
              8개의 문항이 끝났을 때 가장 높은 총점을 얻은 도시와 함께 4개 도시의
              상세 적합도 분포를 투명하게 보여드립니다.
            </p>
            <div className="mt-6 border-t border-[#E3DDD2] pt-4 text-xs leading-relaxed text-[#686259]">
              <p>질문 구성 · 식탁, 아침 리듬, 도시 결, 이동 반경, 오후, 수집, 밤, 잔상</p>
              <p className="mt-1">제공 일정 · 도착부터 귀국까지 2박 3일 시간대별 동선</p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {CITY_ORDER.map((cityId) => {
              const city = CITIES[cityId];
              return (
                <article
                  key={cityId}
                  className="group flex flex-col border border-[#E3DDD2] bg-white p-4 transition-colors duration-150 hover:border-[#B83B24]/50"
                >
                  <button
                    type="button"
                    onClick={() => onOpenArchive(cityId)}
                    className="cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B24]"
                  >
                    <EditorialImage
                      src={city.imagePath}
                      alt={`${city.nameKo} 에디토리얼 사진`}
                      cityLabel={city.nameKo}
                      aspectClassName="aspect-[4/3]"
                    />
                    <div className="mt-4 flex items-baseline justify-between">
                      <h3 className="font-editorial text-lg font-bold text-[#1C1917] group-hover:text-[#B83B24] transition-colors">
                        {city.nameKo}{' '}
                        <span className="font-sans text-xs font-normal text-[#686259]">
                          {city.nameEn}
                        </span>
                      </h3>
                      <span className="text-xs text-[#686259]">{city.issueTag}</span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#57534E]">
                      {city.deck}
                    </p>
                  </button>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
