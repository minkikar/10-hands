import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import Split from './Split.jsx';
import { reduced } from '../lib/whatsapp.js';

const TABS = [
  ['customers', 'For customers', [
    ['Tell us the job', 'Send a WhatsApp message or the enquiry form: the service, your locality, a line about the work. A photo helps.'],
    ['Visit and quote', 'We call back to fix a time. A professional inspects, measures and quotes before any work starts.'],
    ['Work, with materials on call', 'If the job needs materials, 10 HANDS sources them and gets them to the site while the work goes on.'],
    ['Finish and pay', 'You check the work and pay as agreed in your quote. Then tell us how it went.'],
  ]],
  ['pros', 'For professionals', [
    ['Register', 'Share your trade, experience and the areas you work in.'],
    ['Receive jobs', 'Get job requests near you and accept the ones that fit your schedule.'],
    ['Order materials', 'Order the parts you need to the site instead of leaving the job.'],
    ['Track your work', 'Keep your completed jobs and earnings in one place.'],
  ]],
  ['vendors', 'For vendors', [
    ['Register your store', 'Hardware, electrical, plumbing, paint or building materials.'],
    ['List products and prices', 'Share what you stock and at what price.'],
    ['Receive orders', 'Get material orders from jobs running near your store.'],
    ['Pack for dispatch', 'Keep the order ready for the delivery partner to collect.'],
  ]],
  ['riders', 'For delivery partners', [
    ['Receive a request', 'Get pickup requests near you.'],
    ['Collect', 'Pick up the packed order from the partner store.'],
    ['Deliver to site', "Bring it to the customer's home or work site."],
    ['Earn per delivery', 'Get paid for every completed delivery.'],
  ]],
];

const APPS = [
  ['Customer app', 'Booking, quotations, material orders, tracking, payments, ratings'],
  ['Professional app', 'Job requests, quotations, material ordering, earnings'],
  ['Vendor app', 'Product listings, stock, orders and sales'],
  ['Admin dashboard', 'Users, payments, services, vendors, disputes and operations'],
];

export default function HowItWorks() {
  const [active, setActive] = useState(0);
  const panels = useRef(null);
  const tabRefs = useRef([]);
  const [ind, setInd] = useState(null);

  // A single pill slides between tabs instead of each tab flipping its own background.
  useLayoutEffect(() => {
    const place = () => {
      const el = tabRefs.current[active];
      if (el) setInd({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
    };
    place();
    addEventListener('resize', place);
    return () => removeEventListener('resize', place);
  }, [active]);

  const select = (i, focus) => {
    setActive(i);
    if (focus) tabRefs.current[i].focus();
    if (!reduced) requestAnimationFrame(() => {
      const el = panels.current?.querySelector('[role="tabpanel"]:not([hidden])');
      if (el) gsap.fromTo(el.children, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: 'expo.out' });
    });
  };
  const onKey = (e, i) => {
    const n = TABS.length;
    const to = { ArrowRight: (i + 1) % n, ArrowLeft: (i - 1 + n) % n, Home: 0, End: n - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); select(to, true); }
  };

  return (
    <section className="sec paper" id="how" aria-labelledby="how-h">
      <div className="wrap">
        <div className="sec__head">
          <div className="sec__title"><p className="eyebrow">03 · How it works</p><Split id="how-h" text="Four sides, one job done properly" /></div>
          <p className="lede">10 HANDS connects the customer, the professional, the material store and the delivery partner on every job. Today that runs on WhatsApp and phone; the apps come next.</p>
        </div>
        <div className="tabs" role="tablist" aria-label="Who it works for">
          {ind && <span className="tabs__ind" aria-hidden="true" style={{ width: ind.w, height: ind.h, transform: `translate(${ind.x}px, ${ind.y}px)` }} />}
          {TABS.map(([id, label], i) => (
            <button
              key={id} role="tab" id={`t-${id}`} aria-controls={`p-${id}`} aria-selected={active === i}
              tabIndex={active === i ? 0 : -1} ref={(el) => (tabRefs.current[i] = el)}
              onClick={() => select(i)} onKeyDown={(e) => onKey(e, i)}
            >{label}</button>
          ))}
        </div>
        <div className="panels" ref={panels}>
          {TABS.map(([id, , steps], i) => (
            <ol key={id} className="flow" role="tabpanel" id={`p-${id}`} aria-labelledby={`t-${id}`} hidden={active !== i}>
              {steps.map(([b, p]) => <li key={b}><b>{b}</b><p>{p}</p></li>)}
            </ol>
          ))}
        </div>

        <div className="next">
          <div>
            <h3>What we're building next</h3>
            <p>The platform is planned as four apps. None of them is live yet. Bookings today run on WhatsApp, phone and this website.</p>
          </div>
          <ul className="apps">
            {APPS.map(([b, s]) => <li key={b}><b>{b}</b><span>{s}</span><i>Planned</i></li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
