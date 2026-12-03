import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Split from './Split.jsx';
import { SERVICES } from '../data/services.js';
import { waLink } from '../lib/whatsapp.js';
import { focusService, canUse3D } from '../three/state.js';

const Scene = lazy(() => import('../three/Scene.jsx'));

// Phones and small tablets: the still-life sits in the flow under the hero copy instead of behind it.
const STACK_QUERY = '(max-width: 56rem)';
function useStacked() {
  const [stacked, setStacked] = useState(() => matchMedia(STACK_QUERY).matches);
  useEffect(() => {
    const mq = matchMedia(STACK_QUERY);
    const on = () => setStacked(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return stacked;
}

export default function Hero() {
  const ref = useRef(null);
  const [service, setService] = useState('');
  const [location, setLocation] = useState('');
  const [hero, setHero] = useState(null);
  const [use3d] = useState(() => canUse3D());
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const stacked = useStacked();

  useEffect(() => setHero(ref.current), []);
  useEffect(() => {
    const el = document.documentElement;
    el.classList.toggle('no-webgl', !use3d || failed);
    el.classList.toggle('webgl-on', ready && !failed);
  }, [use3d, failed, ready]);

  const pick = (name) => { setService(name); focusService(name); };

  const stage = (
    <div className="hero__stage" aria-hidden="true">
      {use3d && !failed && hero && (
        <Suspense fallback={null}>
          <Scene hero={hero} onFail={() => setFailed(true)} onReady={() => setReady(true)} />
        </Suspense>
      )}
      <div className="hero__fallback" />
    </div>
  );

  return (
    <section className="hero" id="top" aria-labelledby="hero-h" ref={ref}>
      {!stacked && stage}
      <div className="wrap hero__grid">
        <div className="hero__copy">
          <Split as="h1" id="hero-h" className="hero__h" text="Every home service. Every material. One platform." />
          <p className="hero__sub" data-rise>
            Book a painter, plumber, electrician or any of seven other trades across Hyderabad, Secunderabad and Medak. When the job needs materials, we bring them to your site too, <strong>targeting one hour</strong>.
          </p>

          {stacked && stage}

          <form
            className="glass starter" data-glow=""
            data-rise
            onSubmit={(e) => {
              e.preventDefault();
              window.open(waLink({ service: service || undefined, location }), '_blank', 'noopener');
            }}
          >
            <div className="starter__row">
              <label className="field">
                <span className="field__l">What needs doing?</span>
                <select className="input" name="service" value={service} onChange={(e) => pick(e.target.value)}>
                  <option value="">Choose a service</option>
                  {SERVICES.map((s) => <option key={s.slug} value={s.name}>{s.name}</option>)}
                </select>
              </label>
              <label className="field">
                <span className="field__l">Your locality</span>
                <input className="input" name="location" placeholder="e.g. Gachibowli" autoComplete="address-level3" value={location} onChange={(e) => setLocation(e.target.value)} />
              </label>
            </div>
            <div className="starter__act">
              <button className="btn btn--primary" type="submit"><Icon name="wa" />Get a quote on WhatsApp</button>
              <a className="lnk" href="#enquire">Or use the enquiry form <Icon name="arrow" /></a>
            </div>
          </form>
        </div>
      </div>
      <div className="wrap hero__foot" data-rise>
        <p className="hero__picks-l">Pick a trade</p>
        <ul className="picks">
          {SERVICES.map((s) => (
            <li key={s.slug}>
              <button type="button" aria-pressed={service === s.name} onClick={() => pick(s.name)}>{s.short}</button>
            </li>
          ))}
        </ul>
        <p className="hero__cities"><Icon name="pin" />Launching in Hyderabad · Secunderabad · Medak</p>
      </div>
    </section>
  );
}
