// 나의 최근 기록 — 피그마 RecentSection (500:4745)
// 칩 · 평균 숫자 · 처음 3번과 비교 · 최근 5회 막대그래프
import { useState } from 'react';
import useDragScroll from '../../../components/useDragScroll.js';
import { METRICS, METRIC_ORDER, SUMMARY_TEXT, recentSummary, unitOf } from '../report-data.js';

const BAR_H = 140;   // 피그마 막대 높이

export default function RecentCard() {
  const [metric, setMetric] = useState('catch');
  const chipsRef = useDragScroll();
  const u = unitOf(metric);
  const { avg, count, diff, recent5 } = recentSummary(metric);
  const max = Math.max(...recent5.map((r) => r.value), 1);
  const best = recent5.findIndex((r) => r.value === max);
  const t = SUMMARY_TEXT[metric];

  return (
    <section className="report__sec" aria-labelledby="recent-title">
      <h2 className="report__sec-title report__sec-title--lg" id="recent-title">나의 최근 기록</h2>
      <div className="report-recent">
        <div className="report-recent__chips" ref={chipsRef} role="radiogroup" aria-label="기록 종류">
          {METRIC_ORDER.map((k) => (
            <button key={k} type="button" role="radio" aria-checked={metric === k} className="report-recent__chip" onClick={() => setMetric(k)}>
              {METRICS[k].label}
            </button>
          ))}
        </div>

        <div className="report-recent__stat" aria-live="polite">
          <span className="report-recent__label">{t.avg}</span>
          <span className="report-recent__value">{avg}{u}</span>
          <span className="report-recent__note">지금까지 {count}번의 평균이에요</span>
          <span className="report-recent__diff">
            {diff > 0 ? `처음 3번보다 ${diff}${u} 올랐어요` : diff < 0 ? `처음 3번보다 ${-diff}${u} 내렸어요` : '처음 3번과 같아요'}
          </span>
        </div>

        <div className="report-recent__chart">
          <h3 className="report-recent__label" id="recent-chart">{t.recent}</h3>
          <ul className="report-bars5" aria-labelledby="recent-chart">
            {recent5.map((r, i) => (
              <li key={`${metric}-${r.id}`} className={`report-bars5__item${i === best ? ' is-best' : ''}`}>
                <span className="report-bars5__track" aria-hidden="true">
                  <span className="report-bars5__fill" style={{ height: `${Math.round((r.value / max) * BAR_H)}px` }} />
                </span>
                <span className="report-bars5__date">{r.date}</span>
                <span className="report-bars5__value">{r.value}{u}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
