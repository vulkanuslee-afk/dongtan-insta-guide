import { Type, Sparkles } from 'lucide-react';

export function Header({ tabs, activeTab, onSelectTab, largeText, onToggleLargeText }) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#EAE2D9] bg-[#FAF8F5]/95 backdrop-blur-md">
      <div className="mx-auto max-w-3xl px-4 py-3.5">
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#B87D64]">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>동탄 3050 여성복 사장님 전용</span>
            </div>
            <h1 className="text-[1.05rem] leading-snug font-bold tracking-tight text-[#222222] sm:text-xl">
              동탄 인스타 개설·광고 가이드
            </h1>
          </div>

          <button
            type="button"
            onClick={onToggleLargeText}
            aria-pressed={largeText}
            className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-semibold transition-all active:scale-95 ${
              largeText
                ? 'border-[#B87D64] bg-[#B87D64] text-white shadow-sm'
                : 'border-[#D9CFC4] bg-white text-[#222222] hover:border-[#B87D64]'
            }`}
          >
            <Type className="h-4 w-4 shrink-0" />
            <span>{largeText ? '글자 크게 ON' : '글자 크게 보기'}</span>
          </button>
        </div>

        {/* 태블릿/PC 상단 6개 탭 바 */}
        <nav
          aria-label="주요 메뉴"
          className="mt-3 hidden grid-cols-6 gap-1.5 md:grid"
        >
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`flex cursor-pointer items-center justify-center gap-1.5 rounded-xl px-2 py-2.5 text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-[#B87D64] text-white shadow-sm'
                    : 'bg-white text-[#5C554F] ring-1 ring-[#EAE2D9] hover:bg-[#F4ECE4] hover:text-[#222222]'
                }`}
              >
                <Icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{tab.desktopLabel}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
