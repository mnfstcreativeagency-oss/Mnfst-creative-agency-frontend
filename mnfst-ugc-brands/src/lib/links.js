import { config } from '../../data/content.js'

export const isPlaceholder = (v) => typeof v === 'string' && v.includes('[ADD')

/* Resolve a path from work.json / content.js.
   Full URLs (https://...) and root paths (/...) are used as-is,
   everything else is relative to the app's base (the /public folder). */
export function asset(path) {
  if (!path) return ''
  if (/^(https?:)?\/\//.test(path) || path.startsWith('/') || path.startsWith('data:')) return path
  return import.meta.env.BASE_URL + path
}

/* VIDEO SOURCE: switch hosting by changing config.videoBaseUrl in data/content.js,
   or put full https:// MP4 URLs straight into work.json. Any direct MP4 URL works
   (Bunny Stream "play_720p.mp4", Cloudinary .mp4, Vimeo Pro "video file link").
   Google Drive / YouTube / normal Vimeo page links are NOT direct MP4s and won't play. */
export function videoUrl(src) {
  if (!src) return ''
  if (/^(https?:)?\/\//.test(src) || src.startsWith('/')) return src
  if (config.videoBaseUrl) return config.videoBaseUrl.replace(/\/?$/, '/') + src
  return asset(src)
}

export const whatsappUrl = () =>
  `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(config.whatsappMessage)}`

/* While the Calendly link is still a placeholder, "Book a call" scrolls to the form. */
export const bookCallUrl = () => (isPlaceholder(config.bookCallUrl) ? '#contact' : config.bookCallUrl)
export const bookCallIsExternal = () => !isPlaceholder(config.bookCallUrl)
