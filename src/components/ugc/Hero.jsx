import { hero } from '../../data/ugcContent.js';
import { asset } from '../../utils/ugcLinks.js';
import { track } from '../../utils/ugcTrack.js';
import { BookCallButton } from './Buttons.jsx';
import Text from './Text.jsx';

export default function Hero({ brands }) {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="container hero__inner">
        <p className="eyebrow">{hero.eyebrow}</p>
        <h1 id="hero-title" className="hero__title">
          {hero.headline} <span className="accent">{hero.headlineAccent}</span>
        </h1>
        <p className="hero__sub">
          <Text>{hero.subheadline}</Text>
        </p>
        <div className="hero__ctas">
          <BookCallButton location="hero">{hero.primaryCta}</BookCallButton>
          <a
            className="btn btn--ghost"
            href="#work"
            onClick={() => track('cta_see_work', { location: 'hero' })}
          >
            {hero.secondaryCta}
          </a>
        </div>

        <div className="hero__logos">
          <p className="hero__logos-label">{hero.logosLabel}</p>
          <ul className="logo-row">
            {brands.map((b) => (
              <li key={b.id}>
                <img src={asset(b.logo)} alt={b.name} width="160" height="48" />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
