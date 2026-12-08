// 기록 중 · 휴식 중 화면 — 피그마 03_Record(491:3228) · 03_Record_Paused(433:2664)
import { useRef, useState } from 'react';
import { toast } from '../../../ui/ui.js';

const HOLD_MS = 1500;   // 길게 누르기 시간
const DOW = ['일', '월', '화', '수', '목', '금', '토'];
const p2 = (n) => String(n).padStart(2, '0');
export const startText = (d) => `${p2(d.getMonth() + 1)}/${p2(d.getDate())} (${DOW[d.getDay()]}) · ${p2(d.getHours())}:${p2(d.getMinutes())} 기록 시작`;
const mmss = (s) => `${p2(Math.floor(s / 60))} : ${p2(s % 60)}`;

export default function Recording({ state, sec, startedAt, onToggle, onFinish }) {
  const paused = state === 'paused';
  const [holding, setHolding] = useState(false);
  const timer = useRef(null);
  const done = useRef(false);

  const down = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    done.current = false;
    setHolding(true);
    timer.current = setTimeout(() => { done.current = true; setHolding(false); navigator.vibrate?.(30); onFinish(); }, HOLD_MS);
  };
  const up = () => {
    clearTimeout(timer.current);
    if (holding && !done.current) toast('정지 버튼을 길게 눌러 주세요');
    setHolding(false);
  };
  const key = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onFinish(); } };   // 키보드는 바로 끝내기

  return (
    <main className={`screen record${paused ? ' is-paused' : ''}`}>
      <div className="record__top">
        <span className="record__state" aria-hidden="true">
          {paused ? <span className="record__dot" /> : <span className="record__bars"><i /><i /><i /></span>}
        </span>
        <h1 className="record__title">세션 기록</h1>
        <p className="record__start">{startText(startedAt)}</p>

        <div className="record__timer">
          <p className="record__time" role="timer" aria-label={`기록 시간 ${Math.floor(sec / 60)}분 ${sec % 60}초`}>{mmss(sec)}</p>
          <div className="record__status">
            {/* 실제 앱에선 물에 들어가고 나오는 걸 자동으로 알아요 — 데모라서 눌러서 바꿔요 */}
            <button type="button" className="record__chip" aria-live="polite" onClick={onToggle}>{paused ? '휴식 중' : '기록 중'}</button>
            {paused && <p className="record__note">물 밖에 있는 시간은 기록되지 않아요</p>}
          </div>
        </div>
      </div>

      <div className="record__bottom">
        <button
          type="button"
          className={`record__stop${holding ? ' is-holding' : ''}`}
          style={{ '--hold': `${HOLD_MS}ms` }}
          aria-label="기록 끝내기 (길게 누르기)"
          onPointerDown={down}
          onPointerUp={up}
          onPointerCancel={up}
          onContextMenu={(e) => e.preventDefault()}
          onKeyDown={key}
        >
          <span className="record__ring" aria-hidden="true" />
          <span className="record__square" aria-hidden="true" />
        </button>
        <p className="record__hint">길게 눌러서 기록 끝내기</p>
      </div>
    </main>
  );
}
