import { Camera, Clapperboard, CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import {
  PREP_CHECKLIST,
  PHOTOZONE_TIPS,
  OX_COMPARISONS,
  REELS_FORMULA,
} from '../data/shootingGuide';

export function Tab3Shooting() {
  return (
    <div className="animate-fade-up space-y-6">
      {/* 섹션 인트로 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EBE5] px-3 py-1 text-xs font-bold text-[#9A634C]">
          <Camera className="h-3.5 w-3.5" />
          스마트폰 실전 촬영 공식
        </span>
        <h2 className="mt-2.5 text-xl font-bold text-[#222222]">
          핸드폰 사진 &amp; 광고용 영상(릴스) 노하우
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          비싼 카메라나 조명 장비는 필요 없어요. 지금 쓰시는 스마트폰으로 옷이 가장 날씬하고
          고급스럽게 나오는 구도와, 클릭이 잘 나오는 10~15초 영상 공식을 알려드릴게요.
        </p>
      </section>

      {/* 촬영 전 10초 준비 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5">
        <h3 className="text-lg font-bold text-[#222222]">
          ⏱️ 촬영 전 딱 10초 준비 3가지
        </h3>
        <div className="mt-4 space-y-3">
          {PREP_CHECKLIST.map((item) => (
            <div
              key={item.step}
              className="flex items-start gap-3.5 rounded-xl bg-[#FAF8F5] p-4"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B87D64] text-sm font-bold text-white">
                {item.step}
              </span>
              <div className="min-w-0 flex-1">
                <h4 className="text-base font-bold text-[#222222]">{item.title}</h4>
                <p className="mt-1 text-sm leading-relaxed whitespace-pre-line text-[#5C554F]">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 전용 포토존 + 날씬해 보이는 황금 구도 시각 가이드 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5">
        <h3 className="text-lg font-bold text-[#222222]">
          📐 다리가 길고 날씬해 보이는 황금 구도
        </h3>
        <p className="mt-1 text-sm text-[#5C554F]">
          아래 휴대폰 화면 그림처럼 <strong>발끝을 맨 아래 선에 딱 맞추고</strong>, 카메라는{' '}
          <strong>배꼽 높이</strong>로 낮춰 보세요. 보정 없이도 키가 5cm 커 보입니다!
        </p>

        {/* 직관적인 스마트폰 9격자 구도 도해 */}
        <div className="mt-4 grid items-center gap-5 sm:grid-cols-2">
          <div className="mx-auto w-56 rounded-[28px] border-4 border-[#2D2926] bg-[#FAF8F5] p-2.5 shadow-md">
            <div className="relative aspect-[9/14] w-full overflow-hidden rounded-[18px] bg-[#EFE8DF]">
              {/* 9격자 안내선 */}
              <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
                {Array.from({ length: 9 }).map((_, idx) => (
                  <div key={idx} className="border border-white/60" />
                ))}
              </div>

              {/* 상단 여백 안내 */}
              <div className="absolute inset-x-2 top-2.5 rounded-lg bg-white/90 px-2 py-1 text-center text-[11px] font-bold text-[#9A634C]">
                ⬆ 머리 위 여백 넉넉히
              </div>

              {/* 실루엣 아이콘 */}
              <div className="absolute inset-x-0 bottom-4 flex flex-col items-center">
                {/* 목 아래(얼굴 비공개) 점선 표시 */}
                <div className="mb-1 rounded-full border border-dashed border-[#B87D64] bg-white/80 px-2 py-0.5 text-[10px] font-bold text-[#9A634C]">
                  턱 아래 or 폰으로 가림
                </div>
                <div className="h-16 w-14 rounded-t-2xl bg-[#B87D64]/80" />
                <div className="flex gap-1.5">
                  <div className="h-20 w-5 rounded-b-lg bg-[#5C554F]/85" />
                  <div className="h-20 w-5 rounded-b-lg bg-[#5C554F]/85" />
                </div>
              </div>

              {/* 배꼽 높이 카메라 선 */}
              <div className="absolute inset-x-0 top-[54%] flex items-center">
                <div className="h-[2px] flex-1 border-t-2 border-dashed border-[#C85A53]" />
                <span className="rounded-full bg-[#C85A53] px-2 py-0.5 text-[10px] font-bold text-white shadow-xs">
                  📷 카메라 = 배꼽 높이
                </span>
                <div className="h-[2px] flex-1 border-t-2 border-dashed border-[#C85A53]" />
              </div>

              {/* 하단 발끝 선 */}
              <div className="absolute inset-x-2 bottom-1.5 rounded-md bg-[#4A7C59] px-2 py-0.5 text-center text-[10px] font-bold text-white">
                ⬇ 발끝은 화면 맨 아래 선에 딱!
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="rounded-xl bg-[#FAF8F5] p-4">
              <div className="flex items-center gap-1.5 text-sm font-bold text-[#B87D64]">
                <Sparkles className="h-4 w-4" />
                동탄 매장 1평 전용 포토존 만들기
              </div>
              <ul className="mt-2.5 space-y-2">
                {PHOTOZONE_TIPS.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[#222222]">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87D64]" />
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* O / X 실전 비교 카드 */}
      <section className="space-y-3">
        <h3 className="px-1 text-lg font-bold text-[#222222]">
          ⭕ 잘 팔리는 사진 vs ❌ 아쉬운 사진 (O / X 비교)
        </h3>
        <div className="grid gap-3.5">
          {OX_COMPARISONS.map((row) => (
            <article
              key={row.topic}
              className="rounded-2xl border border-[#EAE2D9] bg-white p-4 shadow-[0_2px_10px_rgba(34,34,34,0.03)]"
            >
              <span className="inline-block rounded-full bg-[#F3ECE4] px-3 py-0.5 text-xs font-bold text-[#5C554F]">
                {row.topic}
              </span>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-xl bg-[#FDF2F1] p-3.5">
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#C85A53]" />
                  <div>
                    <span className="text-xs font-bold text-[#C85A53]">피하세요 (X)</span>
                    <p className="mt-0.5 text-sm text-[#3F2A28]">{row.bad}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-xl bg-[#F0F7F2] p-3.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#4A7C59]" />
                  <div>
                    <span className="text-xs font-bold text-[#4A7C59]">이렇게 찍으세요 (O)</span>
                    <p className="mt-0.5 text-sm text-[#23382A]">{row.good}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 광고 효율 높은 10~15초 릴스 3단 공식 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <div className="flex items-center gap-2">
          <Clapperboard className="h-5 w-5 text-[#B87D64]" />
          <h3 className="text-lg font-bold text-[#222222]">
            광고 클릭 잘 나오는 10~15초 릴스 3단 공식
          </h3>
        </div>
        <p className="mt-1.5 text-sm text-[#5C554F]">
          영상이 길면 중간에 다 넘겨 버립니다. 딱 <strong>10~15초</strong> 안에 아래 3단계
          순서대로만 찍으시면 동탄 손님들이 끝까지 보고 팔로우합니다.
        </p>

        <div className="mt-4 space-y-3.5">
          {REELS_FORMULA.map((step, idx) => (
            <div
              key={step.time}
              className="rounded-2xl border border-[#EFE8DF] p-4"
              style={{ backgroundColor: step.bgColor }}
            >
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="rounded-full px-3 py-1 text-xs font-extrabold text-white"
                  style={{ backgroundColor: step.color }}
                >
                  {idx + 1}단계 · {step.time}
                </span>
                <h4 className="text-base font-bold text-[#222222]">{step.phase}</h4>
              </div>
              <p className="mt-2 text-sm font-semibold text-[#3D3631]">{step.goal}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A433E]">{step.action}</p>
              <div className="mt-2.5 rounded-xl bg-white/90 px-3.5 py-2.5 text-sm font-medium text-[#222222]">
                {step.example}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
