import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Icon from './Icon.jsx';
import Split from './Split.jsx';
import { SERVICES } from '../data/services.js';
import { waLink, imgSet, reduced } from '../lib/whatsapp.js';
import { scrollToEl } from '../lib/scroll.js';

const list = (items) => items.map((t) => <li key={t}>{t}</li>);

export default function Services({ selected, onSelect, onPreset }) {
  const panelRef = useRef(null);
  const s = SERVICES.find((x) => x.slug === selected.slug) || SERVICES[0];

  // After an explicit pick (not the initial render), focus the panel and bring it into view.
  useEffect(() => {
    if (!selected.n) return;
    const el = panelRef.current;
    el.focus({ preventScroll: true });
    const r = el.getBoundingClientRect();
    if (r.top > innerHeight * 0.6 || r.top < 0) scrollToEl(el);
    if (!reduced) gsap.fromTo(el.querySelectorAll('.trades__body > *'), { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.05, ease: 'expo.out' });
  }, [selected]);

  return (
    <section className="sec paper" id="services" aria-labelledby="svc-h">
      <div className="wrap">
        <div className="sec__head">
          <div className="sec__title">
            <p className="eyebrow">01 · Services</p>
            <Split id="svc-h" text="Ten trades, one number to message" />
          </div>
          <p className="lede">From a leaking tap to a full interior fit-out. Every service is booked the same way, and every one can pull materials to the site. The five marked <em className="now">Booking now</em> are live first.</p>
        </div>

        <div className="trades">
          <ul className="trades__list">
            {SERVICES.map((sv, i) => (
              <li key={sv.slug}>
                <button type="button" className="trade" aria-pressed={sv.slug === s.slug} aria-controls="service-sheet" onClick={() => onSelect(sv.slug)}>
                  <span className="trade__n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="trade__name">{sv.name}</span>
                  {sv.launch && <span className="now">Booking now</span>}
                  <Icon name="arrow" />
                </button>
              </li>
            ))}
          </ul>

          <article className="trades__view" data-glow="" id="service-sheet" ref={panelRef} aria-live="polite" tabIndex={-1}>
            <figure className="trades__photo">
              <div className="trades__zoom"><img key={s.slug} srcSet={imgSet(s.slug)} sizes="(max-width: 56rem) 100vw, 640px" src={`/img/${s.slug}.webp`} alt={s.alt} width="1200" height="805" decoding="async" /></div>
            </figure>
            <div className="trades__body">
              <div className="trades__top">
                <h3>{s.name}</h3>
                <div className="trades__act">
                  <a className="btn btn--primary" href={waLink({ service: s.name })} target="_blank" rel="noopener"><Icon name="wa" />Enquire on WhatsApp</a>
                  <a className="lnk" href="#enquire" onClick={() => onPreset(s.name)}>Use the form <Icon name="arrow" /></a>
                </div>
              </div>
              <p className="trades__intro">{s.intro}</p>
              <div className="trades__cols">
                <div><h4>Typical jobs</h4><ul className="ticks">{list(s.jobs)}</ul></div>
                <div><h4>Materials we can bring to site</h4><ul className="dots">{list(s.materials)}</ul></div>
                <div><h4>Tell us, for a faster quote</h4><ul className="dots">{list(s.tellUs)}</ul></div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
