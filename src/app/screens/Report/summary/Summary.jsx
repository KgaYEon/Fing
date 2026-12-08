// 종합 — 피그마 04_Report (500:3250)
// 나의 최근 기록 · 나의 서핑 패턴 · 이전 최대 기록
import RecentCard from './RecentCard.jsx';
import PatternSection from './PatternSection.jsx';
import BestList from './BestList.jsx';

export default function Summary() {
  return (
    <main className="report__main report__main--summary">
      <RecentCard />
      <PatternSection />
      <BestList />
    </main>
  );
}
