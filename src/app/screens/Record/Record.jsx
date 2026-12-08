// 기록 — 피그마 "기록" 섹션 (433:2663)
// 기록 중(491:3228) ↔ 휴식 중(433:2664) → 정지 버튼을 길게 누르면 완료(525:4569)
// 시간은 "기록 중"일 때만 흘러가요 (물 밖에 있는 시간은 빼요)
// 끝내면 오늘 날짜로 기록이 하나 생겨요 — 잴 수 없는 숫자는 랜덤 예시 값 (report-data.js makeRecord)
import { useEffect, useRef, useState } from 'react';
import useThemeColor from '../../components/useThemeColor.js';
import Recording from './Recording.jsx';
import RecordDone from './RecordDone.jsx';
import { makeRecord, addRecord } from '../Report/report-data.js';
import './record.css';

export default function Record() {
  useThemeColor('#F5F8FB');
  const startedAt = useRef(new Date()).current;
  const [state, setState] = useState('recording');   // recording · paused · done
  const [sec, setSec] = useState(0);
  const [rec, setRec] = useState(null);

  useEffect(() => {
    if (state !== 'recording') return undefined;
    const t = setInterval(() => setSec((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [state]);

  const finish = () => { const r = makeRecord(startedAt); addRecord(r); setRec(r); setState('done'); };

  if (state === 'done' && rec) return <RecordDone sec={sec} rec={rec} />;
  return (
    <Recording
      state={state}
      sec={sec}
      startedAt={startedAt}
      onToggle={() => setState((s) => (s === 'recording' ? 'paused' : 'recording'))}
      onFinish={finish}
    />
  );
}
