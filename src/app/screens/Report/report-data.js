// 리포트 예시 데이터 — 피그마 "리포트" 섹션(134:3179)에 적힌 값을 옮겼어요.
// 진짜 기록이 연결되면 이 파일만 바꾸면 돼요. (피그마에 없는 값은 "예시"로 채웠어요)

export const METRICS = {
  catch: { label: '캐치율', unit: '%', best: '캐치율' },
  avg: { label: '평균 라이딩', unit: '초', best: '평균 라이딩' },
  longest: { label: '최장 라이딩', unit: '초', best: '최장 라이딩' },
  count: { label: '파도 수', unit: '개', best: '1시간 기준 파도 수' },
};
export const METRIC_ORDER = ['catch', 'avg', 'longest', 'count'];

// 서핑 기록 (최근 → 오래된 순) — 날짜·장소·파고·라이딩·시간·캐치율은 피그마 값
// paddle(패들한 파도), avg/longest(초), seg(초반·중반·후반 [탄 수, 패들 수]), cond(바다 컨디션)는 예시
export const SESSIONS = [
  { id: '1012', date: '2026-10-12', spot: '죽도', height: 0.8, rides: 12, minutes: 58, catch: 43, paddle: 21, caught: 9, avg: 7, longest: 12, seg: [[4, 7], [3, 7], [2, 7]], cond: { period: 11, wind: 4, temp: 19, tide: '사리' } },
  { id: '1010', date: '2026-10-10', spot: '인구', height: 0.7, rides: 11, minutes: 52, catch: 40, paddle: 20, caught: 8, avg: 6, longest: 10, seg: [[3, 7], [3, 7], [2, 6]], cond: { period: 9, wind: 3, temp: 19, tide: '조금' } },
  { id: '1007', date: '2026-10-07', spot: '죽도', height: 0.9, rides: 9, minutes: 47, catch: 36, paddle: 22, caught: 8, avg: 6, longest: 13, seg: [[3, 8], [3, 7], [2, 7]], cond: { period: 10, wind: 5, temp: 20, tide: '사리' } },
  { id: '1003', date: '2026-10-03', spot: '기사문', height: 0.6, rides: 8, minutes: 44, catch: 38, paddle: 21, caught: 8, avg: 5, longest: 9, seg: [[3, 7], [3, 7], [2, 7]], cond: { period: 7, wind: 3, temp: 20, tide: '조금' } },
  { id: '0928', date: '2026-09-28', spot: '죽도', height: 0.8, rides: 11, minutes: 56, catch: 42, paddle: 19, caught: 8, avg: 8, longest: 10, seg: [[3, 6], [3, 7], [2, 6]], cond: { period: 9, wind: 4, temp: 21, tide: '조금' } },
  { id: '0924', date: '2026-09-24', spot: '인구', height: 0.7, rides: 9, minutes: 49, catch: 39, paddle: 18, caught: 7, avg: 5, longest: 9, seg: [[3, 6], [2, 6], [2, 6]], cond: { period: 8, wind: 3, temp: 21, tide: '사리' } },
  { id: '0920', date: '2026-09-20', spot: '죽도', height: 0.6, rides: 8, minutes: 46, catch: 35, paddle: 20, caught: 7, avg: 5, longest: 8, seg: [[3, 7], [2, 7], [2, 6]], cond: { period: 7, wind: 2, temp: 22, tide: '조금' } },
  { id: '0916', date: '2026-09-16', spot: '기사문', height: 0.9, rides: 7, minutes: 43, catch: 33, paddle: 21, caught: 7, avg: 4, longest: 8, seg: [[3, 7], [2, 7], [2, 7]], cond: { period: 10, wind: 6, temp: 22, tide: '사리' } },
  { id: '0912', date: '2026-09-12', spot: '인구', height: 0.8, rides: 8, minutes: 48, catch: 36, paddle: 22, caught: 8, avg: 5, longest: 9, seg: [[3, 8], [3, 7], [2, 7]], cond: { period: 9, wind: 4, temp: 23, tide: '조금' } },
  { id: '0908', date: '2026-09-08', spot: '죽도', height: 0.5, rides: 6, minutes: 39, catch: 30, paddle: 20, caught: 6, avg: 4, longest: 7, seg: [[2, 7], [2, 7], [2, 6]], cond: { period: 6, wind: 3, temp: 23, tide: '조금' } },
  { id: '0904', date: '2026-09-04', spot: '기사문', height: 0.7, rides: 7, minutes: 42, catch: 32, paddle: 22, caught: 7, avg: 4, longest: 8, seg: [[3, 8], [2, 7], [2, 7]], cond: { period: 8, wind: 3, temp: 24, tide: '사리' } },
];

// 1시간 기준 파도 수
export const perHour = (s) => Math.round((s.rides * 60) / s.minutes);
export const valueOf = (s, metric) => (metric === 'count' ? perHour(s) : s[metric]);

// 내 최고 기록 — 위 기록에서 계산해요 (피그마 예시 숫자가 그래프·카드와 안 맞아서)
const UNITS = { catch: '%', avg: '초', longest: '초', count: '개' };
const monthDay = (iso) => { const d = new Date(`${iso}T00:00:00`); return `${d.getMonth() + 1}월 ${d.getDate()}일`; };
export function bestOf(metric) {
  const top = SESSIONS.reduce((a, b) => (valueOf(b, metric) > valueOf(a, metric) ? b : a));
  return { value: `${valueOf(top, metric)}${UNITS[metric]}`, date: monthDay(top.date) };
}
export const BEST = {};   // 기록이 새로 생기면 그 자리에서 다시 계산해요 (refresh)
export const latestOf = (metric) => `${valueOf(SESSIONS[0], metric)}${UNITS[metric]}`;

// 첫 기록 모음 (피그마 값)
export const FIRSTS = [
  { date: '9월 27일', text: '처음 옆으로 탔어요' },
  { date: '9월 21일', text: '처음 10초 넘게 탔어요' },
  { date: '9월 10일', text: '첫 기록을 남겼어요' },
];

const DOW = ['일', '월', '화', '수', '목', '금', '토'];
export const dateParts = (iso) => { const d = new Date(`${iso}T00:00:00`); return { m: d.getMonth() + 1, d: d.getDate(), dow: DOW[d.getDay()] }; };
export const longDate = (iso) => { const p = dateParts(iso); return `${p.m}월 ${p.d}일 ${p.dow}요일`; };
export const shortDate = (iso) => { const p = dateParts(iso); return `${String(p.m).padStart(2, '0')}/${String(p.d).padStart(2, '0')}`; };
export let NEW_ID = SESSIONS[0].id; // 가장 최근 기록에 NEW

// ─── 종합 (피그마 04_Report 500:3250) ───
// 칩마다 보여줄 글자 — 피그마엔 캐치율만 그려져 있어서 나머지는 같은 틀로 맞췄어요
export const SUMMARY_TEXT = {
  catch: { avg: '평균 캐치율', recent: '최근 5회 캐치율' },
  avg: { avg: '평균 라이딩', recent: '최근 5회 평균 라이딩' },
  longest: { avg: '평균 최장 라이딩', recent: '최근 5회 최장 라이딩' },
  count: { avg: '평균 파도 수', recent: '최근 5회 파도 수' },
};
export const unitOf = (metric) => UNITS[metric];
const mean = (list, metric) => (list.length ? Math.round(list.reduce((a, s) => a + valueOf(s, metric), 0) / list.length) : 0);
export const monthDayShort = (iso) => { const p = dateParts(iso); return `${p.m}/${p.d}`; };

/** 나의 최근 기록 — 전체 평균 · 처음 3번과 차이 · 최근 5회 */
export function recentSummary(metric) {
  const oldest = [...SESSIONS].reverse();       // 오래된 → 최근
  const avg = mean(SESSIONS, metric);
  const first3 = mean(oldest.slice(0, 3), metric);
  const recent5 = oldest.slice(-5).map((s) => ({ id: s.id, date: monthDayShort(s.date), value: valueOf(s, metric) }));
  return { avg, count: SESSIONS.length, diff: avg - first3, recent5 };
}

// 시간대별(초반·중반·후반) 캐치율 — 모든 기록을 합쳐서 계산
export const SEGMENTS = ['초반', '중반', '후반'];
export function segmentRates() {
  return SEGMENTS.map((label, i) => {
    const caught = SESSIONS.reduce((a, s) => a + s.seg[i][0], 0);
    const paddle = SESSIONS.reduce((a, s) => a + s.seg[i][1], 0);
    return { label, rate: paddle ? Math.round((caught / paddle) * 100) : 0 };
  });
}

// ─── 새로 끝낸 기록 (기록 화면 → 여기에 더해져요) ───
// 날짜는 오늘, 기록 위치는 피그마 값(죽도), 잴 수 없는 숫자는 기존 기록과 비슷한 범위의 랜덤 값이에요.
// 이 탭(브라우저 창)을 닫으면 사라져요 (sessionStorage)
const REC_KEY = 'fing.records';
const rand = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
const pick = (arr) => arr[rand(0, arr.length - 1)];
const p2 = (n) => String(n).padStart(2, '0');
const isoOf = (d) => `${d.getFullYear()}-${p2(d.getMonth() + 1)}-${p2(d.getDate())}`;

function refresh() {
  SESSIONS.sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : (b.at || 0) - (a.at || 0)));   // 최근 → 오래된
  NEW_ID = SESSIONS[0].id;
  for (const k of METRIC_ORDER) BEST[k] = bestOf(k);
}

/** 기록 하나 만들기 (랜덤 예시 값) */
export function makeRecord(startedAt = new Date()) {
  const seg = [0, 1, 2].map(() => { const paddle = rand(6, 8); return [rand(2, 4), paddle]; });
  const caught = seg.reduce((a, x) => a + x[0], 0);
  const paddle = seg.reduce((a, x) => a + x[1], 0);
  const avg = rand(4, 8);
  return {
    id: `r${startedAt.getTime()}`, at: startedAt.getTime(), date: isoOf(startedAt), spot: '죽도',
    height: rand(5, 9) / 10, rides: caught + rand(0, 3), minutes: rand(40, 60),
    catch: Math.round((caught / paddle) * 100), paddle, caught, avg, longest: avg + rand(2, 6), seg,
    cond: { period: rand(6, 11), wind: rand(2, 6), temp: rand(19, 24), tide: pick(['사리', '조금']) },
    distance: rand(30, 60) / 100,   // km — 기록 완료 화면에만 써요
  };
}

/** 기록 더하기 — 리포트·홈 숫자가 바로 바뀌어요 */
export function addRecord(rec) {
  SESSIONS.push(rec);
  try {
    const saved = JSON.parse(sessionStorage.getItem(REC_KEY) || '[]');
    sessionStorage.setItem(REC_KEY, JSON.stringify([...saved, rec]));
  } catch { /* 저장이 안 돼도 이번 화면에선 보여요 */ }
  refresh();
}

try { for (const r of JSON.parse(sessionStorage.getItem(REC_KEY) || '[]')) if (r?.id && !SESSIONS.some((s) => s.id === r.id)) SESSIONS.push(r); } catch { /* 없으면 그냥 시작 */ }
refresh();
