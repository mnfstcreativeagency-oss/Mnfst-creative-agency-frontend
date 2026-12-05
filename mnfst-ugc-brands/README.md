# MNFST — UGC for Brands landing page

A standalone React (Vite) page for **https://www.mnfst.in/ugc-brands**.
It does not touch the main mnfst.in site.

```
npm install
npm run dev        # local preview → http://localhost:5173/ugc-brands/
npm run build      # production build → dist/  (pre-rendered HTML for SEO)
npm run preview    # preview the production build → http://localhost:4173/ugc-brands/
```

Needs Node 20 or newer.

---

## Where things live

| What | File |
|---|---|
| Brands + videos | `data/work.json` |
| All page text, links, form endpoint, analytics IDs, video host | `data/content.js` |
| Colours, fonts, spacing | top of `src/styles.css` (`:root { … }`) |
| Logos, posters, sample videos, OG image, favicon | `public/` |
| SEO title, description, Open Graph, schema | `index.html` |

Anything written as **`[ADD: …]`** is a placeholder. It shows on the page with a dashed amber highlight so you can spot it. Replace each one with the real value (or delete the line). Search the project for `[ADD` to find them all.

---

## Add a new brand

1. Put the logo in `public/images/logos/` (SVG or PNG; white or light logo on transparent works best on the black theme).
2. Open `data/work.json` and copy one brand block. Change:

```jsonc
{
  "id": "new-brand",                       // short, lowercase, no spaces (used for the filter)
  "name": "New Brand",
  "logo": "images/logos/new-brand.svg",
  "category": "D2C skincare",
  "description": "Hindi + Tamil testimonial UGC for Meta install campaigns",
  "videoCount": "60+",
  "formats": ["Testimonial", "Regional language", "Hook variations"],
  "videos": [ … ]
}
```

The filter tab, hero logo row and case card appear automatically.

## Add a video

Add an object to that brand's `videos` list:

```json
{
  "src": "https://your-cdn.com/ugc/newbrand-01.mp4",
  "poster": "images/posters/newbrand-01.jpg",
  "title": "Skin routine testimonial",
  "type": "Testimonial",
  "hook": "I stopped buying 5 serums after this"
}
```

- **src**: a *direct* MP4 link (see video hosting below).
- **poster**: a 9:16 still (about 540×960, JPG/WebP, under 60 KB). Shown until the video loads, so every card needs one. A quick way to grab one: `ffmpeg -ss 1 -i video.mp4 -frames:v 1 -vf scale=540:-2 -q:v 4 poster.jpg`
- **type**: shown on the card and in the player.
- **hook**: optional; shown in the full-screen player. Use `""` to hide it.

Then delete the sample files in `public/videos/` and `public/images/posters/` once you've replaced them.

---

## Video hosting (how to switch the source)

The player plays any **direct MP4 URL**. Two ways to set it up:

- Put full URLs in each video's `src`, **or**
- Put just file names in `src` (e.g. `"sri-mandir-01.mp4"`) and set the host once in `data/content.js` → `videoBaseUrl`.

| Host | What to use |
|---|---|
| **Bunny Stream** (recommended for India; cheap, fast) | Enable "MP4 fallback" on the library, then use `https://vz-xxxx.b-cdn.net/{videoId}/play_720p.mp4` |
| **Bunny Storage + CDN** | `videoBaseUrl: 'https://your-zone.b-cdn.net/ugc/'` |
| **Cloudinary** | `videoBaseUrl: 'https://res.cloudinary.com/YOUR-CLOUD/video/upload/q_auto,vc_auto,w_720/ugc/'` and `src: "file-name.mp4"` |
| **Vimeo** | Only paid plans give direct "video file" MP4 links. Normal vimeo.com page links won't play. |
| **Google Drive** | Not recommended. Drive links aren't real MP4 streams, get rate-limited and often won't play on phones. |

Tips: export at 720×1280, H.264, around 2–4 Mbps, with "fast start" (`ffmpeg -i in.mp4 -vf scale=720:-2 -c:v libx264 -crf 26 -preset slow -c:a aac -b:a 96k -movflags +faststart out.mp4`).

How loading works: only posters load at first. On phones a video starts (muted) when its card is on screen and pauses when it leaves. On desktop it plays on hover. Visitors with "reduce motion" or data-saver on see posters only. Clicking a card opens the full-screen player with sound.

---

## Change colours and fonts

Edit the variables at the top of `src/styles.css`:

```css
--color-bg: #000000;
--color-accent: #fbb657;     /* amber from mnfst.in */
--color-on-accent: #0b0b0b;  /* text on amber buttons */
--font-heading: 'Space Grotesk', …;
--font-body: 'DM Sans', …;
```

Fonts are self-hosted from npm (`@fontsource/*`), imported in `src/main.jsx`. To change a font, install another `@fontsource` package and swap the imports + variables.

Note: mnfst.in uses white text on amber buttons. This page uses near-black text on amber because white-on-amber fails accessibility contrast.

## Change text

Everything is in `data/content.js`, grouped by section in page order (hero, proof numbers, positioning, work, what we make, process, two ways, FAQ, final CTA). Three alternative hero headlines are in a comment above `hero`.

---

## Links, form and tracking (`data/content.js` → `config`)

- **bookCallUrl**: your Calendly link (opens in a new tab). If you ever clear it back to an `[ADD: …]` placeholder, "Book a call" buttons scroll to the contact form instead.
- **whatsappNumber**: digits only with country code, e.g. `919502183045` for +91 95021 83045.
- **formEndpoint**: where the form posts (JSON). Until it's set, submissions only log to the browser console.
  - **Formspree**: create a form → paste `https://formspree.io/f/xxxxxxx`. Done.
  - **Google Sheets**: in a Sheet go to Extensions → Apps Script, paste the script below, Deploy → Web app → "Anyone", paste the web-app URL as `formEndpoint`.

    ```js
    function doPost(e) {
      const d = JSON.parse(e.postData.contents)
      SpreadsheetApp.getActiveSheet().appendRow([new Date(), d.name, d.brand, d.website, d.need, d.contact, d.source])
      return ContentService.createTextOutput('ok')
    }
    ```
    Apps Script doesn't handle the JSON `Content-Type` header from browsers well. If it fails, in `src/components/FinalCTA.jsx` change the header to `'Content-Type': 'text/plain;charset=utf-8'`.
- **gaMeasurementId / metaPixelId**: paste real IDs to switch on GA4 and Meta Pixel. They load after the page finishes loading so they don't slow it down.

### Events fired

| Event | When | Meta Pixel |
|---|---|---|
| `cta_book_call` (param `location`: header, hero, ways_0, final, sticky_bar) | any Book a call click | `Schedule` |
| `cta_whatsapp` (param `location`) | any WhatsApp click | `Contact` |
| `form_submit` (param `need`) | successful form submit | `Lead` |
| `cta_see_work` | hero "See our work" | custom |
| `work_filter` (param `filter`) | brand filter tab | custom |
| `video_open` (params `brand`, `video`) | video opened in player | custom |

All events also go to `window.dataLayer`, so Google Tag Manager works too. In GA4, mark `form_submit` and `cta_book_call` as key events.

---

## Deploy at mnfst.in/ugc-brands

The build is plain static files, already set up for the `/ugc-brands/` path (`vite.config.js` → `BASE`).

```
npm run build
```

Then upload the contents of `dist/` so they're served at `https://www.mnfst.in/ugc-brands/`. Which option fits depends on how mnfst.in is hosted:

**A. mnfst.in is a Vite/React app (it looks like one) and you have its repo**
Copy everything inside `dist/` into the main site's `public/ugc-brands/` folder and redeploy the main site. Static files in `public/` are served as-is, so nothing else in the main site changes. Make sure the host serves `/ugc-brands` → `/ugc-brands/index.html` (Vercel and Netlify usually do this automatically for folders; if the main site has an SPA catch-all rewrite, add a rule for `/ugc-brands` *before* it).

**B. Separate project + rewrite (no changes to main site code)**
Deploy this repo on its own (e.g. Vercel → `mnfst-ugc.vercel.app`), then add a rewrite on the main site's hosting:

- Vercel (`vercel.json` of the main site):
  ```json
  { "rewrites": [
      { "source": "/ugc-brands", "destination": "https://mnfst-ugc.vercel.app/ugc-brands/" },
      { "source": "/ugc-brands/:path*", "destination": "https://mnfst-ugc.vercel.app/ugc-brands/:path*" }
  ] }
  ```
- Netlify (`_redirects` of the main site):
  ```
  /ugc-brands/*  https://mnfst-ugc.netlify.app/ugc-brands/:splat  200
  ```
- Cloudflare: a Worker route or a Page Rule doing the same proxy.

**C. Hostinger / cPanel / any file host**
Upload `dist/` contents into a folder named `ugc-brands` in the site's web root.

After deploying, check:
- https://www.mnfst.in/ugc-brands loads (with and without the trailing slash)
- Share the link on WhatsApp to see the preview image (`public/og-image.jpg`)
- Run https://pagespeed.web.dev on the live URL (mobile)
- Submit the URL in Google Search Console → URL inspection → Request indexing

---

## SEO notes

- Title, meta description, canonical, Open Graph/Twitter tags and Organization + Service schema are in `index.html`.
- `npm run build` pre-renders the full page into `dist/index.html`, so Google and link previews see all the text without running JavaScript.
- Once FAQ answers are real, you can add FAQPage schema to `index.html` for rich results.
- Add `https://www.mnfst.in/ugc-brands` to the main site's `sitemap.xml` if it has one.

## Project structure

```
data/
  work.json        brands + videos
  content.js       all copy, links, IDs
public/
  images/          logo, brand logos, posters
  videos/          sample MP4s (replace / remove)
  og-image.jpg     social share image (1200×630)
src/
  components/      one file per section
  lib/track.js     GA4 + Meta Pixel events
  lib/links.js     URL helpers (assets, videos, WhatsApp, booking)
  styles.css       theme variables + all styles
  main.jsx         client entry
  entry-server.jsx build-time pre-render
scripts/prerender.mjs
```
