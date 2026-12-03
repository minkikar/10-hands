import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Icon from './Icon.jsx';
import { waLink, reduced } from '../lib/whatsapp.js';

gsap.registerPlugin(ScrollTrigger);

const STOPS = [
  ['Order', '0 min', 'You or the professional on your job orders the materials through 10 HANDS.'],
  ['Source', '+5–10 min', 'The order goes to a nearby partner store that has the items in stock.'],
  ['Deliver', '+30–45 min', 'A delivery partner collects the order and brings it to your site.'],
  ['Work continues', '≈ 60 min', 'The professional keeps working. Nobody spends half a day at the hardware shop.'],
];
const MARKS = [0, 0.16, 0.6, 0.96];
const ROUTE = ['Order', 'Source', 'Deliver', 'On site'];
const C = 2 * Math.PI * 86;

// The clock is scrubbed by scroll: pinned beside the copy on desktop, scrubbed in flow on phones.
// With reduced motion it simply shows the finished state.
export default function MaterialRun() {
  const [progress, setProgress] = useState(reduced ? 1 : 0);
  const pin = useRef(null);
  const clock = useRef(null);

  useEffect(() => {
    if (reduced) return undefined;
    const set = (p) => setProgress(Math.round(p * 240) / 240);
    const mm = gsap.matchMedia();
    mm.add('(min-width: 56.01rem)', () => {
      ScrollTrigger.create({ trigger: pin.current, start: 'top top', end: '+=140%', pin: true, scrub: 0.6, onUpdate: (s) => set(s.progress) });
    });
    mm.add('(max-width: 56rem)', () => {
      ScrollTrigger.create({ trigger: clock.current, start: 'top 80%', end: 'bottom 35%', scrub: 0.6, onUpdate: (s) => set(s.progress) });
    });
    // Slow parallax on the photograph
    const img = pin.current.querySelector('.run__media img');
    const par = gsap.fromTo(img, { yPercent: -8 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: pin.current.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
    return () => { mm.revert(); par.scrollTrigger?.kill(); par.kill(); };
  }, []);

  const cur = MARKS.reduce((acc, m, i) => (progress >= m ? i : acc), 0);
  return (
    <section className="run" id="materials" aria-labelledby="run-h">
      <div className="run__pin" ref={pin}>
        <div className="run__media" aria-hidden="true">
          <picture>
            <source media="(max-width: 700px)" srcSet="/img/home-materials-sm.webp" />
            <img src="/img/home-materials.webp" alt="" loading="lazy" width="1200" height="805" />
          </picture>
        </div>
        <div className="wrap run__grid">
          <div className="run__copy">
            <p className="eyebrow">02 · One-hour materials</p>
            <h2 id="run-h">The shop trip, cut out of the job</h2>
            <p className="lede">On most home jobs, work stops while someone goes for a missing part. 10 HANDS connects every job to nearby partner stores and delivery partners, so the materials come to the site instead.</p>
            <a className="btn btn--primary" href={waLink({ service: 'Home Materials' })} target="_blank" rel="noopener"><Icon name="wa" />Order materials on WhatsApp</a>
          </div>
          <div className="glass clock" data-glow="" ref={clock} role="img" aria-label="Order to site in about 60 minutes: order, source, deliver, work continues.">
            <div className="clock__face">
              <svg viewBox="0 0 200 200" aria-hidden="true">
                <circle className="clock__track" cx="100" cy="100" r="86" />
                <circle className="clock__fill" cx="100" cy="100" r="86" style={{ strokeDashoffset: C * (1 - progress) }} />
              </svg>
              <div className="clock__read"><span>{Math.round(progress * 60)}</span><small>min</small></div>
            </div>
            <ol className="stops">
              {STOPS.map(([b, t, p], i) => (
                <li key={b} className={`${progress >= MARKS[i] ? 'is-on' : ''}${i === cur ? ' is-cur' : ''}`}>
                  <b>{b}</b><span>{t}</span><p>{p}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
        <div className="wrap route" aria-hidden="true">
          <div className="route__track">
            <span className="route__fill" style={{ transform: `scaleX(${progress})` }} />
            {ROUTE.map((label, i) => (
              <span key={label} className={`route__node${progress >= MARKS[i] ? ' is-on' : ''}`} style={{ left: `${MARKS[i] * 100}%` }}>
                <i />
                <b>{label}</b>
              </span>
            ))}
            <span className="route__rider" style={{ left: `${progress * 100}%` }} />
          </div>
        </div>
      </div>

      <div className="wrap run__more">
        <div className="run__bom">
          <h3>What usually goes missing mid-job</h3>
          <table className="bom">
            <thead><tr><th scope="col">Trade</th><th scope="col">Typical run</th></tr></thead>
            <tbody>
              <tr><th scope="row">Electrician</th><td>FR wire, modular switches, MCBs</td></tr>
              <tr><th scope="row">Plumber</th><td>CPVC pipe, taps, elbows and valves</td></tr>
              <tr><th scope="row">Painter</th><td>Emulsion, putty, rollers and brushes</td></tr>
              <tr><th scope="row">CCTV technician</th><td>Cat6 / coaxial cable, connectors, cameras</td></tr>
              <tr><th scope="row">Gypsum installer</th><td>Boards, GI channels, screws</td></tr>
            </tbody>
          </table>
        </div>
        <div className="run__fine">
          <h3>The fine print, in plain words</h3>
          <ul className="ticks">
            <li>The one-hour figure is a target, not a guarantee. It applies to items a partner store near your site has in stock.</li>
            <li>It applies inside the active service area, which is opening locality by locality across Hyderabad, Secunderabad and Medak.</li>
            <li>Before you confirm, we tell you the price and the expected arrival time. If an item isn't available locally, you'll know the real time first.</li>
            <li>Bulky loads (large tile quantities, long pipe runs, gypsum boards) may need a small vehicle and take longer. We'll say so upfront.</li>
          </ul>
          <h3 className="mt">Who can order</h3>
          <ul className="ticks">
            <li>Customers: for a job a 10 HANDS professional is doing, or for your own worker.</li>
            <li>Professionals on a 10 HANDS job: order mid-job instead of leaving the site.</li>
            <li>Contractors and builders: ask us about repeat site orders.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
