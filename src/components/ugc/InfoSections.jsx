import { formats, process, workWithUs, faq } from '../../data/ugcContent.js';
import { BookCallButton, WhatsAppButton } from './Buttons.jsx';
import Icon from './Icon.jsx';
import Text from './Text.jsx';

export function WhatWeMake() {
  return (
    <section className="section" aria-labelledby="make-title">
      <div className="container">
        <p className="eyebrow">{formats.eyebrow}</p>
        <h2 id="make-title" className="section__title">{formats.title}</h2>
        <ul className="fcards">
          {formats.items.map((f, i) => (
            <li key={i} className="fcard">
              <span className="fcard__icon"><Icon name={f.icon} size={22} /></span>
              <h3 className="fcard__title">{f.title}</h3>
              <p className="fcard__text"><Text>{f.text}</Text></p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Process() {
  return (
    <section className="section" aria-labelledby="process-title">
      <div className="container">
        <p className="eyebrow">{process.eyebrow}</p>
        <h2 id="process-title" className="section__title">{process.title}</h2>
        <ol className="timeline">
          {process.steps.map((s, i) => (
            <li key={i} className="timeline__step">
              <span className="timeline__num" aria-hidden="true">{i + 1}</span>
              <div>
                <h3 className="timeline__title">{s.title}</h3>
                <p className="timeline__text"><Text>{s.text}</Text></p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WorkWithUs() {
  return (
    <section className="section" aria-labelledby="ways-title">
      <div className="container">
        <p className="eyebrow">{workWithUs.eyebrow}</p>
        <h2 id="ways-title" className="section__title">{workWithUs.title}</h2>
        <div className="ways">
          {workWithUs.options.map((o, i) => (
            <article key={i} className={`way ${i === 0 ? 'way--featured' : ''}`}>
              <span className="way__tag">{o.tag}</span>
              <h3 className="way__title">{o.title}</h3>
              <p className="way__text"><Text>{o.text}</Text></p>
              <ul className="way__points">
                {o.points.map((p, j) => (
                  <li key={j}><Text>{p}</Text></li>
                ))}
              </ul>
              {o.ctaType === 'whatsapp' ? (
                <WhatsAppButton location={`ways_${i}`} variant="secondary">{o.cta}</WhatsAppButton>
              ) : (
                <BookCallButton location={`ways_${i}`}>{o.cta}</BookCallButton>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <section className="section" aria-labelledby="faq-title">
      <div className="container container--narrow">
        <p className="eyebrow">{faq.eyebrow}</p>
        <h2 id="faq-title" className="section__title">{faq.title}</h2>
        <div className="faq">
          {faq.items.map((f, i) => (
            <details key={i} className="faq__item">
              <summary>
                <span>{f.q}</span>
                <Icon name="plus" size={20} className="faq__icon" />
              </summary>
              <p className="faq__a"><Text>{f.a}</Text></p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
