import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

export function CopyCard({ badge, title, tip, text, onCopied, accent = 'rose' }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.style.position = 'fixed';
        textarea.style.left = '-9999px';
        document.body.appendChild(textarea);
        textarea.focus();
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
      }
      setCopied(true);
      onCopied?.('복사 완료! 인스타그램이나 메모장에 바로 붙여넣기 하세요.');
      setTimeout(() => setCopied(false), 1800);
    } catch {
      onCopied?.('자동 복사가 막혀 있어요. 글자를 길게 눌러 복사해 주세요.');
    }
  };

  return (
    <article className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          {badge && (
            <span
              className={`mb-1.5 inline-block rounded-full px-2.5 py-0.5 text-xs font-bold ${
                accent === 'green'
                  ? 'bg-[#EAF3ED] text-[#4A7C59]'
                  : 'bg-[#F6EBE5] text-[#9A634C]'
              }`}
            >
              {badge}
            </span>
          )}
          <h3 className="text-base font-bold text-[#222222]">{title}</h3>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          className={`flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2.5 text-sm font-bold transition-all active:scale-95 ${
            copied
              ? 'bg-[#4A7C59] text-white'
              : 'bg-[#B87D64] text-white hover:bg-[#9A634C]'
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" />
              <span>복사 완료!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" />
              <span>복사하기</span>
            </>
          )}
        </button>
      </div>

      {tip && (
        <p className="mt-2.5 rounded-xl bg-[#F8F4EF] px-3.5 py-2.5 text-sm text-[#5C554F]">
          💡 {tip}
        </p>
      )}

      <div className="mt-3.5 rounded-xl border border-[#EFE8DF] bg-[#FAF8F5] p-4 text-[0.95rem] leading-relaxed whitespace-pre-line text-[#222222]">
        {text}
      </div>
    </article>
  );
}
