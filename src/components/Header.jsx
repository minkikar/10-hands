import { useEffect, useState } from 'react';
import Icon from './Icon.jsx';
import { waLink } from '../lib/whatsapp.js';

const NAV = [
  ['services', 'Services'],
  ['materials', '1-hour materials'],
  ['how', 'How it works'],
  ['partners', 'Join as a partner'],
  ['about', 'About'],
  ['enquire', 'Contact'],
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('');

  useEffect(() => {
    const onScroll = () => setScrolled(scrollY > 24);
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    const onKey = (e) => { if (e.key === 'Escape') setOpen(false); };
    addEventListener('keydown', onKey);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setCurrent(en.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    NAV.forEach(([id]) => { const el = document.getElementById(id); if (el) io.observe(el); });
    return () => { removeEventListener('scroll', onScroll); removeEventListener('keydown', onKey); io.disconnect(); };
  }, []);

  return (
    <header className={`bar${scrolled ? ' is-scrolled' : ''}${open ? ' is-open' : ''}`}>
      <div className="bar__in">
        <a className="bar__brand" href="#top" aria-label="10 HANDS, back to top">
          <img src="/10hands-wordmark-white.svg" alt="10 HANDS" width="158" height="25" />
        </a>
        <nav className="bar__nav" id="nav" aria-label="Main">
          {NAV.map(([id, label]) => (
            <a key={id} href={`#${id}`} aria-current={current === id ? 'true' : undefined} onClick={() => setOpen(false)}>{label}</a>
          ))}
        </nav>
        <a className="btn btn--wa bar__wa" href={waLink()} target="_blank" rel="noopener">
          <Icon name="wa" /><span>WhatsApp</span>
        </a>
        <button className="bar__menu" type="button" aria-expanded={open} aria-controls="nav" onClick={() => setOpen((o) => !o)}>
          <Icon name={open ? 'close' : 'menu'} />
          <span className="sr">Menu</span>
        </button>
      </div>
    </header>
  );
}
