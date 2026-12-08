import { ArrowLeft, ArrowRight, RotateCcw } from 'lucide-react';
import { QUESTIONS } from '../data/travelData';

interface QuizWorkspaceProps {
  currentIndex: number;
  answers: Record<string, string>;
  onSelectOption: (questionId: string, optionId: string) => void;
  onGoBack: () => void;
  onGoNext: () => void;
  onReset: () => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function QuizWorkspace({
  currentIndex,
  answers,
  onSelectOption,
  onGoBack,
  onGoNext,
  onReset,
}: QuizWorkspaceProps) {
  const question = QUESTIONS[currentIndex];
  const totalQuestions = QUESTIONS.length;
  const selectedOptionId = answers[question.id];
  const progressPercent = ((currentIndex + 1) / totalQuestions) * 100;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  return (
    <main className="mx-auto max-w-[820px] px-5 pt-10 pb-24 sm:px-8 lg:pt-14">
      {/* Top Progress & Controls */}
      <div className="mb-10">
        <div className="flex items-center justify-between gap-4 text-xs text-[#686259]">
          <div className="flex items-center gap-2.5">
            <span className="font-mono font-medium text-[#1C1917] tabular-nums">
              {question.indexLabel} / 0{totalQuestions}
            </span>
            <span aria-hidden="true">·</span>
            <span>{question.category}</span>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex cursor-pointer items-center gap-1.5 text-xs text-[#686259] transition-colors hover:text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B24]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>처음부터 다시</span>
          </button>
        </div>

        {/* Hairline Progress Track */}
        <div
          role="progressbar"
          aria-valuenow={currentIndex + 1}
          aria-valuemin={1}
          aria-valuemax={totalQuestions}
          aria-label="진단 진행률"
          className="mt-3 h-[2px] w-full bg-[#E3DDD2]"
        >
          <div
            className="h-full bg-[#B83B24] transition-transform duration-200 ease-out origin-left"
            style={{ transform: `scaleX(${progressPercent / 100})` }}
          />
        </div>
      </div>

      {/* Question Prompt */}
      <section key={question.id} className="animate-[fadeIn_180ms_ease-out]">
        <h1 className="font-editorial text-2xl leading-[1.35] font-bold text-[#1C1917] sm:text-4xl">
          {question.prompt}
        </h1>
        <p className="mt-3 max-w-prose text-sm leading-relaxed text-[#686259] sm:text-base">
          {question.subtitle}
        </p>

        {/* 4 Option Cards */}
        <div className="mt-9 space-y-3.5" role="radiogroup" aria-label={question.prompt}>
          {question.options.map((option, idx) => {
            const isSelected = selectedOptionId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => onSelectOption(question.id, option.id)}
                className={`group flex w-full cursor-pointer items-start gap-4 border p-5 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B24] ${
                  isSelected
                    ? 'border-[#B83B24] bg-[#FBF3F0]'
                    : 'border-[#E3DDD2] bg-white hover:border-[#1C1917]'
                }`}
              >
                <span
                  className={`font-mono mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center border text-xs font-medium transition-colors ${
                    isSelected
                      ? 'border-[#B83B24] bg-[#B83B24] text-white'
                      : 'border-[#D5CEC2] bg-[#FBF9F5] text-[#686259] group-hover:border-[#1C1917] group-hover:text-[#1C1917]'
                  }`}
                >
                  {OPTION_LETTERS[idx]}
                </span>

                <div className="flex-1">
                  <p className="text-sm leading-snug font-semibold text-[#1C1917] sm:text-base">
                    {option.label}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#686259] sm:text-sm">
                    {option.detail}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Bottom Step Navigation */}
      <div className="mt-10 flex items-center justify-between border-t border-[#E3DDD2] pt-6">
        <button
          type="button"
          onClick={onGoBack}
          className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 text-sm font-medium text-[#686259] transition-colors hover:text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B24]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{currentIndex === 0 ? '매거진 커버로' : '이전 문항'}</span>
        </button>

        {selectedOptionId ? (
          <button
            type="button"
            onClick={onGoNext}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 bg-[#1C1917] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#B83B24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B83B24]"
          >
            <span>{isLastQuestion ? '최종 결과 보기' : '다음 문항'}</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <span className="text-xs text-[#686259]">
            선택지를 누르면 다음 문항으로 이어집니다
          </span>
        )}
      </div>
    </main>
  );
}
