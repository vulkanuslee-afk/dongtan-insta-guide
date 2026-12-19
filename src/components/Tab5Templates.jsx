import { useState } from 'react';
import { FileText } from 'lucide-react';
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
          복사해서 10초 만에 쓰기
        </span>
        <h2 className="mt-2.5 text-xl font-bold text-[#222222]">
          영상 대본 · 신상 글 · DM 응대 템플릿
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          매번 뭐라고 써야 할지 막막하실 때, 아래 카드에서 <strong>[복사하기]</strong> 버튼을
          눌러 바로 붙여넣기 하세요. 대괄호 <code>[ ]</code> 안의 내용만 우리 옷 정보로 바꿔
          쓰시면 됩니다.
        </p>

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
