import { useState } from 'react';
import {
  Megaphone,
  MapPin,
  Ban,
  Users,
  CheckCircle2,
  XCircle,
  Calculator,
  Hash,
} from 'lucide-react';
import {
  TARGETING_GOLDEN_RULES,
  AD_GOAL_COMPARISON,
  META_EXCLUDE_STEPS,
  HASHTAG_SETS,
} from '../data/adStrategy';
import { CopyCard } from './CopyCard';

const DAILY_OPTIONS = [5000, 7000, 10000];
const DAY_OPTIONS = [3, 5, 7];

export function Tab4Ads({ onCopied }) {
  const [dailyBudget, setDailyBudget] = useState(5000);
  const [days, setDays] = useState(5);

  const totalBudget = dailyBudget * days;

  return (
    <div className="animate-fade-up space-y-6">
      {/* 섹션 인트로 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FDF1F0] px-3 py-1 text-xs font-bold text-[#C85A53]">
          <Megaphone className="h-3.5 w-3.5" />
          3단계 · 안산 제외 · 동탄 집중 광고
        </span>
        <h2 className="mt-2.5 text-xl font-bold text-[#222222]">
          종이 전단지 대신 “동탄 영상 광고” 돌리기
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          단골(팔로워)이 0명이어도 괜찮아요! 인스타 광고는 <strong>동탄 동네에만 뿌리는 스마트폰 전단지</strong>라고
          생각하시면 됩니다. 하루 5천~1만 원으로 <strong>안산은 쏙 빼고 동탄 30~55세 여성분께만</strong>{' '}
          우리 옷 영상을 보여드릴 수 있어요.
        </p>
      </section>

      {/* 황금 타겟팅 설정법 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5">
        <h3 className="text-lg font-bold text-[#222222]">
          🎯 안산은 피하고 동탄만 잡는 황금 타겟팅
        </h3>
        <div className="mt-4 space-y-3">
          {TARGETING_GOLDEN_RULES.map((rule) => {
            const isExclude = rule.status === 'exclude';
            const isInclude = rule.status === 'include';
            return (
              <div
                key={rule.label}
                className={`rounded-2xl border p-4 ${
                  isExclude
                    ? 'border-2 border-[#EABAB6] bg-[#FDF4F3]'
                    : isInclude
                    ? 'border-[#C6DFCD] bg-[#F2F8F4]'
                    : 'border-[#EAE2D9] bg-[#FAF8F5]'
                }`}
              >
                <div className="flex items-center gap-2">
                  {isExclude ? (
                    <Ban className="h-5 w-5 shrink-0 text-[#C85A53]" />
                  ) : isInclude ? (
                    <MapPin className="h-5 w-5 shrink-0 text-[#4A7C59]" />
                  ) : (
                    <Users className="h-5 w-5 shrink-0 text-[#B87D64]" />
                  )}
                  <span
                    className={`text-xs font-extrabold ${
                      isExclude
                        ? 'text-[#C85A53]'
                        : isInclude
                        ? 'text-[#4A7C59]'
                        : 'text-[#9A634C]'
                    }`}
                  >
                    {rule.label}
                  </span>
                </div>
                <p className="mt-1.5 text-base font-bold text-[#222222]">{rule.value}</p>
                <p className="mt-1 text-sm leading-relaxed text-[#5C554F]">{rule.desc}</p>
              </div>
            );
          })}
        </div>

        {/* 안산시 제외 상세 순서 */}
        <div className="mt-5 rounded-2xl bg-[#FAF8F5] p-4">
          <h4 className="text-sm font-bold text-[#222222]">
            🛡️ “안산시 제외” 설정하는 3단계 방법
          </h4>
          <ol className="mt-3 space-y-3">
            {META_EXCLUDE_STEPS.map((s) => (
              <li key={s.step} className="flex items-start gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#C85A53] text-xs font-bold text-white">
                  {s.step}
                </span>
                <div>
                  <p className="text-sm font-bold text-[#222222]">{s.title}</p>
                  <p className="mt-0.5 text-sm leading-relaxed text-[#5C554F]">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 광고 목표 선택 비교 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5">
        <h3 className="text-lg font-bold text-[#222222]">
          🧭 팔로워가 늘어나는 광고 목표 선택법
        </h3>
        <p className="mt-1 text-sm text-[#5C554F]">
          광고를 켤 때 “어떤 목표를 원하시나요?” 질문이 나오면 꼭 아래처럼 선택하세요.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#F0D0CD] bg-[#FDF3F2] p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#C85A53]">
              <XCircle className="h-4 w-4" />
              초반엔 비추천
            </div>
            <h4 className="mt-1.5 text-base font-bold text-[#222222]">
              {AD_GOAL_COMPARISON.wrong.title}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#5C554F]">
              {AD_GOAL_COMPARISON.wrong.desc}
            </p>
          </div>

          <div className="rounded-2xl border-2 border-[#4A7C59] bg-[#F1F8F3] p-4">
            <div className="flex items-center gap-1.5 text-xs font-bold text-[#4A7C59]">
              <CheckCircle2 className="h-4 w-4" />
              사장님 강력 추천!
            </div>
            <h4 className="mt-1.5 text-base font-bold text-[#222222]">
              {AD_GOAL_COMPARISON.right.title}
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-[#294030]">
              {AD_GOAL_COMPARISON.right.desc}
            </p>
          </div>
        </div>
      </section>

      {/* 소액 테스트 예산 공식 & 계산기 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5">
        <div className="flex items-center gap-2">
          <Calculator className="h-5 w-5 text-[#B87D64]" />
          <h3 className="text-lg font-bold text-[#222222]">
            소액 테스트 예산 공식 (손해 없는 시작법)
          </h3>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          처음부터 큰돈 쓰지 마세요! 반응 좋은 릴스 1개에{' '}
          <strong>하루 5,000원~10,000원씩 3~5일만</strong> 돌려 보고, 팔로워와 문의가 잘
          늘면 기간을 연장하고 아니면 다른 옷 영상으로 교체하시면 됩니다.
        </p>

        {/* 인터랙티브 소액 예산 계산기 */}
        <div className="mt-4 rounded-2xl border border-[#EFE3DA] bg-[#FAF8F5] p-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <span className="text-xs font-bold text-[#7A716A]">하루 광고비 선택</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {DAILY_OPTIONS.map((amt) => (
                  <button
                    key={amt}
                    type="button"
                    onClick={() => setDailyBudget(amt)}
                    className={`cursor-pointer rounded-xl py-2.5 text-sm font-bold transition-all ${
                      dailyBudget === amt
                        ? 'bg-[#B87D64] text-white shadow-xs'
                        : 'bg-white text-[#5C554F] ring-1 ring-[#E2D8CE] hover:bg-[#F3ECE4]'
                    }`}
                  >
                    {(amt / 1000).toLocaleString()}천원
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="text-xs font-bold text-[#7A716A]">테스트 기간 선택</span>
              <div className="mt-2 grid grid-cols-3 gap-2">
                {DAY_OPTIONS.map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDays(d)}
                    className={`cursor-pointer rounded-xl py-2.5 text-sm font-bold transition-all ${
                      days === d
                        ? 'bg-[#B87D64] text-white shadow-xs'
                        : 'bg-white text-[#5C554F] ring-1 ring-[#E2D8CE] hover:bg-[#F3ECE4]'
                    }`}
                  >
                    {d}일
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white px-4 py-3.5 ring-1 ring-[#EAE2D9]">
            <span className="text-sm font-semibold text-[#5C554F]">
              이번 릴스 1개 테스트 총 예상 비용
            </span>
            <span className="text-xl font-extrabold text-[#B87D64]">
              {totalBudget.toLocaleString()}원
            </span>
          </div>
          <p className="mt-2.5 text-xs text-[#5C554F]">
            💡 한 달 기준 릴스 3~4개를 이 방식으로 테스트하시면 월 15~30만 원 안에서 동탄
            효자 영상을 안전하게 찾으실 수 있어요. (부가세 10% 별도 청구될 수 있음)
          </p>
        </div>
      </section>

      {/* 동탄 전용 해시태그 복사 카드 */}
      <section className="space-y-3.5">
        <div className="flex items-center gap-2 px-1">
          <Hash className="h-5 w-5 text-[#B87D64]" />
          <h3 className="text-lg font-bold text-[#222222]">
            동탄 전용 해시태그 묶음 (원클릭 복사)
          </h3>
        </div>
        {HASHTAG_SETS.map((set) => (
          <CopyCard
            key={set.id}
            badge={set.badge}
            title={set.title}
            tip={set.note}
            text={set.tags}
            onCopied={onCopied}
          />
        ))}
      </section>
    </div>
  );
}
