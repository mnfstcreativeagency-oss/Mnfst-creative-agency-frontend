import Icon from './Icon.jsx';
import { track } from '../../utils/ugcTrack.js';
import { bookCallIsExternal, whatsappUrl } from '../../utils/ugcLinks.js';
import { useBookCall } from './bookCallContext.js';

export function BookCallButton({ location, children, variant = 'primary', className = '' }) {
  const { openCalendly } = useBookCall();
  const hasBookingUrl = bookCallIsExternal();

  if (!hasBookingUrl) {
    return (
      <a
        className={`btn btn--${variant} ${className}`}
        href="#contact"
        onClick={() => track('cta_book_call', { location })}
      >
        <span>{children}</span>
        <Icon name="arrow" size={18} />
      </a>
    );
  }

  return (
    <button
      type="button"
      className={`btn btn--${variant} ${className}`}
      onClick={() => {
        track('cta_book_call', { location });
        openCalendly();
      }}
    >
      <span>{children}</span>
      <Icon name="arrow" size={18} />
    </button>
  );
}

export function WhatsAppButton({ location, children, variant = 'secondary', className = '' }) {
  return (
    <a
      className={`btn btn--${variant} ${className}`}
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track('cta_whatsapp', { location })}
    >
      <Icon name="whatsapp" size={18} />
      <span>{children}</span>
    </a>
  );
}
