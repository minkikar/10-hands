import Icon from './Icon.jsx';
import Split from './Split.jsx';
import { waLink } from '../lib/whatsapp.js';

const ROLES = [
  {
    title: 'Service professionals',
    lede: 'Electricians, plumbers, painters, CCTV and AC technicians, tile masons, railing fabricators, gypsum installers, carpenters and interior teams.',
    get: ['Job requests from customers near you', 'Materials ordered to your site, so no shop runs mid-job', 'Accept the jobs that fit your schedule', 'A record of your work and earnings as the platform grows'],
    send: ['Your trade and years of experience', 'Areas you can travel to', 'Whether you work alone or with a team', 'A few photos of past work, if you have them'],
    wa: "Hi 10 HANDS, I'd like to register as a service professional.\nTrade: \nExperience: \nAreas I work in: ",
    preset: 'Register as a service professional',
  },
  {
    title: 'Material vendors',
    lede: 'Hardware, electrical, plumbing, paint, tile and building-material stores in Hyderabad, Secunderabad and Medak.',
    get: ['Orders from jobs running near your store', 'Your products and prices listed on 10 HANDS', 'Pickups handled by delivery partners', 'Repeat orders from professionals on the platform'],
    send: ['Store name and location', 'Categories you stock', 'Opening hours', 'A contact for order confirmations'],
    wa: "Hi 10 HANDS, I'd like to register my store as a material vendor.\nStore name: \nLocation: \nCategories: ",
    preset: 'Register as a material vendor',
  },
  {
    title: 'Delivery partners',
    lede: 'Two-wheeler and small-vehicle riders who know their area and can move material orders from store to site.',
    get: ['Pickup requests close to you', 'Short store-to-site runs', 'Earnings for every completed delivery', 'Work that fits around your hours'],
    send: ['Your area', 'Vehicle type (two-wheeler, auto, mini-truck)', 'Hours you are available', 'Driving licence (we will ask for it later)'],
    wa: "Hi 10 HANDS, I'd like to join as a delivery partner.\nArea: \nVehicle: \nAvailable hours: ",
    preset: 'Register as a delivery partner',
  },
];

export default function Partners({ onPreset }) {
  return (
    <section className="sec paper" id="partners" aria-labelledby="partners-h">
      <div className="wrap">
        <div className="sec__head">
          <div className="sec__title">
            <p className="eyebrow">05 · Partners</p>
            <Split id="partners-h" text="Bring your hands, your shop or your bike" />
          </div>
          <p className="lede">10 HANDS works only as well as the professionals, stores and riders behind it. We're onboarding all three in Hyderabad, Secunderabad and Medak for launch.</p>
        </div>
        <div className="roles">
          {ROLES.map((r, i) => (
            <article key={r.title} className="role">
              <header className="role__head">
                <span className="role__n">{String(i + 1).padStart(2, '0')}</span>
                <h3>{r.title}</h3>
                <p className="role__lede">{r.lede}</p>
              </header>
              <div><h4>What you get</h4><ul className="ticks">{r.get.map((t) => <li key={t}>{t}</li>)}</ul></div>
              <div><h4>What to send us</h4><ul className="dots">{r.send.map((t) => <li key={t}>{t}</li>)}</ul></div>
              <div className="role__act">
                <a className="btn btn--primary" href={waLink({ intro: r.wa })} target="_blank" rel="noopener"><Icon name="wa" />Register on WhatsApp</a>
                <a className="lnk" href="#enquire" onClick={() => onPreset(r.preset)}>Or use the form <Icon name="arrow" /></a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
