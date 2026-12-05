import { useState } from 'react';
import { config, finalCta as c } from '../../data/ugcContent.js';
import { isPlaceholder } from '../../utils/ugcLinks.js';
import { track } from '../../utils/ugcTrack.js';
import { BookCallButton, WhatsAppButton } from './Buttons.jsx';
import CalendlyEmbed from './CalendlyEmbed.jsx';

function LeadForm() {
  const [status, setStatus] = useState('idle');
  const f = c.form;

  async function onSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    if (data._gotcha) return;
    delete data._gotcha;
    data.source = 'mnfst.in/ugc-brands';

    setStatus('sending');
    try {
      if (isPlaceholder(config.formEndpoint)) {
        console.warn('[form] No endpoint set in src/data/ugcContent.js → formEndpoint. Data:', data);
        await new Promise((r) => setTimeout(r, 400));
      } else {
        const res = await fetch(config.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
      }
      track('form_submit', { need: data.need });
      setStatus('success');
      form.reset();
    } catch (err) {
      console.error(err);
      setStatus('error');
    }
  }

  if (status === 'success') {
    return (
      <div className="lead-form lead-form--done" role="status">
        <p className="lead-form__title">{f.success}</p>
      </div>
    );
  }

  return (
    <form className="lead-form" onSubmit={onSubmit} noValidate={false}>
      <p className="lead-form__title">{f.title}</p>
      <div className="lead-form__grid">
        <label className="field">
          <span>{f.name}</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="field">
          <span>{f.brand}</span>
          <input name="brand" type="text" autoComplete="organization" required />
        </label>
        <label className="field">
          <span>{f.website}</span>
          <input name="website" type="text" inputMode="url" autoComplete="url" placeholder="yourbrand.com" />
        </label>
        <label className="field">
          <span>{f.need}</span>
          <select name="need" defaultValue="" required>
            <option value="" disabled>Select…</option>
            {f.needOptions.map((o) => (
              <option key={o} value={o}>{o}</option>
            ))}
          </select>
        </label>
        <label className="field field--full">
          <span>{f.contact}</span>
          <input name="contact" type="text" autoComplete="email" required />
        </label>
        <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      </div>
      <button className="btn btn--primary lead-form__submit" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? f.sending : f.submit}
      </button>
      {status === 'error' && <p className="lead-form__error" role="alert">{f.error}</p>}
    </form>
  );
}

export default function FinalCTA() {
  const [tab, setTab] = useState('form');

  return (
    <section id="contact" className="section final" aria-labelledby="final-title">
      <div className="container final__inner">
        <div className="final__copy">
          <h2 id="final-title" className="final__title">{c.title}</h2>
          <p className="final__text">{c.text}</p>
          <div className="final__ctas">
            <BookCallButton location="final">{c.bookCta}</BookCallButton>
            <WhatsAppButton location="final">{c.whatsappCta}</WhatsAppButton>
          </div>
          <p className="final__email">
            or email <a href={`mailto:${config.email}`}>{config.email}</a>
          </p>
        </div>

        <div className="final__widget">
          <div className="final__widget-head">
            <h3 className="final__widget-title">
              {tab === 'calendar' ? 'Pick a time' : 'Send details'}
            </h3>
            <div className="final__tabs" role="tablist" aria-label="Contact options">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'form'}
                className={`final__tab ${tab === 'form' ? 'is-active' : ''}`}
                onClick={() => setTab('form')}
              >
                Send details
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'calendar'}
                className={`final__tab ${tab === 'calendar' ? 'is-active' : ''}`}
                onClick={() => setTab('calendar')}
              >
                Calendar
              </button>
            </div>
          </div>

          {tab === 'calendar' ? (
            <div className="final__calendly">
              <CalendlyEmbed minHeight={640} />
            </div>
          ) : (
            <LeadForm />
          )}
        </div>
      </div>
    </section>
  );
}
