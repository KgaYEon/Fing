// 서핑별 — 피그마 04-1_ReportBySession (기본 500:3687 · 고름 500:3723 · 필터 500:3759)
// 카드를 누르면 골라져요(파란 테두리) · 고른 카드를 다시 누르면 빠져요 · 최대 2개
// 아래 버튼: 0개 → "비교하기"(못 눌러요) / 1개 → "기록 보기"(그 기록 상세) / 2개 → "비교하기"(두 기록 비교)
// 비교 화면에 갔다 돌아와도 고른 상태가 남아요
import { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ChipTabs from '../../../components/ChipTabs.jsx';
import Button from '../../../components/Button.jsx';
import { toast } from '../../../../ui/ui.js';
import { SESSIONS, dateParts } from '../report-data.js';
import useFavorites from '../useFavorites.js';
import SessionCard from './SessionCard.jsx';

const MAX_PICK = 2;
const KEY = 'fing.report.pick';
const load = () => { try { const v = JSON.parse(sessionStorage.getItem(KEY)); return Array.isArray(v) ? v.filter((id) => SESSIONS.some((s) => s.id === id)).slice(0, MAX_PICK) : []; } catch { return []; } };
const monthOf = (s) => dateParts(s.date).m;

export default function Sessions() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [picked, setPicked] = useState(load);
  const [favs, toggleFav] = useFavorites();
  useEffect(() => { try { sessionStorage.setItem(KEY, JSON.stringify(picked)); } catch {} }, [picked]);

  const months = [...new Set(SESSIONS.map(monthOf))];
  const chips = [{ key: 'all', label: '전체' }, { key: 'fav', label: '즐겨찾기' }, ...months.map((m) => ({ key: `m${m}`, label: `${String(m).padStart(2, '0')}월` }))];
  const shown = SESSIONS.filter((s) => filter === 'all' || (filter === 'fav' ? favs.has(s.id) : `m${monthOf(s)}` === filter));
  const groups = useMemo(() => {
    const g = new Map();
    for (const s of shown) { const m = monthOf(s); if (!g.has(m)) g.set(m, []); g.get(m).push(s); }
    return [...g];
  }, [shown]);

  const select = (id) => {
    if (picked.includes(id)) { setPicked(picked.filter((x) => x !== id)); return; }
    if (picked.length >= MAX_PICK) { toast('2개까지 고를 수 있어요. 고른 기록을 한 번 더 눌러 빼주세요', 2600); return; }
    setPicked([...picked, id]);
  };
  const compare = () => {
    if (picked.length === 1) { navigate(`/report/session/${picked[0]}`); return; }
    const ordered = [...picked].sort((a, b) => SESSIONS.findIndex((s) => s.id === b) - SESSIONS.findIndex((s) => s.id === a));   // 예전 → 최근
    navigate(`/report/compare?ids=${ordered.join(',')}`);
  };

  return (
    <>
      <main className="report__main report__main--sessions">
        <ChipTabs label="기록 고르기" size="lg" className="report__filters" value={filter} onChange={setFilter} items={chips} />
        {groups.length === 0 && <p className="report__empty">{filter === 'fav' ? '별을 눌러 즐겨찾기한 기록이 여기에 모여요' : '기록이 없어요'}</p>}
        {groups.map(([m, list]) => (
          <section key={m} className="report-month" aria-label={`${m}월 기록`}>
            <h2 className="report-month__title">{m}월 · 서핑 {SESSIONS.filter((s) => monthOf(s) === m).length}번</h2>
            {list.map((s) => (
              <SessionCard key={s.id} s={s} selected={picked.includes(s.id)} onSelect={select} fav={favs.has(s.id)} onFav={toggleFav} />
            ))}
          </section>
        ))}
      </main>
      <div className="report__dock">
        <Button disabled={picked.length === 0} onClick={compare}>{picked.length === 1 ? '기록 보기' : '비교하기'}</Button>
      </div>
    </>
  );
}
