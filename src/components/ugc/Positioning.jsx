import { positioning as c } from '../../data/ugcContent.js';
import Text from './Text.jsx';

export default function Positioning() {
  return (
    <section className="section" aria-labelledby="why-title">
      <div className="container">
        <p className="eyebrow">{c.eyebrow}</p>
        <h2 id="why-title" className="section__title">{c.title}</h2>
        <div className="ps">
          <div className="ps__card ps__card--problem">
            <span className="ps__tag">The usual UGC</span>
            <p><Text>{c.problem}</Text></p>
          </div>
          <div className="ps__card ps__card--solution">
            <span className="ps__tag">The MNFST way</span>
            <p><Text>{c.solution}</Text></p>
          </div>
        </div>
        <ol className="pillars">
          {c.pillars.map((p, i) => (
            <li key={i} className="pillar">
              <span className="pillar__num">0{i + 1}</span>
              <h3 className="pillar__title">{p.title}</h3>
              <p className="pillar__text"><Text>{p.text}</Text></p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
