import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Self-hosted fonts (same as mnfst.in): no Google Fonts request, faster first paint.
import '@fontsource/space-grotesk/latin-700.css'
import '@fontsource/dm-sans/latin-400.css'
import '@fontsource/dm-sans/latin-500.css'
import '@fontsource/dm-sans/latin-700.css'
import './styles.css'
import App from './App.jsx'
import { loadAnalytics } from './lib/track.js'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production build pre-renders the HTML (scripts/prerender.mjs), so we
// "hydrate" it. In dev the root is empty, so we render normally.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)

loadAnalytics()
