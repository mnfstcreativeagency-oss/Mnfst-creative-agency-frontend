import Icon from './Icon.jsx'
import { track } from '../lib/track.js'
import { bookCallUrl, bookCallIsExternal, whatsappUrl } from '../lib/links.js'

export function BookCallButton({ location, children, variant = 'primary', className = '' }) {
  const external = bookCallIsExternal()
  return (
    <a
      className={`btn btn--${variant} ${className}`}
      href={bookCallUrl()}
      {...(external ? { target: '_blank', rel: 'noopener' } : {})}
      onClick={() => track('cta_book_call', { location })}
    >
      <span>{children}</span>
      <Icon name="arrow" size={18} />
    </a>
  )
}

export function WhatsAppButton({ location, children, variant = 'secondary', className = '' }) {
  return (
    <a
      className={`btn btn--${variant} ${className}`}
      href={whatsappUrl()}
      target="_blank"
      rel="noopener"
      onClick={() => track('cta_whatsapp', { location })}
    >
      <Icon name="whatsapp" size={18} />
      <span>{children}</span>
    </a>
  )
}
