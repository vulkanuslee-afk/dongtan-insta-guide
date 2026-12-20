import {
  ShieldAlert,
  Check,
  RotateCcw,
  AlertTriangle,
  Lightbulb,
  ChevronRight,
} from 'lucide-react';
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
          1단계 · 안산 손님 비공개 가입
        </span>
        <h2 className="mt-2.5 text-xl font-bold text-[#222222]">
          안 들키는 새 계정 개설 (7단계 따라하기)
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          인스타그램 앱 설치부터 가입·간판(프로필) 꾸미기까지 <strong>누르는 버튼 순서 그대로</strong>{' '}
          적어 두었습니다. 하나 끝낼 때마다 왼쪽 네모칸을 눌러 체크해 보세요!
        </p>

        {/* 진행률 바 */}
        <div className="mt-4 rounded-xl bg-[#FAF8F5] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-bold text-[#222222]">
              가입 체크 진행률{' '}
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
              🎉 고생하셨어요! 안산 손님과 완벽히 분리된 동탄 새 계정 세팅을 모두 마치셨습니다.
            </p>
          )}
        </div>
      </section>

      {/* 안산 손님 차단 핵심 3수칙 */}
      <section className="rounded-2xl border-2 border-[#F0CBC8] bg-[#FDF5F4] p-5">
        <div className="flex items-center gap-2 text-[#C85A53]">
          <AlertTriangle className="h-5 w-5 shrink-0" />
          <h3 className="text-base font-bold">가입 전 꼭 기억할 3가지 절대 금지</h3>
        </div>
        <div className="mt-3.5 grid gap-3 sm:grid-cols-3">
          {PRIVACY_RULES.map((rule) => (
            <div
              key={rule.title}
              className="rounded-xl border border-[#F3D7D5] bg-white p-3.5"
            >
              <h4 className="text-sm font-bold text-[#C85A53]">{rule.title}</h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#5C554F]">{rule.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7단계 스텝 카드 */}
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
                      isChecked
                        ? 'text-[#4A7C59] line-through decoration-[#4A7C59]/50'
                        : 'text-[#222222]'
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[#5C554F]">{step.summary}</p>

                  {/* 누르는 버튼 순서 시각화 */}
                  {step.tapPath && step.tapPath.length > 0 && (
                    <div className="mt-3 rounded-xl bg-[#F8F4EF] p-3">
                      <p className="mb-1.5 text-[11px] font-bold text-[#9A634C]">
                        👆 화면에서 누르는 순서
                      </p>
                      <div className="flex flex-wrap items-center gap-1.5">
                        {step.tapPath.map((label, idx) => (
                          <span key={idx} className="inline-flex items-center gap-1">
                            <span className="rounded-lg bg-white px-2.5 py-1 text-xs font-bold text-[#222222] ring-1 ring-[#E4D9CE]">
                              {label}
                            </span>
                            {idx < step.tapPath.length - 1 && (
                              <ChevronRight className="h-3.5 w-3.5 text-[#B87D64]" />
                            )}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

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

      {/* 6단계 프로필 소개글 바로 복사 카드 */}
      <CopyCard
        badge="6단계 바로 복사"
        title="동탄 새 매장 간판(프로필) 소개글 공식"
        tip="복사하기 누른 뒤 인스타 [프로필 편집 → 소개] 칸을 꾹 눌러 붙여넣고, 괄호 안만 고치세요."
        text={PROFILE_BIO_TEMPLATE}
        onCopied={onCopied}
      />
    </div>
  );
}
