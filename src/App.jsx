import { useEffect, useState, useCallback, useRef } from 'react';
import {
  ShieldCheck,
  Palette,
  Camera,
  Megaphone,
  FileText,
  CheckSquare,
  ArrowRight,
} from 'lucide-react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Toast } from './components/Toast';
import { Tab1Account } from './components/Tab1Account';
import { Tab2Concept } from './components/Tab2Concept';
import { Tab3Shooting } from './components/Tab3Shooting';
import { Tab4Ads } from './components/Tab4Ads';
import { Tab5Templates } from './components/Tab5Templates';
import { Tab6RoadmapFaq } from './components/Tab6RoadmapFaq';

const TABS = [
  { id: 'account', mobileLabel: '1.개설', desktopLabel: '1. 비공개 개설', icon: ShieldCheck },
  { id: 'concept', mobileLabel: '2.컨셉', desktopLabel: '2. 매장 컨셉', icon: Palette },
  { id: 'shooting', mobileLabel: '3.촬영', desktopLabel: '3. 촬영 공식', icon: Camera },
  { id: 'ads', mobileLabel: '4.광고', desktopLabel: '4. 동탄 광고', icon: Megaphone },
  { id: 'templates', mobileLabel: '5.복사', desktopLabel: '5. 대본·DM', icon: FileText },
  { id: 'roadmap', mobileLabel: '6.로드맵', desktopLabel: '6. 4주·Q&A', icon: CheckSquare },
];

export default function App() {
  const [activeTab, setActiveTab] = useLocalStorage('dongtan_active_tab', 'account');
  const [largeText, setLargeText] = useLocalStorage('dongtan_large_text', false);
  const [accountChecked, setAccountChecked] = useLocalStorage('dongtan_account_steps', {});
  const [quizAnswers, setQuizAnswers] = useLocalStorage('dongtan_concept_quiz', {});
  const [selectedConcept, setSelectedConcept] = useLocalStorage('dongtan_selected_concept', null);
  const [roadmapChecked, setRoadmapChecked] = useLocalStorage('dongtan_roadmap_steps', {});

  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  // 글자 크게 보기 설정을 html 루트에 반영
  useEffect(() => {
    document.documentElement.classList.toggle('large-text', Boolean(largeText));
  }, [largeText]);

  const showToast = useCallback((msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 2400);
  }, []);

  const handleSelectTab = (tabId) => {
    setActiveTab(tabId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleAccountStep = (stepId) => {
    setAccountChecked((prev) => ({ ...prev, [stepId]: !prev[stepId] }));
  };

  const handleResetAccountSteps = () => {
    setAccountChecked({});
    showToast('개설 체크리스트를 처음 상태로 초기화했습니다.');
  };

  const handleSelectQuizAnswer = (questionId, value) => {
    setQuizAnswers((prev) => ({ ...prev, [questionId]: value }));
    // 자가 진단 선택 시 수동 오버라이드는 비워 추천 결과가 바로 보이도록 함
    setSelectedConcept(null);
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setSelectedConcept(null);
    showToast('자가 진단 선택을 초기화했습니다.');
  };

  const handleToggleRoadmapItem = (itemId) => {
    setRoadmapChecked((prev) => ({ ...prev, [itemId]: !prev[itemId] }));
  };

  const handleResetRoadmap = () => {
    setRoadmapChecked({});
    showToast('4주 체크리스트를 초기화했습니다.');
  };

  const currentIdx = TABS.findIndex((t) => t.id === activeTab);
  const nextTab = currentIdx >= 0 && currentIdx < TABS.length - 1 ? TABS[currentIdx + 1] : null;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-[#222222]">
      <Header
        tabs={TABS}
        activeTab={activeTab}
        onSelectTab={handleSelectTab}
        largeText={largeText}
        onToggleLargeText={() => setLargeText((prev) => !prev)}
      />

      <main className="mx-auto max-w-3xl px-4 pt-5 pb-28 md:pb-14">
        {activeTab === 'account' && (
          <Tab1Account
            checkedSteps={accountChecked}
            onToggleStep={handleToggleAccountStep}
            onResetSteps={handleResetAccountSteps}
            onCopied={showToast}
          />
        )}
        {activeTab === 'concept' && (
          <Tab2Concept
            quizAnswers={quizAnswers}
            onSelectAnswer={handleSelectQuizAnswer}
            onResetQuiz={handleResetQuiz}
            selectedConcept={selectedConcept}
            onSelectConcept={(id) => {
              setSelectedConcept(id);
              showToast(`컨셉 ${id}를 우리 매장 컨셉으로 저장했어요!`);
            }}
          />
        )}
        {activeTab === 'shooting' && <Tab3Shooting />}
        {activeTab === 'ads' && <Tab4Ads onCopied={showToast} />}
        {activeTab === 'templates' && <Tab5Templates onCopied={showToast} />}
        {activeTab === 'roadmap' && (
          <Tab6RoadmapFaq
            checkedItems={roadmapChecked}
            onToggleItem={handleToggleRoadmapItem}
            onResetRoadmap={handleResetRoadmap}
          />
        )}

        {/* 다음 단계로 자연스럽게 넘어가기 버튼 */}
        {nextTab && (
          <div className="mt-8">
            <button
              type="button"
              onClick={() => handleSelectTab(nextTab.id)}
              className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-[#E5D7CA] bg-white px-5 py-4 text-left shadow-xs transition-all hover:border-[#B87D64] hover:bg-[#FDF9F6] active:scale-[0.99]"
            >
              <div>
                <span className="text-xs font-semibold text-[#9A634C]">다음 가이드 보기</span>
                <p className="text-base font-bold text-[#222222]">{nextTab.desktopLabel}</p>
              </div>
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#B87D64] text-white">
                <ArrowRight className="h-5 w-5" />
              </span>
            </button>
          </div>
        )}

        <footer className="mt-10 border-t border-[#EAE2D9] pt-5 text-center text-xs leading-relaxed text-[#8C837B]">
          <p>동탄 3050 여성복 매장 사장님의 새로운 시작을 응원합니다 ✨</p>
          <p className="mt-1">체크리스트와 컨셉 선택은 현재 스마트폰 브라우저에 자동 저장됩니다.</p>
        </footer>
      </main>

      <BottomNav tabs={TABS} activeTab={activeTab} onSelectTab={handleSelectTab} />
      <Toast message={toastMessage} />
    </div>
  );
}
