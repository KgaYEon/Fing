// 기록 완료 — 피그마 03_Record (525:4569)
import { useNavigate } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import Button from '../../components/Button.jsx';

const p2 = (n) => String(n).padStart(2, '0');
const hhmmss = (s) => `${p2(Math.floor(s / 3600))} : ${p2(Math.floor(s / 60) % 60)} : ${p2(s % 60)}`;

// 기록 시간은 실제로 흐른 시간, 라이딩 횟수 · 이동 거리는 랜덤 예시 값, 위치는 피그마 값이에요
const PLACE = { 죽도: '양양 죽도해변' };

export default function RecordDone({ sec, rec }) {
  const navigate = useNavigate();
  const rows = [
    { icon: 'time', label: '기록 시간', value: hhmmss(sec) },
    { icon: 'time', label: '라이딩 횟수', value: `${rec.rides}회` },
    { icon: 'time', label: '이동 거리', value: `${rec.distance.toFixed(2)}km` },
  ];
  return (
    <main className="screen record record--done">
      <div className="record__done-head">
        <span className="record__done-icon"><Icon name="check" size={28} /></span>
        <h1 className="record__title">세션 기록을 완료했어요</h1>
      </div>

      <section className="record__sum" aria-labelledby="sum-title">
        <h2 className="record__sum-title" id="sum-title">세션 요약</h2>
        <dl className="record__rows">
          {rows.map((r) => <Row key={r.label} {...r} />)}
          <Row icon="location" label="기록 위치" value={PLACE[rec.spot]} />
        </dl>
        {/* 방금 끝낸 기록의 상세 리포트. replace: 뒤로 가면 기록 화면이 다시 시작되지 않게 */}
        <Button variant="secondary" onClick={() => navigate(`/report/session/${rec.id}`, { replace: true })}>리포트 바로 보러가기</Button>
      </section>

      <div className="record__dock">
        <Button onClick={() => navigate('/home', { replace: true })}>기록 종료</Button>
      </div>
    </main>
  );
}

function Row({ icon, label, value }) {
  return (
    <div className="record__row">
      <dt><span className="record__row-icon"><Icon name={icon} size={20} /></span>{label}</dt>
      <dd>{value}</dd>
    </div>
  );
}
