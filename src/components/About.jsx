import Icon from './Icon.jsx';
import Split from './Split.jsx';
import { waLink } from '../lib/whatsapp.js';

const BUILT_FOR = ['Homeowners', 'Apartment residents', 'Tenants', 'Property managers', 'Builders', 'Contractors', 'Interior designers', 'Offices', 'Shops and businesses', 'Real-estate companies'];
const PHASES = [
  ['Build the foundation', 'Start with electrical, plumbing, CCTV, AC services and painting. Recruit reliable professionals and onboard the first material vendors.', 'Now', true],
  ['Launch locally', 'Open in a limited area, with bookings through WhatsApp, phone and this website.', 'Now', true],
  ['Prove the one-hour supply', 'Partner with local hardware, electrical, plumbing and building-material shops and test the delivery target within a set radius.', 'Next'],
  ['Build the technology', 'Customer, professional and vendor apps and an admin dashboard, once demand and operations are proven.', 'Later'],
  ['Expand', 'More services, more material categories, larger projects and new cities.', 'Later'],
];

export default function About() {
  return (
    <section className="sec sec--deep" id="about" aria-labelledby="about-h">
      <div className="wrap about">
        <div className="about__a">
          <p className="eyebrow">04 · About</p>
          <Split id="about-h" text="Your home. Our hands." />
          <div className="about__body">
            <p>Getting work done at home in India usually means managing it yourself. You find a worker through a neighbour, wait for them to turn up, then discover they need a part nobody bought. Someone goes to the market, the job pauses, and a two-hour fix takes two days.</p>
            <p>10 HANDS puts the pieces in one place: professionals across ten trades, the stores that stock what they need, and delivery partners who carry it between them. The customer deals with one team, and the professional doesn't lose half a day to a shop run.</p>
            <p>The long-term aim is a full home-services ecosystem, where services are on demand, professionals find steady work, vendors gain customers, deliveries are faster, and a home project can be managed end to end.</p>
          </div>
          <h3 className="mt">Built for</h3>
          <ul className="chips">{BUILT_FOR.map((c) => <li key={c}>{c}</li>)}</ul>
        </div>
        <div className="about__b">
          <div className="glass area" data-glow="">
            <h3>Starting in three places</h3>
            <ul className="cities"><li>Hyderabad</li><li>Secunderabad</li><li>Medak</li></ul>
            <p>The service area opens locality by locality. If you're not sure whether we reach you yet, ask on WhatsApp and we'll tell you straight.</p>
            <a className="btn btn--ghost" href={waLink({ intro: 'Hi 10 HANDS, do you cover my area? My locality is: ' })} target="_blank" rel="noopener"><Icon name="wa" />Check my area</a>
          </div>
          <h3 className="mt">Where we are</h3>
          <ol className="phases">
            {PHASES.map(([b, p, tag, now]) => (
              <li key={b} className={now ? 'is-now' : undefined}><b>{b}</b><p>{p}</p><i>{tag}</i></li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
