import { useState } from 'react';
import { config } from '../../data/ugcContent.js';

function buildCalendlySrc() {
  const base = config.bookCallUrl.split('?')[0];
  const params = new URLSearchParams({
    hide_gdpr_banner: '1',
    background_color: '0e0e0e',
    text_color: 'ffffff',
    primary_color: 'fbb657',
    embed_type: 'Inline',
  });
  if (typeof window !== 'undefined') {
    params.set('embed_domain', window.location.hostname);
  }
  return `${base}?${params.toString()}`;
}

export default function CalendlyEmbed({ title = 'Schedule a 30-minute call with MNFST', minHeight = 640 }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="calendly-frame" style={{ minHeight }}>
      {!loaded && (
        <div className="calendly-frame__loading" aria-live="polite">
          <span className="calendly-frame__spinner" aria-hidden="true" />
          <span>Loading calendar…</span>
        </div>
      )}
      <iframe
        src={buildCalendlySrc()}
        title={title}
        className={`calendly-frame__iframe ${loaded ? 'is-loaded' : ''}`}
        style={{ minHeight }}
        onLoad={() => setLoaded(true)}
      />
    </div>
  );
}
