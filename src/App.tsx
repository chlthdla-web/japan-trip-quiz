import { useEffect, useMemo, useState } from 'react';
import { CityArchive } from './components/CityArchive';
import { EditorialCover } from './components/EditorialCover';
import { Header } from './components/Header';
import { QuizWorkspace } from './components/QuizWorkspace';
import { ResultReport } from './components/ResultReport';
import { computeCityScores, QUESTIONS } from './data/travelData';
import type { AppView, CityId } from './types/travel';

const STORAGE_KEY = 'yohaek_japan_matcher_answers_v1';

export default function App() {
  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return parsed;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return {};
  });

  const [view, setView] = useState<AppView>('cover');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedArchiveCity, setSelectedArchiveCity] = useState<CityId>('Tokyo');

  const hasCompletedQuiz = useMemo(
    () => QUESTIONS.every((q) => Boolean(answers[q.id])),
    [answers]
  );

  const scoreSummary = useMemo(() => computeCityScores(answers), [answers]);

  useEffect(() => {
    try {
      if (Object.keys(answers).length > 0) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(answers));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore storage write errors
    }
  }, [answers]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (nextView: AppView) => {
    setView(nextView);
    scrollToTop();
  };

  const handleStartQuiz = () => {
    setAnswers({});
    setCurrentIndex(0);
    setView('quiz');
    scrollToTop();
  };

  const handleSelectOption = (questionId: string, optionId: string) => {
    const updatedAnswers = { ...answers, [questionId]: optionId };
    setAnswers(updatedAnswers);

    const isLast = currentIndex === QUESTIONS.length - 1;
    window.setTimeout(() => {
      if (isLast) {
        setView('result');
      } else {
        setCurrentIndex((prev) => Math.min(prev + 1, QUESTIONS.length - 1));
      }
      scrollToTop();
    }, 160);
  };

  const handleGoBack = () => {
    if (currentIndex === 0) {
      setView('cover');
    } else {
      setCurrentIndex((prev) => Math.max(0, prev - 1));
    }
    scrollToTop();
  };

  const handleGoNext = () => {
    if (currentIndex === QUESTIONS.length - 1) {
      if (hasCompletedQuiz) {
        setView('result');
        scrollToTop();
      }
    } else {
      setCurrentIndex((prev) => Math.min(prev + 1, QUESTIONS.length - 1));
      scrollToTop();
    }
  };

  const handleEditQuestion = (index: number) => {
    setCurrentIndex(index);
    setView('quiz');
    scrollToTop();
  };

  const handleOpenArchive = (city?: CityId) => {
    if (city) {
      setSelectedArchiveCity(city);
    }
    setView('archive');
    scrollToTop();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header
        currentView={view}
        hasCompletedQuiz={hasCompletedQuiz}
        onNavigate={handleNavigate}
        onStartQuiz={handleStartQuiz}
      />

      <div className="flex-1">
        {view === 'cover' && (
          <EditorialCover
            savedWinner={hasCompletedQuiz ? scoreSummary.winner : null}
            onStartQuiz={handleStartQuiz}
            onOpenArchive={handleOpenArchive}
            onViewSavedResult={() => handleNavigate('result')}
          />
        )}

        {view === 'quiz' && (
          <QuizWorkspace
            currentIndex={currentIndex}
            answers={answers}
            onSelectOption={handleSelectOption}
            onGoBack={handleGoBack}
            onGoNext={handleGoNext}
            onReset={handleStartQuiz}
          />
        )}

        {view === 'result' && hasCompletedQuiz && (
          <ResultReport
            summary={scoreSummary}
            answers={answers}
            onRetakeQuiz={handleStartQuiz}
            onEditQuestion={handleEditQuestion}
            onOpenArchive={handleOpenArchive}
          />
        )}

        {view === 'archive' && (
          <CityArchive
            selectedCity={selectedArchiveCity}
            onSelectCity={setSelectedArchiveCity}
            onStartQuiz={handleStartQuiz}
          />
        )}
      </div>

      <footer className="border-t border-[#E3DDD2] bg-[#FBF9F5]">
        <div className="mx-auto flex max-w-[1200px] flex-col justify-between gap-4 px-5 py-8 text-xs text-[#686259] sm:flex-row sm:items-center sm:px-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-editorial font-semibold text-[#1C1917]">
              여백과 식탁
            </span>
            <span aria-hidden="true">·</span>
            <span>도쿄 · 오사카 · 교토 · 후쿠오카 2박 3일 취향 매거진</span>
          </div>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => handleNavigate('cover')}
              className="cursor-pointer hover:text-[#1C1917]"
            >
              매거진 커버
            </button>
            <button
              type="button"
              onClick={() => handleOpenArchive('Tokyo')}
              className="cursor-pointer hover:text-[#1C1917]"
            >
              4대 도시 도감
            </button>
            <button
              type="button"
              onClick={handleStartQuiz}
              className="cursor-pointer hover:text-[#1C1917]"
            >
              취향 진단 시작
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
