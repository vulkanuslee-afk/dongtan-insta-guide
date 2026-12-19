import { ShieldAlert, Check, RotateCcw, AlertTriangle, Lightbulb } from 'lucide-react';
import {
  PRIVACY_RULES,
  ACCOUNT_STEPS,
  PROFILE_BIO_TEMPLATE,
} from '../data/accountSteps';
import { CopyCard } from './CopyCard';

export function Tab1Account({ checkedSteps, onToggleStep, onResetSteps, onCopied }) {
  const completedCount = ACCOUNT_STEPS.filter((s) => checkedSteps[s.id]).length;
  const percent = Math.round((completedCount / ACCOUNT_STEPS.length) * 100);

  return (
    <div className="animate-fade-up space-y-6">
      {/* 섹션 인트로 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF1F0] px-3 py-1 text-xs font-bold text-[#C85A53]">
          <ShieldAlert className="h-3.5 w-3.5" />
          기존 안산 손님 비공개 개설
        </span>
        <h2 className="mt-2.5 text-xl font-bold text-[#222222]">
          안 들키는 새 계정 개설 6단계
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          인스타그램은 전화번호나 연락처만 연결돼도 지인에게 새 계정을 자동으로 추천합니다.
          아래 6단계를 순서대로 체크하면서 따라 하시면 기존 안산 손님과 깔끔하게 분리할 수 있어요.
        </p>

        {/* 진행률 바 */}
        <div className="mt-4 rounded-xl bg-[#FAF8F5] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-[#222222]">
              개설 체크 진행률{' '}
              <span className={percent === 100 ? 'text-[#4A7C59]' : 'text-[#B87D64]'}>
                {completedCount} / {ACCOUNT_STEPS.length}단계 ({percent}%)
              </span>
            </span>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={onResetSteps}
                className="flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#7A716A] hover:bg-[#EFE8DF] hover:text-[#222222]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                초기화
              </button>
            )}
          </div>
          <div className="mt-2.5 h-3 w-full overflow-hidden rounded-full bg-[#EAE2D9]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                percent === 100 ? 'bg-[#4A7C59]' : 'bg-[#B87D64]'
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
          {percent === 100 && (
            <p className="mt-2 text-sm font-semibold text-[#4A7C59]">
              🎉 축하드려요! 안산 손님과 분리된 동탄 전용 새 계정 세팅을 모두 마치셨습니다.
            </p>
          )}
        </div>
      </section>

      {/* 안산 손님 차단 핵심 3수칙 */}
      <section className="rounded-2xl border-2 border-[#F0CBC8] bg-[#FDF5F4] p-5">
        <div className="flex items-center gap-2 text-[#C85A53]">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <h3 className="text-base font-bold">가입 전 꼭 기억할 3가지 절대 수칙</h3>
        </div>
        <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
          {PRIVACY_RULES.map((rule, idx) => (
            <div
              key={rule.title}
              className="rounded-xl border border-[#F3D7D5] bg-white p-3.5"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#C85A53] text-xs font-bold text-white">
                {idx + 1}
              </span>
              <h4 className="mt-2 text-sm font-bold text-[#222222]">{rule.title}</h4>
              <p className="mt-1 text-xs leading-relaxed text-[#5C554F]">{rule.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 6단계 스텝 카드 */}
      <section className="space-y-4">
        {ACCOUNT_STEPS.map((step) => {
          const isChecked = !!checkedSteps[step.id];
          return (
            <article
              key={step.id}
              className={`rounded-2xl border p-5 transition-all ${
                isChecked
                  ? 'border-[#BBD6C2] bg-[#FAFDFB]'
                  : step.isSecurity
                  ? 'border-[#EDD3D0] bg-white'
                  : 'border-[#EAE2D9] bg-white'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <button
                  type="button"
                  onClick={() => onToggleStep(step.id)}
                  aria-label={`${step.stepNumber}단계 완료 체크`}
                  aria-pressed={isChecked}
                  className={`mt-0.5 flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl border-2 transition-all active:scale-90 ${
                    isChecked
                      ? 'border-[#4A7C59] bg-[#4A7C59] text-white shadow-xs'
                      : 'border-[#D5C9BD] bg-white hover:border-[#B87D64]'
                  }`}
                >
                  {isChecked && <Check className="h-5 w-5 stroke-[3] text-white" />}
                </button>

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-bold text-[#7A716A]">
                      {step.stepNumber}단계
                    </span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                        step.isSecurity
                          ? 'bg-[#FDF1F0] text-[#C85A53]'
                          : 'bg-[#F6EBE5] text-[#9A634C]'
                      }`}
                    >
                      {step.badge}
                    </span>
                    {isChecked && (
                      <span className="rounded-full bg-[#EAF3ED] px-2.5 py-0.5 text-xs font-bold text-[#4A7C59]">
                        완료됨
                      </span>
                    )}
                  </div>

                  <h3
                    onClick={() => onToggleStep(step.id)}
                    className={`mt-1.5 cursor-pointer text-lg font-bold ${
                      isChecked ? 'text-[#4A7C59] line-through decoration-[#4A7C59]/50' : 'text-[#222222]'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5C554F]">{step.summary}</p>

                  <ul className="mt-3.5 space-y-2 border-t border-[#F1EAE2] pt-3.5">
                    {step.details.map((line, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm leading-relaxed text-[#222222]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87D64]" />
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>

                  {step.warning && (
                    <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-[#FDF2F1] px-3.5 py-3 text-sm text-[#B2423B]">
                      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{step.warning}</span>
                    </div>
                  )}

                  {step.tip && (
                    <div className="mt-3.5 flex items-start gap-2 rounded-xl bg-[#F8F4EF] px-3.5 py-3 text-sm text-[#5C554F]">
                      <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-[#B87D64]" />
                      <span>{step.tip}</span>
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* 5단계 프로필 소개글 바로 복사 카드 */}
      <CopyCard
        badge="5단계 바로 복사"
        title="동탄 새 매장 프로필 소개글 공식"
        tip="괄호 안의 내용만 동탄 새 매장 정보로 고쳐서 프로필 [소개] 칸에 붙여넣어 주세요."
        text={PROFILE_BIO_TEMPLATE}
        onCopied={onCopied}
      />
    </div>
  );
}
