import { renderToString } from 'react-dom/server'
import App from './App.jsx'

/* Used only at build time to pre-render the page to static HTML (SEO + speed). */
export function render() {
  return renderToString(<App />)
}
