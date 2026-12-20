import { useState } from 'react';
import {
  BookOpen,
  Home,
  Search,
  PlusSquare,
  Clapperboard,
  UserCircle2,
  Heart,
  Send,
  CheckCircle2,
  XCircle,
  Sparkles,
} from 'lucide-react';
import {
  BEGINNER_GLOSSARY,
  SCREEN_BUTTONS,
  TOP_RIGHT_BUTTONS,
  BASICS_QUIZ,
} from '../data/basics';

const ICON_MAP = {
  home: Home,
  search: Search,
  plus: PlusSquare,
  reels: Clapperboard,
  profile: UserCircle2,
};

export function Tab1Basics({ basicsQuizAnswers, onAnswerBasicsQuiz }) {
  const [selectedBtnKey, setSelectedBtnKey] = useState('plus');

  const selectedBtn =
    SCREEN_BUTTONS.find((b) => b.key === selectedBtnKey) || SCREEN_BUTTONS[2];

  const correctCount = BASICS_QUIZ.filter(
    (q) => basicsQuizAnswers[q.id] === q.correct
  ).length;

  return (
    <div className="animate-fade-up space-y-6">
      {/* 환영 인트로 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F6EBE5] px-3 py-1 text-xs font-bold text-[#9A634C]">
          <BookOpen className="h-3.5 w-3.5" />
          0단계 · 완전 처음인 분을 위한 기초
        </span>
        <h2 className="mt-2.5 text-xl font-bold text-[#222222]">
          인스타 왕기초: 이것만 알면 끝!
        </h2>
        <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
          팔로우가 뭔지, 팔로워가 뭔지 몰라도 전혀 걱정하지 마세요! 어려운 영어 말 없이
          <strong> 우리 동네 옷가게 장사 비유</strong>로 딱 3분 만에 이해하실 수 있게
          정리했습니다. 천천히 위에서 아래로 읽어 보신 뒤 다음 탭(가입)으로 넘어가시면 됩니다.
        </p>
      </section>

      {/* 팔로우 vs 팔로워 핵심 비교 + 필수 용어 8개 */}
      <section className="space-y-3.5">
        <h3 className="px-1 text-lg font-bold text-[#222222]">
          📖 생초보 필수 용어 8가지 (가장 쉬운 설명)
        </h3>

        {BEGINNER_GLOSSARY.map((item) => {
          if (item.highlight) {
            return (
              <article
                key={item.id}
                className="rounded-2xl border-2 border-[#B87D64] bg-white p-5 shadow-[0_2px_14px_rgba(184,125,100,0.09)]"
              >
                <div className="flex items-center gap-2">
                  <span className="text-xl">{item.emoji}</span>
                  <h4 className="text-lg font-bold text-[#222222]">{item.term}</h4>
                </div>
                <p className="mt-1 text-sm font-semibold text-[#9A634C]">
                  {item.plainTitle}
                </p>

                <div className="mt-3.5 grid gap-3 sm:grid-cols-2">
                  {item.pairs.map((pair) => (
                    <div
                      key={pair.label}
                      className="rounded-xl p-4"
                      style={{ backgroundColor: pair.bg }}
                    >
                      <p
                        className="text-sm font-extrabold"
                        style={{ color: pair.color }}
                      >
                        {pair.label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#2D2926]">
                        {pair.desc}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-3.5 rounded-xl bg-[#222222] px-4 py-3 text-sm font-semibold text-white">
                  💡 {item.remember}
                </div>
              </article>
            );
          }

          return (
            <article
              key={item.id}
              className="rounded-2xl border border-[#EAE2D9] bg-white p-4 shadow-[0_2px_10px_rgba(34,34,34,0.02)]"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#FAF8F5] text-xl ring-1 ring-[#EFE8DF]">
                  {item.emoji}
                </span>
                <div className="min-w-0 flex-1">
                  <h4 className="text-base font-bold text-[#222222]">{item.term}</h4>
                  <p className="mt-0.5 text-sm font-bold text-[#B87D64]">
                    = {item.plainTitle}
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#5C554F]">
                    {item.desc}
                  </p>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* 인스타 화면 버튼 지도 (직접 눌러보는 미니 폰 모형) */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-[#B87D64]" />
          <h3 className="text-lg font-bold text-[#222222]">
            📱 인스타 켜면 보이는 버튼 위치 (눌러보세요!)
          </h3>
        </div>
        <p className="mt-1 text-sm text-[#5C554F]">
          아래 휴대폰 모형에서 <strong>맨 아래 5개 버튼</strong>을 직접 눌러 보시면 무슨
          기능인지 바로 나옵니다.
        </p>

        {/* 미니 인스타그램 폰 모형 */}
        <div className="mx-auto mt-4 max-w-sm overflow-hidden rounded-[28px] border-4 border-[#2B2623] bg-white shadow-md">
          {/* 상단 바 */}
          <div className="flex items-center justify-between border-b border-[#EFEAE4] px-4 py-2.5">
            <span className="text-sm font-extrabold tracking-tight text-[#222222]">
              Instagram
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-flex items-center gap-1 rounded-full bg-[#FDF1F0] px-2 py-0.5 text-[11px] font-bold text-[#C85A53]">
                <Heart className="h-3.5 w-3.5 fill-[#C85A53]" /> 알림
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#F6EBE5] px-2 py-0.5 text-[11px] font-bold text-[#9A634C]">
                <Send className="h-3.5 w-3.5" /> DM쪽지
              </span>
            </div>
          </div>

          {/* 프로필 미리보기 */}
          <div className="bg-[#FAF8F5] px-4 py-3.5">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#B87D64] text-xs font-bold text-white">
                매장사진
              </div>
              <div className="grid flex-1 grid-cols-3 text-center">
                <div>
                  <p className="text-sm font-extrabold text-[#222222]">9</p>
                  <p className="text-[11px] text-[#5C554F]">게시물</p>
                </div>
                <div className="rounded-lg bg-[#EAF3ED] py-0.5 ring-1 ring-[#4A7C59]/40">
                  <p className="text-sm font-extrabold text-[#4A7C59]">128</p>
                  <p className="text-[11px] font-bold text-[#4A7C59]">팔로워(손님)</p>
                </div>
                <div>
                  <p className="text-sm font-extrabold text-[#222222]">15</p>
                  <p className="text-[11px] text-[#5C554F]">팔로우</p>
                </div>
              </div>
            </div>
            <p className="mt-2 text-xs font-bold text-[#222222]">
              동탄 여성복 | 새매장명{' '}
              <span className="font-normal text-[#7A716A]">← 여기가 프로필(간판)</span>
            </p>

            {/* 3칸 미니 진열장(피드) */}
            <div className="mt-2.5 grid grid-cols-3 gap-1.5">
              {['옷 사진 1', '옷 사진 2', '15초 영상'].map((label) => (
                <div
                  key={label}
                  className="flex aspect-square items-center justify-center rounded-lg bg-[#EFE7DE] text-[11px] font-semibold text-[#7A6A5C]"
                >
                  {label}
                </div>
              ))}
            </div>
            <p className="mt-1.5 text-center text-[11px] font-medium text-[#7A716A]">
              ▲ 네모 3칸씩 쌓이는 여기가 “피드(옷 진열장)”예요
            </p>
          </div>

          {/* 하단 5개 버튼 (클릭 가능) */}
          <div className="grid grid-cols-5 border-t border-[#E8E0D7] bg-white py-2">
            {SCREEN_BUTTONS.map((btn) => {
              const Icon = ICON_MAP[btn.iconName];
              const isSelected = btn.key === selectedBtnKey;
              return (
                <button
                  key={btn.key}
                  type="button"
                  onClick={() => setSelectedBtnKey(btn.key)}
                  className={`flex cursor-pointer flex-col items-center justify-center gap-0.5 py-1 transition-all ${
                    isSelected
                      ? 'scale-105 text-[#B87D64]'
                      : 'text-[#8C837B] hover:text-[#222222]'
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                      isSelected ? 'bg-[#FAF1EC] ring-2 ring-[#B87D64]' : ''
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 선택된 하단 버튼 설명 박스 */}
        <div className="mt-4 rounded-xl border-2 border-[#B87D64] bg-[#FDF9F6] p-4">
          <p className="text-sm font-extrabold text-[#9A634C]">{selectedBtn.name}</p>
          <p className="mt-1 text-sm leading-relaxed text-[#222222]">{selectedBtn.desc}</p>
        </div>

        {/* 오른쪽 위 2개 버튼 안내 */}
        <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
          {TOP_RIGHT_BUTTONS.map((topBtn) => (
            <div
              key={topBtn.name}
              className="rounded-xl border border-[#EFE8DF] bg-[#FAF8F5] p-3.5"
            >
              <p className="text-sm font-bold text-[#222222]">{topBtn.name}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#5C554F]">{topBtn.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 초간단 OX 확인 퀴즈 3문제 */}
      <section className="rounded-2xl border border-[#EAE2D9] bg-white p-5 shadow-[0_2px_12px_rgba(34,34,34,0.03)]">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg font-bold text-[#222222]">
            🎯 10초 왕기초 확인 퀴즈 (3문제)
          </h3>
          <span className="rounded-full bg-[#EAF3ED] px-3 py-1 text-xs font-bold text-[#4A7C59]">
            {correctCount} / {BASICS_QUIZ.length} 정답
          </span>
        </div>
        <p className="mt-1 text-sm text-[#5C554F]">
          방금 읽으신 내용을 가볍게 눌러서 확인해 보세요. 틀려도 바로 알려드려요!
        </p>

        <div className="mt-4 space-y-4">
          {BASICS_QUIZ.map((q) => {
            const chosen = basicsQuizAnswers[q.id];
            const isCorrect = chosen === q.correct;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-[#EFE8DF] bg-[#FAF8F5] p-4"
              >
                <p className="text-sm font-bold text-[#222222]">{q.question}</p>
                <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                  {q.options.map((opt) => {
                    const isThisChosen = chosen === opt.id;
                    const isThisCorrect = opt.id === q.correct;
                    let btnStyle =
                      'border-[#E2D8CE] bg-white text-[#222222] hover:border-[#B87D64]';
                    if (isThisChosen && isThisCorrect) {
                      btnStyle = 'border-[#4A7C59] bg-[#4A7C59] text-white';
                    } else if (isThisChosen && !isThisCorrect) {
                      btnStyle = 'border-[#C85A53] bg-[#FDF1F0] text-[#C85A53]';
                    }

                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onAnswerBasicsQuiz(q.id, opt.id)}
                        className={`cursor-pointer rounded-xl border-2 px-3 py-3 text-sm font-bold transition-all active:scale-95 ${btnStyle}`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <div
                    className={`mt-3 flex items-start gap-2 rounded-xl px-3.5 py-2.5 text-sm ${
                      isCorrect
                        ? 'bg-[#EAF3ED] text-[#284D33]'
                        : 'bg-[#FDF1F0] text-[#9E3933]'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#4A7C59]" />
                    ) : (
                      <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C85A53]" />
                    )}
                    <span>
                      {isCorrect
                        ? q.explanation
                        : `조금 아까워요! 다시 반대쪽 버튼을 눌러 보세요.`}
                    </span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {correctCount === BASICS_QUIZ.length && (
          <div className="mt-4 rounded-xl bg-[#4A7C59] px-4 py-3.5 text-center text-sm font-bold text-white">
            🎉 완벽합니다! 이제 인스타 왕기초 졸업! 아래 버튼으로 [2. 비공개 가입]을 시작해 보세요.
          </div>
        )}
      </section>
    </div>
  );
}
