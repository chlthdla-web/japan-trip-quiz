import type { AppView } from '../types/travel';

interface HeaderProps {
  currentView: AppView;
  hasCompletedQuiz: boolean;
  onNavigate: (view: AppView) => void;
  onStartQuiz: () => void;
}

export function Header({
  currentView,
  hasCompletedQuiz,
  onNavigate,
  onStartQuiz,
}: HeaderProps) {
  const navItems: { id: AppView; label: string; disabled?: boolean }[] = [
    { id: 'cover', label: '매거진 커버' },
    { id: 'quiz', label: '취향 진단' },
    { id: 'archive', label: '4대 도시 도감' },
    { id: 'result', label: '내 추천 결과', disabled: !hasCompletedQuiz },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-[#E3DDD2] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-5 py-3.5 sm:gap-8 sm:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('cover')}
          className="font-editorial cursor-pointer text-lg font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83B24]"
        >
          여백과 식탁
        </button>

        {/* Zone 2: 4 single-line text nav links */}
        <nav
          aria-label="주 메뉴"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#686259]"
        >
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            const isResultBlocked = item.disabled;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  if (isResultBlocked) {
                    onStartQuiz();
                  } else {
                    onNavigate(item.id);
                  }
                }}
                className={`relative cursor-pointer py-1 transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B83B24] ${
                  isActive
                    ? 'text-[#1C1917] font-semibold'
                    : isResultBlocked
                    ? 'text-[#9C958B] hover:text-[#1C1917]'
                    : 'hover:text-[#1C1917]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-[#B83B24]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onStartQuiz}
            className="min-h-[40px] cursor-pointer bg-[#B83B24] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#992D19] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1917]"
          >
            {hasCompletedQuiz ? '새로 진단하기' : '진단 시작하기'}
          </button>
        </div>
      </div>

      {/* Compact mobile navigation row for small screens */}
      <nav
        aria-label="모바일 메뉴"
        className="flex md:hidden items-center justify-between gap-2 overflow-x-auto border-t border-[#E3DDD2] px-5 py-2 text-xs text-[#686259]"
      >
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                if (item.disabled) {
                  onStartQuiz();
                } else {
                  onNavigate(item.id);
                }
              }}
              className={`min-h-[32px] cursor-pointer px-1.5 py-1 whitespace-nowrap shrink-0 ${
                isActive ? 'font-semibold text-[#B83B24]' : 'text-[#686259]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
