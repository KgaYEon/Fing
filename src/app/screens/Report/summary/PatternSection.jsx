// 나의 서핑 패턴 — 피그마 PatternSection (500:4743)
// 초반·중반·후반 캐치율 중 가장 높은 때 = 잘하는 부분, 가장 낮은 때 = 아쉬운 부분
import Icon from '../../../components/Icon.jsx';
import { segmentRates } from '../report-data.js';

const GOOD = { 초반: '초반엔 파도를 잘 잡아요', 중반: '중반엔 파도를 잘 잡아요', 후반: '후반에도 파도를 잘 잡아요' };
const WEAK = { 초반: '초반엔 자주 놓쳐요', 중반: '중반엔 자주 놓쳐요', 후반: '후반으로 갈수록 자주 놓쳐요' };

export default function PatternSection() {
  const rates = segmentRates();
  const good = rates.reduce((a, b) => (b.rate > a.rate ? b : a));
  const weak = rates.reduce((a, b) => (b.rate < a.rate ? b : a));
  const tip = weak.label === '후반'
    ? `${good.label}엔 ${good.rate}%, 후반엔 ${weak.rate}%로 갈수록 크게 떨어져요. 앞으로는 후반까지 힘을 남겨두는 연습을 해 보세요.`
    : `${good.label}엔 ${good.rate}%, ${weak.label}엔 ${weak.rate}%예요. ${weak.label}에 파도를 고르는 연습을 해 보세요.`;

  return (
    <section className="report__sec" aria-labelledby="pattern-title">
      <h2 className="report__sec-title report__sec-title--lg" id="pattern-title">나의 서핑 패턴</h2>
      <ul className="report-pattern">
        <li className="report-pattern__item">
          <span className="report-pattern__icon"><Icon name="bluetooth" size={24} /></span>
          <div className="report-pattern__txt">
            <span className="report-pattern__kind is-good">잘하는 부분</span>
            <strong className="report-pattern__title">{GOOD[good.label]}</strong>
            <span className="report-pattern__note">{good.label} 캐치율 평균 {good.rate}%</span>
          </div>
        </li>
        <li className="report-pattern__item is-weak">
          <span className="report-pattern__icon"><Icon name="bluetooth" size={24} /></span>
          <div className="report-pattern__txt">
            <span className="report-pattern__kind">아쉬운 부분</span>
            <strong className="report-pattern__title">{WEAK[weak.label]}</strong>
            <span className="report-pattern__note">{weak.label} 캐치율 평균 {weak.rate}%</span>
          </div>
        </li>
      </ul>
      <p className="report-tip"><Icon name="ai" size={16} />{tip}</p>
    </section>
  );
}
