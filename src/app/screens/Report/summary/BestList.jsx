// 이전 최대 기록 — 피그마 BestSection (500:4744)
import { BEST } from '../report-data.js';

const ORDER = [
  { key: 'catch', label: '캐치율' },
  { key: 'count', label: '파도 수' },
  { key: 'avg', label: '평균 라이딩' },
  { key: 'longest', label: '최장 라이딩' },
];

export default function BestList() {
  return (
    <section className="report__sec" aria-labelledby="best-title">
      <h2 className="report__sec-title report__sec-title--lg report__sec-title--semi" id="best-title">이전 최대 기록</h2>
      <ul className="report-best">
        {ORDER.map(({ key, label }) => (
          <li key={key} className="report-best__item">
            <span className="report-best__label">{label}</span>
            <span className="report-best__sep" aria-hidden="true" />
            <span className="report-best__date">{BEST[key].date}</span>
            <span className="report-best__value">{BEST[key].value}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
