import { config, hero } from '../../data/content.js'
import { asset } from '../lib/links.js'
import { BookCallButton } from './Buttons.jsx'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="site-header__logo" href={config.mainSiteUrl} aria-label="MNFST Creative Agency home">
          <img src={asset('images/mnfst-logo.png')} alt="MNFST Creative Agency" width="418" height="182" />
        </a>
        <BookCallButton location="header" variant="primary" className="btn--sm">
          {hero.primaryCta}
        </BookCallButton>
      </div>
    </header>
  )
}
