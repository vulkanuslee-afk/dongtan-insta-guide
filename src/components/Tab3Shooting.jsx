import { useState } from 'react';
import {
  Camera,
  Clapperboard,
  CheckCircle2,
  XCircle,
  Sparkles,
  Upload,
} from 'lucide-react';
import {
  PREP_CHECKLIST,
  PHOTOZONE_TIPS,
  OX_COMPARISONS,
  REELS_FORMULA,
  FIRST_UPLOAD_STEPS,
} from '../data/shootingGuide';
import { Tab2Concept } from './Tab2Concept';

const SUB_SECTIONS = [
  { id: 'shoot', label: '① 사진·영상 찍기' },
  { id: 'upload', label: '② 첫 글 올리기' },
  { id: 'concept', label: '③ 매장 컨셉 정하기' },
];

export function Tab3Shooting({
  quizAnswers,
  onSelectAnswer,
  onResetQuiz,
  selectedConcept,
  onSelectConcept,
}) {
  const [subTab, setSubTab] = useState('shoot');

  return (
    <div className="animate-fade-up space-y-5">
      {/* 상단 3단계 미니 스위치 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EBE5] px-3 py-1 text-xs font-bold text-[#9A634C]">
          <Camera className="h-3.5 w-3.5" />
          2단계 · 촬영 · 업로드 · 컨셉
        </span>
        <h2 className="mt-2.5 text-xl font-bold text-[#222222]">
          핸드폰 촬영 &amp; 첫 게시물 올리기
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          사장님이 직접 옷을 안 입어도, 마네킹·옷걸이·손 클로즈업만으로 충분히 예쁘게 찍고
          올리실 수 있어요. 아래 3개 버튼을 순서대로 눌러 보세요.
        </p>

        <div className="mt-4 grid grid-cols-3 gap-2">
          {SUB_SECTIONS.map((s) => {
            const active = subTab === s.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSubTab(s.id)}
                className={`cursor-pointer rounded-xl px-2 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                  active
                    ? 'bg-[#B87D64] text-white shadow-xs'
                    : 'bg-[#FAF8F5] text-[#5C554F] ring-1 ring-[#E2D8CE] hover:bg-[#F3ECE4]'
                }`}
              >
                {s.label}
              </button>
            );
          })}
        </div>
      </section>

      {subTab === 'concept' && (
        <Tab2Concept
          quizAnswers={quizAnswers}
          onSelectAnswer={onSelectAnswer}
          onResetQuiz={onResetQuiz}
          selectedConcept={selectedConcept}
          onSelectConcept={onSelectConcept}
        />
      )}

      {subTab === 'upload' && (
        <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
          <div className="flex items-center gap-2">
            <Upload className="h-5 w-5 text-[#B87D64]" />
            <h3 className="text-lg font-bold text-[#222222]">
              📲 첫 사진·영상 올리는 5단계 버튼 순서
            </h3>
          </div>
          <p className="mt-1 text-sm text-[#5C554F]">
            사진을 찍어 두셨다면 이제 인스타 진열장(피드)에 올려 볼 차례입니다. 아래 순서대로
            한 번만 올려 보시면 다음부턴 1분이면 끝나요!
          </p>

          <ol className="mt-4 space-y-3.5">
            {FIRST_UPLOAD_STEPS.map((item) => (
              <li
                key={item.step}
                className="flex items-start gap-3.5 rounded-2xl border border-[#EFE8DF] bg-[#FAF8F5] p-4"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#B87D64] text-sm font-extrabold text-white">
                  {item.step}
                </span>
                <div>
                  <h4 className="text-base font-bold text-[#222222]">{item.title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-[#5C554F]">{item.desc}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-4 rounded-xl bg-[#EAF3ED] px-4 py-3.5 text-sm font-semibold text-[#284D33]">
            💡 Tip: 광고를 시작하기 전에 이 방법으로 옷 사진 4장 + 짧은 영상 2개(총 6개)를
            먼저 올려두세요!
          </div>
        </section>
      )}

      {subTab === 'shoot' && (
        <div className="space-y-6">
          {/* 촬영 전 10초 준비 */}
          <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5">
            <h3 className="text-lg font-bold text-[#222222]">
              ⏱️ 찍기 전 딱 10초 준비 3가지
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
              📐 옷 핏이 길고 날씬해 보이는 황금 구도
            </h3>
            <p className="mt-1 text-sm text-[#5C554F]">
              마네킹이든 착샷이든 아래 그림처럼 <strong>밑단을 맨 아래 선에 맞추고</strong>,
              핸드폰은 <strong>배꼽 높이</strong>로 낮춰 찍으세요. 보정 없이도 옷 핏이 확
              살아납니다!
            </p>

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
                    ⬆ 위쪽 여백 넉넉히
                  </div>

                  {/* 실루엣 아이콘 */}
                  <div className="absolute inset-x-0 bottom-4 flex flex-col items-center">
                    <div className="mb-1 rounded-full border border-dashed border-[#B87D64] bg-white/85 px-2 py-0.5 text-[10px] font-bold text-[#9A634C]">
                      마네킹 or 턱 아래만!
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
                      📷 폰 = 배꼽 높이
                    </span>
                    <div className="h-[2px] flex-1 border-t-2 border-dashed border-[#C85A53]" />
                  </div>

                  {/* 하단 발끝 선 */}
                  <div className="absolute inset-x-2 bottom-1.5 rounded-md bg-[#4A7C59] px-2 py-0.5 text-center text-[10px] font-bold text-white">
                    ⬇ 옷/발끝은 맨 아래 선에 딱!
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <div className="rounded-xl bg-[#FAF8F5] p-4">
                  <div className="flex items-center gap-1.5 text-sm font-bold text-[#B87D64]">
                    <Sparkles className="h-4 w-4" />
                    동탄 매장 1평 전용 촬영 자리 만들기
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
              ⭕ 옷이 비싸 보이는 사진 vs ❌ 아쉬운 사진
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
                        <span className="text-xs font-bold text-[#4A7C59]">
                          이렇게 찍으세요 (O)
                        </span>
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
                광고 잘 먹히는 10~15초 짧은 영상(릴스) 3단 공식
              </h3>
            </div>
            <p className="mt-1.5 text-sm text-[#5C554F]">
              영상이 길면 다 넘겨 버려요. 딱 <strong>10~15초</strong> 안에 아래 3단계 순서로
              찍으시면 동탄 손님들이 끝까지 보고 단골 찜(팔로우)을 누릅니다.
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
      )}
    </div>
  );
}
