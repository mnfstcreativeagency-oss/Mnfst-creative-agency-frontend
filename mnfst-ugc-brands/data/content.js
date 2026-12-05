/* =====================================================================
   ALL PAGE COPY + LINKS + IDs LIVE IN THIS FILE.
   Edit text here; the layout picks it up automatically.
   Anything written as [ADD: ...] shows on the page as a highlighted
   placeholder until you replace it with the real value.
   Brands and videos live in data/work.json.
   ===================================================================== */

/* ---------- Links, IDs and endpoints ---------- */
export const config = {
  // Calendly (or any booking) link for "Book a strategy call".
  // While this still contains [ADD, the buttons scroll to the contact form instead.
  bookCallUrl: 'https://calendly.com/mnfst-creativeagency/30min',

  // WhatsApp number in international format, digits only (91 = India).
  whatsappNumber: '919502183045', // +91 95021 83045
  whatsappMessage: "Hi MNFST, I'd like to talk about UGC videos for my brand.",

  email: 'hello@mnfst.agency',
  instagramUrl: 'https://www.instagram.com/mnfst.ca',
  mainSiteUrl: 'https://www.mnfst.in',

  // Form endpoint. Works with Formspree (https://formspree.io/f/xxxxxx),
  // Getform, Basin, or a Google Apps Script web-app URL (see README).
  // While this still contains [ADD, submissions are only logged in the browser console.
  formEndpoint: '[ADD: form endpoint URL]',

  // Analytics. Leave as-is to disable; paste real IDs to switch on.
  gaMeasurementId: 'G-XXXXXXXXXX', // Google Analytics 4
  metaPixelId: '000000000000000', // Meta Pixel

  // Where videos are hosted. A video "src" in work.json that is NOT a full
  // https:// URL is appended to this. '' = files in /public/videos.
  // Examples:
  //   Bunny:      'https://YOUR-PULL-ZONE.b-cdn.net/ugc/'
  //   Cloudinary: 'https://res.cloudinary.com/YOUR-CLOUD/video/upload/q_auto,f_auto/ugc/'
  videoBaseUrl: '',
}

/* ---------- 1. Hero ---------- */
/*
  Alternative headlines (swap into hero.headline / hero.headlineAccent):
    1. "Creator videos built to convert," / "not just to look good."
    2. "Scroll-stopping UGC," / "made for your ad account."
    3. "More winning ads." / "Fewer pretty videos that don't perform."
*/
export const hero = {
  eyebrow: 'Performance UGC · MNFST Creative Agency',
  headline: 'UGC that sells,',
  headlineAccent: 'not just scrolls.',
  subheadline:
    'We create creator-led UGC videos for brands, built for Meta, Instagram and YouTube ads and delivered at the volume your creative testing needs.',
  primaryCta: 'Book a strategy call',
  secondaryCta: 'See our work',
  logosLabel: 'UGC we have produced for',
}

/* ---------- 2. Proof numbers ---------- */
export const proof = [
  { value: '400+', label: 'UGC videos for Sri Mandir' },
  { value: '[ADD: total videos]', label: 'Videos delivered' },
  { value: '[ADD: brands]', label: 'Brands served' },
  { value: '[ADD: languages]', label: 'Languages' },
  { value: '[ADD: creators in network]', label: 'Creators in network' },
]

/* ---------- 3. Positioning ---------- */
export const positioning = {
  eyebrow: 'The problem',
  title: "Why most UGC doesn't perform",
  problem:
    "Most UGC is made to look nice. It's well lit, on-brand and forgettable. It doesn't stop the scroll in the first two seconds, and it isn't written to get anyone to install, sign up or buy.",
  solution:
    'MNFST builds every video around a hook, a clear script and your ad objective. Then we make enough variations for your team to test what actually wins.',
  pillars: [
    { title: 'Hook-first scripting', text: 'Every script starts with the first 2–3 seconds. We write several hooks per concept so you can test openings, not just ads.' },
    { title: 'Creator casting that fits', text: 'Creators are matched to your audience by age, language, region and vibe, so the video feels native in the feed.' },
    { title: 'Volume for creative testing', text: 'Variations of hooks, CTAs, lengths and formats from one shoot, ready to drop into your testing structure.' },
    { title: 'Fast turnaround', text: 'A clear brief-to-delivery process with timelines agreed up front. Turnaround: [ADD: typical days from brief to delivery].' },
  ],
}

/* ---------- 4. Our work ---------- */
export const work = {
  eyebrow: 'Our work',
  title: 'UGC we have made for real brands',
  intro: 'Open any video to watch it with sound.',
  allLabel: 'All',
  videosLabel: 'videos',
  formatsLabel: 'Formats',
  categoryLabel: 'Category',
  whatWeMadeLabel: 'What we made',
}

/* ---------- 5. What we make ---------- */
export const formats = {
  eyebrow: 'What we make',
  title: 'Every UGC format your ad account needs',
  items: [
    { icon: 'star', title: 'Testimonial / review', text: 'Real-feeling creator reviews that build trust and handle objections.' },
    { icon: 'box', title: 'Product demo & unboxing', text: 'Show the product working, up close, in a creator’s hands.' },
    { icon: 'bolt', title: 'Problem–solution', text: 'Open on the pain point, land on your product as the fix.' },
    { icon: 'globe', title: 'Regional-language UGC', text: 'Creators who speak your audience’s language, not just Hindi and English.' },
    { icon: 'split', title: 'Hook variations for A/B testing', text: 'Multiple openings per video so you can find the hook that wins.' },
    { icon: 'phone', title: 'App walkthroughs', text: 'Screen-plus-creator videos that make installs feel easy.' },
  ],
}

/* ---------- 6. Process ---------- */
export const process = {
  eyebrow: 'How we work',
  title: 'From brief to ready-to-run ads',
  steps: [
    { title: 'Brief', text: 'Your product, audience, ad objective and what has worked before.' },
    { title: 'Scripts & hooks', text: 'Scripts and multiple hooks per concept, shared for your approval.' },
    { title: 'Creator casting', text: 'Shortlisted creators matched to your audience. You approve the final pick.' },
    { title: 'Shoot', text: 'Creators shoot to the approved script and shot list.' },
    { title: 'Edit & variations', text: 'Edits with captions, plus hook, CTA and length variations.' },
    { title: 'Delivery', text: 'Ad-ready files in the right ratios, named and organised for upload.' },
  ],
}

/* ---------- 7. Two ways to work with us ---------- */
export const workWithUs = {
  eyebrow: 'Work with us',
  title: 'Two ways to work with MNFST',
  options: [
    {
      tag: 'For brands',
      title: 'Direct UGC production',
      text: 'For D2C brands, apps, marketplaces and service businesses running paid social.',
      points: [
        'Strategy, scripts, creators, shoot and edit in one place',
        'Hook and CTA variations built for testing',
        'Regional-language creators on request',
        'Monthly volume: [ADD: packages or minimum per month]',
      ],
      cta: 'Book a strategy call',
      ctaType: 'book',
    },
    {
      tag: 'For agencies',
      title: 'White-label UGC production',
      text: 'For performance and creative agencies that need a reliable UGC partner behind the scenes.',
      points: [
        'White-label: your client sees your agency, not ours',
        'Built for volume: we have delivered 400+ videos on a single account',
        'Works to your briefs, brand guidelines and review process',
        'Capacity: [ADD: videos per month you can take on]',
      ],
      cta: 'Talk on WhatsApp',
      ctaType: 'whatsapp',
    },
  ],
}

/* ---------- 8. FAQ ---------- */
export const faq = {
  eyebrow: 'FAQ',
  title: 'Questions brands ask us',
  items: [
    { q: 'How long does it take to get videos?', a: '[ADD: typical turnaround, e.g. scripts in X days, first videos Y days after script approval].' },
    { q: 'How do you choose creators?', a: 'We shortlist creators from our network who match your audience by age, language, region and style, and share profiles for your approval before the shoot. [ADD: anything else about your casting process].' },
    { q: 'Which languages do you produce in?', a: '[ADD: list of languages you can produce in].' },
    { q: 'Who owns the videos? Can we run them as ads?', a: '[ADD: your usage-rights terms, e.g. paid-ads usage, duration, whitelisting / partnership ads].' },
    { q: 'Is there a minimum order?', a: '[ADD: minimum order or starting package].' },
    { q: 'How many revisions do we get?', a: '[ADD: number of revision rounds included and what counts as a revision].' },
  ],
}

/* ---------- 9. Final CTA + form ---------- */
export const finalCta = {
  title: 'Ready to scale your ad creatives?',
  text: 'Tell us what you are running and how many creatives you need. We will come back with a plan.',
  bookCta: 'Book a call',
  whatsappCta: 'WhatsApp us',
  form: {
    title: 'Or send us your details',
    name: 'Your name',
    brand: 'Brand / company',
    website: 'Website or app link',
    need: 'Monthly creative need',
    needOptions: ['Under 10 videos', '10–30 videos', '30–60 videos', '60+ videos', 'Not sure yet'],
    contact: 'Phone or email',
    submit: 'Send',
    sending: 'Sending…',
    success: 'Thanks! We will get back to you shortly.',
    error: 'Something went wrong. Please try WhatsApp or email us instead.',
  },
}

export const footer = {
  text: 'MNFST Creative Agency',
}

/* ---------- Sticky mobile bar ---------- */
export const stickyBar = { cta: 'Book a strategy call' }
