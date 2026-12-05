/* Event tracking for Google Analytics 4 + Meta Pixel.
   track('cta_book_call', { location: 'hero' })
   - GA4:   sent as a custom event with the same name and params.
   - Meta:  mapped to a standard event where one fits (see META_MAP), else trackCustom.
   - Also pushed to window.dataLayer, so Google Tag Manager can pick it up.
   Scripts only load when real IDs are set in data/content.js. */
import { config } from '../../data/content.js'

const META_MAP = {
  cta_book_call: 'Schedule',
  cta_whatsapp: 'Contact',
  form_submit: 'Lead',
}

const isRealId = (id) => id && !/^G-X+$/.test(id) && !/^0+$/.test(id) && !id.includes('[ADD')

export function track(event, params = {}) {
  if (typeof window === 'undefined') return
  const payload = { ...params, page: 'ugc-brands' }
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...payload })
  if (typeof window.gtag === 'function') window.gtag('event', event, payload)
  if (typeof window.fbq === 'function') {
    const std = META_MAP[event]
    if (std) window.fbq('track', std, payload)
    else window.fbq('trackCustom', event, payload)
  }
  if (import.meta.env.DEV) console.info('[track]', event, payload)
}

/* Loads GA4 + Pixel after the page has finished loading, so they never
   slow down the first paint (keeps Lighthouse scores high). */
export function loadAnalytics() {
  if (typeof window === 'undefined') return
  const start = () => {
    const ga = config.gaMeasurementId
    if (isRealId(ga)) {
      const s = document.createElement('script')
      s.async = true
      s.src = `https://www.googletagmanager.com/gtag/js?id=${ga}`
      document.head.appendChild(s)
      window.dataLayer = window.dataLayer || []
      window.gtag = function () { window.dataLayer.push(arguments) }
      window.gtag('js', new Date())
      window.gtag('config', ga)
    }
    const px = config.metaPixelId
    if (isRealId(px)) {
      /* Standard Meta Pixel base code */
      !(function (f, b, e, v, n, t, s) {
        if (f.fbq) return
        n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments) }
        if (!f._fbq) f._fbq = n
        n.push = n; n.loaded = !0; n.version = '2.0'; n.queue = []
        t = b.createElement(e); t.async = !0; t.src = v
        s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s)
      })(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js')
      window.fbq('init', px)
      window.fbq('track', 'PageView')
    }
  }
  const idle = window.requestIdleCallback || ((cb) => setTimeout(cb, 1500))
  if (document.readyState === 'complete') idle(start)
  else window.addEventListener('load', () => idle(start), { once: true })
}
