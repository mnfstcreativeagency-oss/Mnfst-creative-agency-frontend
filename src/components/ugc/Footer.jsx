import { useEffect, useState } from 'react';
import { config, footer, stickyBar } from '../../data/ugcContent.js';
import { BookCallButton } from './Buttons.jsx';
import Icon from './Icon.jsx';
import { whatsappUrl } from '../../utils/ugcLinks.js';
import { track } from '../../utils/ugcTrack.js';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>© {new Date().getFullYear()} {footer.text}</p>
        <nav aria-label="Footer">
          <a href={config.mainSiteUrl}>mnfst.in</a>
          <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer">Instagram</a>
          <a href={`mailto:${config.email}`}>{config.email}</a>
        </nav>
      </div>
    </footer>
  );
}

/* Mobile-only bar: appears after the hero, hides when the contact section is on screen. */
export function StickyBar() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.querySelector('.ugc-page .hero');
    const contact = document.getElementById('contact');
    if (!hero || !contact) return;
    let heroOut = false;
    let contactIn = false;
    const update = () => setShow(heroOut && !contactIn);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) heroOut = !e.isIntersecting;
        if (e.target === contact) contactIn = e.isIntersecting;
      });
      update();
    });
    io.observe(hero);
    io.observe(contact);
    return () => io.disconnect();
  }, []);

  return (
    <div className={`sticky-bar ${show ? 'is-visible' : ''}`} inert={!show}>
      <BookCallButton location="sticky_bar" className="sticky-bar__main">{stickyBar.cta}</BookCallButton>
      <a
        className="btn btn--secondary sticky-bar__wa"
        href={whatsappUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp us"
        onClick={() => track('cta_whatsapp', { location: 'sticky_bar' })}
      >
        <Icon name="whatsapp" size={22} />
      </a>
    </div>
  );
}
