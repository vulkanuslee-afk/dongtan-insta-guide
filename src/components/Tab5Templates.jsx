import { useState } from 'react';
import { FileText, Hand } from 'lucide-react';
import { TEMPLATE_CATEGORIES, TEMPLATES } from '../data/templates';
import { CopyCard } from './CopyCard';

export function Tab5Templates({ onCopied }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const filtered =
    activeCategory === 'all'
      ? TEMPLATES
      : TEMPLATES.filter((t) => t.category === activeCategory);

  return (
    <div className="animate-fade-up space-y-5">
      {/* 섹션 인트로 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EBE5] px-3 py-1 text-xs font-bold text-[#9A634C]">
          <FileText className="h-3.5 w-3.5" />
          4단계 · 그대로 복사해서 쓰기
        </span>
        <h2 className="mt-2.5 text-xl font-bold text-[#222222]">
          영상 자막 · 옷 소개 글 · 쪽지(DM) 답장
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          직접 글 쓰기 막막하실 때 그대로 복사해서 쓰세요. 대괄호 <code>[ ]</code> 안의
          단어만 실제 옷 이름·가격으로 바꿔 주시면 됩니다.
        </p>

        {/* 초보자 복사 → 붙여넣기 사용법 */}
        <div className="mt-3.5 flex items-start gap-2.5 rounded-xl bg-[#FAF8F5] px-4 py-3 text-sm text-[#3D3631] ring-1 ring-[#EAE2D9]">
          <Hand className="mt-0.5 h-4 w-4 shrink-0 text-[#B87D64]" />
          <span>
            <strong>사용법:</strong> 아래 <strong>[복사하기]</strong> 버튼을 누른 뒤,
            인스타그램 글쓰기(또는 쪽지) 칸을 손가락으로 <strong>1초 꾹 눌러 [붙여넣기]</strong>
            하시면 끝!
          </span>
        </div>

        {/* 카테고리 필터 버튼 */}
        <div className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1">
          {TEMPLATE_CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-sm font-bold transition-all ${
                  isSelected
                    ? 'bg-[#222222] text-white'
                    : 'bg-[#FAF8F5] text-[#5C554F] ring-1 ring-[#E2D8CE] hover:bg-[#F1E8DF]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* 템플릿 카드 목록 */}
      <section className="space-y-4">
        {filtered.map((tpl) => (
          <CopyCard
            key={tpl.id}
            badge={tpl.badge}
            title={tpl.title}
            tip={tpl.tip}
            text={tpl.content}
            accent={tpl.category === 'dm' ? 'green' : 'rose'}
            onCopied={onCopied}
          />
        ))}
      </section>
    </div>
  );
}
