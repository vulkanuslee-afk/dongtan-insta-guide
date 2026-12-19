import { Palette, Sparkles, EyeOff, CheckCircle2, RotateCcw } from 'lucide-react';
import {
  QUIZ_QUESTIONS,
  CONCEPTS,
  FACELESS_TIPS,
  FEED_UNITY_TIPS,
} from '../data/concepts';

export function Tab2Concept({
  quizAnswers,
  onSelectAnswer,
  onResetQuiz,
  selectedConcept,
  onSelectConcept,
}) {
  const answeredCount = Object.keys(quizAnswers).length;
  const isQuizComplete = answeredCount === QUIZ_QUESTIONS.length;

  // 자가 진단 점수 계산
  const getRecommendedConceptId = () => {
    if (!isQuizComplete) return null;
    const counts = { A: 0, B: 0, C: 0 };
    Object.values(quizAnswers).forEach((val) => {
      if (counts[val] !== undefined) counts[val] += 1;
    });
    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    // 동점일 경우 1번 문항(주력 고객층) 기준
    if (sorted[0][1] === sorted[1][1]) {
      return quizAnswers.age || 'A';
    }
    return sorted[0][0];
  };

  const recommendedId = getRecommendedConceptId();
  const activeConceptId = selectedConcept || recommendedId;
  const activeConcept = CONCEPTS.find((c) => c.id === activeConceptId);

  return (
    <div className="animate-fade-up space-y-6">
      {/* 섹션 헤더 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EBE5] px-3 py-1 text-xs font-bold text-[#9A634C]">
          <Palette className="h-3.5 w-3.5" />
          동탄 3050 맞춤 브랜딩
        </span>
        <h2 className="mt-2.5 text-xl font-bold text-[#222222]">
          우리 매장 컨셉 &amp; 얼굴 없는 브랜딩
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          사장님 얼굴을 공개하지 않아도, 피드 분위기만 하나로 잘 잡아두면 동탄 고객님들이
          “여기 옷 예쁜 집이다!” 하고 먼저 팔로우합니다. 간단한 자가 진단으로 우리 매장에
          딱 맞는 컨셉을 골라 보세요.
        </p>
      </section>

      {/* 인터랙티브 자가 진단 카드 */}
      <section className="rounded-2xl border border-[#E5D8CC] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#B87D64]" />
            <h3 className="text-lg font-bold text-[#222222]">
              30초 우리 매장 컨셉 자가 진단
            </h3>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={onResetQuiz}
              className="flex cursor-pointer items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-[#7A716A] hover:bg-[#F3ECE4]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              다시 고르기
            </button>
          )}
        </div>
        <p className="mt-1 text-sm text-[#5C554F]">
          가장 가까운 항목을 3개만 눌러 주시면 추천 컨셉과 피드 전략이 바로 나옵니다.
        </p>

        <div className="mt-4 space-y-5">
          {QUIZ_QUESTIONS.map((q) => (
            <div key={q.id}>
              <p className="text-sm font-bold text-[#222222]">{q.question}</p>
              <div className="mt-2 grid gap-2">
                {q.options.map((opt) => {
                  const chosen = quizAnswers[q.id] === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => onSelectAnswer(q.id, opt.value)}
                      className={`flex cursor-pointer items-center justify-between gap-2 rounded-xl border px-4 py-3 text-left text-sm font-medium transition-all ${
                        chosen
                          ? 'border-[#B87D64] bg-[#FAF1EC] font-bold text-[#222222] ring-1 ring-[#B87D64]'
                          : 'border-[#EAE2D9] bg-[#FAF8F5] text-[#4A443F] hover:border-[#D5C3B5]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {chosen && (
                        <CheckCircle2 className="h-5 w-5 shrink-0 text-[#B87D64]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* 진단 결과 박스 */}
        {activeConcept && (
          <div className="mt-6 rounded-2xl border-2 border-[#B87D64] bg-[#FDF9F6] p-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#B87D64] px-3 py-1 text-xs font-bold text-white">
                {selectedConcept ? '사장님이 선택한 컨셉' : '진단 추천 컨셉'}
              </span>
              <span className="rounded-full bg-white px-2.5 py-0.5 text-xs font-semibold text-[#9A634C] ring-1 ring-[#E7D4C9]">
                {activeConcept.badge}
              </span>
            </div>

            <h4 className="mt-2.5 text-lg font-bold text-[#222222]">
              {activeConcept.name}
            </h4>
            <p className="mt-1 text-sm font-medium text-[#7B5A49]">
              {activeConcept.tagline}
            </p>

            {/* 추천 컬러 팔레트 */}
            <div className="mt-3.5 flex items-center gap-2">
              <span className="text-xs font-semibold text-[#5C554F]">추천 피드 색감:</span>
              <div className="flex items-center gap-1.5">
                {activeConcept.swatchColors.map((hex) => (
                  <span
                    key={hex}
                    title={hex}
                    className="h-6 w-6 rounded-full border border-[#D8CFC6] shadow-xs"
                    style={{ backgroundColor: hex }}
                  />
                ))}
              </div>
            </div>

            {/* 맞춤 피드 전략 */}
            <ul className="mt-4 space-y-2 border-t border-[#EFE3DA] pt-3.5">
              {activeConcept.feedStrategy.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-[#222222]">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#B87D64]" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 rounded-xl bg-white px-4 py-3 text-sm text-[#222222] ring-1 ring-[#EFE3DA]">
              <span className="font-bold text-[#B87D64]">추천 첫 자막 예시: </span>
              {activeConcept.sampleHook}
            </div>
          </div>
        )}
      </section>

      {/* 3가지 컨셉 직접 비교 & 선택 카드 */}
      <section className="space-y-3">
        <div className="px-1">
          <h3 className="text-lg font-bold text-[#222222]">
            동탄 3050 맞춤 3가지 컨셉 한눈에 보기
          </h3>
          <p className="text-sm text-[#5C554F]">
            카드를 누르면 내 매장 컨셉으로 저장해 두고 언제든 다시 보실 수 있어요.
          </p>
        </div>

        <div className="grid gap-3.5">
          {CONCEPTS.map((concept) => {
            const isSelected = activeConceptId === concept.id;
            return (
              <button
                key={concept.id}
                type="button"
                onClick={() => onSelectConcept(concept.id)}
                className={`w-full cursor-pointer rounded-2xl border p-5 text-left transition-all ${
                  isSelected
                    ? 'border-[#B87D64] bg-[#FDF9F6] ring-1 ring-[#B87D64]'
                    : 'border-[#EAE2D9] bg-white hover:border-[#D3B9AA]'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-[#F4EAE3] px-2.5 py-0.5 text-xs font-bold text-[#9A634C]">
                      {concept.badge}
                    </span>
                    <h4 className="mt-1.5 text-base font-bold text-[#222222]">
                      {concept.name}
                    </h4>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
                      isSelected
                        ? 'bg-[#4A7C59] text-white'
                        : 'bg-[#FAF8F5] text-[#7A716A]'
                    }`}
                  >
                    {isSelected ? '선택됨 ✓' : '선택하기'}
                  </span>
                </div>

                <p className="mt-1.5 text-sm text-[#5C554F]">{concept.tagline}</p>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {concept.keywords.map((kw) => (
                    <span
                      key={kw}
                      className="rounded-lg bg-[#FAF8F5] px-2.5 py-1 text-xs font-medium text-[#5C554F] ring-1 ring-[#EAE2D9]"
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 얼굴 비공개(신상 보호) 브랜딩 팁 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <div className="flex items-center gap-2">
          <EyeOff className="h-5 w-5 text-[#B87D64]" />
          <h3 className="text-lg font-bold text-[#222222]">
            얼굴 비공개(신상 보호)로도 신뢰 얻는 4가지 구도
          </h3>
        </div>
        <p className="mt-1.5 text-sm text-[#5C554F]">
          얼굴이 안 나와도 옷의 핏과 원단감만 잘 보여주면 손님들은 오히려 옷에 더 집중합니다.
          기존 안산 손님이 우연히 보더라도 부담이 훨씬 적어요.
        </p>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {FACELESS_TIPS.map((tip) => (
            <div
              key={tip.number}
              className="rounded-xl border border-[#EFE8DF] bg-[#FAF8F5] p-4"
            >
              <span className="text-xs font-extrabold tracking-wider text-[#B87D64]">
                TIP {tip.number}
              </span>
              <h4 className="mt-1 text-base font-bold text-[#222222]">{tip.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">{tip.desc}</p>
            </div>
          ))}
        </div>

        {/* 피드 통일감 팁 */}
        <div className="mt-5 rounded-xl bg-[#F6EFE8] p-4">
          <h4 className="text-sm font-bold text-[#222222]">
            ✨ 피드가 고급 부티크처럼 보이는 통일감 3원칙
          </h4>
          <ul className="mt-2.5 space-y-2">
            {FEED_UNITY_TIPS.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-[#3F3A36]">
                <span className="font-bold text-[#B87D64]">{i + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
