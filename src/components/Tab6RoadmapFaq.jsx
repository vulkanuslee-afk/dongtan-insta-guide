import { useState } from 'react';
import {
  CheckSquare,
  Check,
  RotateCcw,
  HelpCircle,
  ChevronDown,
  Trophy,
} from 'lucide-react';
import { ROADMAP_WEEKS, FAQ_ITEMS } from '../data/roadmapAndFaq';

export function Tab6RoadmapFaq({ checkedItems, onToggleItem, onResetRoadmap }) {
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);

  const allItems = ROADMAP_WEEKS.flatMap((w) => w.items);
  const completedCount = allItems.filter((item) => checkedItems[item.id]).length;
  const totalCount = allItems.length;
  const percent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="animate-fade-up space-y-6">
      {/* 4주 실행 로드맵 헤더 + 전체 달성률 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF3ED] px-3 py-1 text-xs font-bold text-[#4A7C59]">
          <CheckSquare className="h-3.5 w-3.5" />
          5단계 · 4주 실행 &amp; 생초보 Q&amp;A
        </span>
        <h2 className="mt-2.5 text-xl font-bold text-[#222222]">
          4주 실행 체크리스트 &amp; 사장님 Q&amp;A
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          한꺼번에 다 하려 하면 지치기 쉬워요. 일주일에 딱 4~5개씩만 체크하면서 따라오시면
          한 달 뒤 동탄 단골이 찾아오는 탄탄한 계정이 완성됩니다. 체크 내역은 폰에 자동 저장돼요.
        </p>

        {/* 전체 달성률 바 */}
        <div className="mt-4 rounded-xl bg-[#FAF8F5] p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Trophy
                className={`h-5 w-5 ${
                  percent === 100 ? 'text-[#4A7C59]' : 'text-[#B87D64]'
                }`}
              />
              <span className="text-sm font-bold text-[#222222]">
                전체 달성률{' '}
                <span className={percent === 100 ? 'text-[#4A7C59]' : 'text-[#B87D64]'}>
                  {percent}%
                </span>{' '}
                ({completedCount}/{totalCount}개 완료)
              </span>
            </div>

            {completedCount > 0 && (
              <button
                type="button"
                onClick={onResetRoadmap}
                className="flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#7A716A] hover:bg-[#EFE8DF] hover:text-[#222222]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                체크 초기화
              </button>
            )}
          </div>

          <div className="mt-2.5 h-3.5 w-full overflow-hidden rounded-full bg-[#EAE2D9]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                percent === 100 ? 'bg-[#4A7C59]' : 'bg-[#B87D64]'
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>

          {percent === 100 && (
            <p className="mt-2.5 text-sm font-bold text-[#4A7C59]">
              🎉 정말 대단하세요 사장님! 4주 동탄 인스타 성장 로드맵을 모두 완주하셨습니다!
            </p>
          )}
        </div>
      </section>

      {/* 주차별 체크리스트 카드 */}
      <section className="space-y-4">
        {ROADMAP_WEEKS.map((weekBlock) => {
          const weekDone = weekBlock.items.filter((i) => checkedItems[i.id]).length;
          const isWeekAllDone = weekDone === weekBlock.items.length;

          return (
            <article
              key={weekBlock.week}
              className={`rounded-2xl border bg-white p-5 transition-colors ${
                isWeekAllDone ? 'border-[#BBD6C2]' : 'border-[#EAE2D9]'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    isWeekAllDone
                      ? 'bg-[#4A7C59] text-white'
                      : 'bg-[#F6EBE5] text-[#9A634C]'
                  }`}
                >
                  WEEK {weekBlock.week} {isWeekAllDone ? '· 완료!' : ''}
                </span>
                <span className="text-xs font-bold text-[#7A716A]">
                  {weekDone} / {weekBlock.items.length} 완료
                </span>
              </div>

              <h3 className="mt-2 text-lg font-bold text-[#222222]">{weekBlock.title}</h3>
              <p className="mt-1 text-sm text-[#5C554F]">{weekBlock.subtitle}</p>

              <ul className="mt-4 space-y-2.5">
                {weekBlock.items.map((item) => {
                  const checked = !!checkedItems[item.id];
                  return (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => onToggleItem(item.id)}
                        aria-pressed={checked}
                        className={`flex w-full cursor-pointer items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${
                          checked
                            ? 'border-[#C6DFCD] bg-[#F3F9F5]'
                            : 'border-[#EFE8DF] bg-[#FAF8F5] hover:border-[#D9C6B8]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border-2 transition-all ${
                            checked
                              ? 'border-[#4A7C59] bg-[#4A7C59] text-white'
                              : 'border-[#C9BEB3] bg-white text-transparent'
                          }`}
                        >
                          <Check className="h-4 w-4 stroke-[3]" />
                        </span>
                        <span
                          className={`text-sm leading-relaxed ${
                            checked
                              ? 'font-medium text-[#4A7C59] line-through decoration-[#4A7C59]/60'
                              : 'font-medium text-[#222222]'
                          }`}
                        >
                          {item.text}
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </article>
          );
        })}
      </section>

      {/* 사장님 Q&A 아코디언 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <div className="flex items-center gap-2">
          <HelpCircle className="h-5 w-5 text-[#B87D64]" />
          <h3 className="text-lg font-bold text-[#222222]">
            사장님들이 가장 많이 묻는 Q&amp;A
          </h3>
        </div>
        <p className="mt-1 text-sm text-[#5C554F]">
          질문을 누르면 상세한 답변이 펼쳐집니다.
        </p>

        <div className="mt-4 divide-y divide-[#EFE8DF] overflow-hidden rounded-2xl border border-[#EFE8DF]">
          {FAQ_ITEMS.map((faq) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="bg-white">
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-4 text-left transition-colors hover:bg-[#FAF8F5]"
                >
                  <span className="flex items-start gap-2 text-base font-bold text-[#222222]">
                    <span className="text-[#B87D64]">Q.</span>
                    <span>{faq.question}</span>
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#7A716A] transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-[#B87D64]' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="border-t border-[#F4EDE5] bg-[#FAF8F5] px-4 py-4 text-sm leading-relaxed whitespace-pre-line text-[#3D3631]">
                    <span className="mr-1.5 font-extrabold text-[#4A7C59]">A.</span>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
