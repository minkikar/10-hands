import { SERVICES } from '../data/services.js';
import { SITE } from '../config.js';
import { waLink } from '../lib/whatsapp.js';

export default function Footer({ onOpenService }) {
  return (
    <footer className="foot">
      <div className="wrap foot__grid">
        <div className="foot__brand">
          <img src="/10hands-wordmark-white.svg" alt="10 HANDS" width="220" height="35" loading="lazy" />
          <p>Every home service. Every material. One platform.</p>
        </div>
        <nav aria-label="Services">
          <p className="foot__h">Services</p>
          <ul>
            {SERVICES.map((s) => (
              <li key={s.slug}><a href="#services" onClick={() => onOpenService(s.slug)}>{s.name}</a></li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Platform">
          <p className="foot__h">Platform</p>
          <ul>
            <li><a href="#materials">1-hour material delivery</a></li>
            <li><a href="#how">How it works</a></li>
            <li><a href="#partners">Join as a professional</a></li>
            <li><a href="#partners">Become a vendor</a></li>
            <li><a href="#partners">Deliver with us</a></li>
            <li><a href="#about">About 10 HANDS</a></li>
          </ul>
        </nav>
        <div>
          <p className="foot__h">Contact</p>
          <ul>
            <li><a href={waLink()} target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a href={SITE.phoneHref}>{SITE.phoneDisplay}</a></li>
            <li><a href="#enquire">Enquiry form</a></li>
          </ul>
          <p className="foot__status">Launching. Bookings by WhatsApp and phone.</p>
        </div>
      </div>
      <div className="wrap foot__base">
        <p>© {new Date().getFullYear()} 10 HANDS. Home services &amp; material supply, Hyderabad.</p>
        <p>Your home. Our hands.</p>
      </div>
    </footer>
  );
}
