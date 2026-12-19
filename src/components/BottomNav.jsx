export function BottomNav({ tabs, activeTab, onSelectTab }) {
  return (
    <nav
      aria-label="모바일 하단 메뉴"
      className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-[#E5DDD4] bg-white/95 shadow-[0_-4px_20px_rgba(34,34,34,0.06)] backdrop-blur-md md:hidden"
    >
      <div className="mx-auto grid max-w-3xl grid-cols-6">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`relative flex cursor-pointer flex-col items-center justify-center gap-1 px-1 py-2.5 transition-colors ${
                isActive ? 'text-[#B87D64]' : 'text-[#7A716A]'
              }`}
            >
              {isActive && (
                <span className="absolute top-0 h-0.5 w-8 rounded-full bg-[#B87D64]" />
              )}
              <Icon className={`h-5 w-5 ${isActive ? 'stroke-[2.4]' : 'stroke-[1.9]'}`} />
              <span
                className={`text-[11px] leading-none ${
                  isActive ? 'font-bold text-[#B87D64]' : 'font-medium'
                }`}
              >
                {tab.mobileLabel}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
