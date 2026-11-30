/* 10 HANDS — site script. Vanilla JS; Three.js and GSAP load from CDN. */

/* =========================================================================
   1. Configuration: change these before launch
   ========================================================================= */
const SITE = {
  // WhatsApp number, international format, digits only. ⚠ PLACEHOLDER: replace before launch.
  whatsappNumber: '91XXXXXXXXXX',
  phoneDisplay: '+91 XXXXX XXXXX',
  phoneHref: 'tel:+91XXXXXXXXXX',
  // Optional form service (Formspree, Web3Forms…). Empty = the form hands the enquiry to WhatsApp.
  formEndpoint: '',
  web3formsKey: '',
};

/* =========================================================================
   2. Content
   ========================================================================= */
const SERVICES = [
  { slug: 'electrical', name: 'Electrical', short: 'Electrical', launch: true,
    line: 'Wiring, switches, lights, fans, MCBs and DB upgrades.',
    intro: 'From a dead switchboard to rewiring a 30-year-old flat. The electrician traces the fault, explains the fix and the cost before starting, and works to safe wiring practice.',
    jobs: ['Switch, socket and switchboard repair', 'Light, fan and chandelier installation', 'New wiring and full rewiring', 'MCB, RCCB and distribution board upgrades', 'Inverter and UPS connections', 'Earthing checks and fault finding'],
    materials: ['FR / FRLS copper wire', 'Modular switches and sockets', 'MCBs, RCCBs and DB boxes', 'PVC conduit and accessories', 'LED panels and fittings', 'Ceiling fans and regulators'],
    tellUs: ['What has stopped working', 'New points needed, and how many', 'Age of the existing wiring, if known', 'Any burning smell or tripping (tell us urgently)'],
    alt: 'Electrician fitting modular switches into a wall switchboard in a newly finished apartment' },
  { slug: 'plumbing', name: 'Plumbing', short: 'Plumbing', launch: true,
    line: 'Leaks, blockages, bathroom fittings, motors and new pipelines.',
    intro: 'A leaking kitchen tap, a blocked floor trap, or a full bathroom refit. A plumber diagnoses on site, and when a part is missing it is ordered to the site instead of the job stopping for the day.',
    jobs: ['Tap, mixer and shower leaks', 'Blocked drains, floor traps and sinks', 'Bathroom and kitchen fittings', 'Geyser, motor and pressure pump installation', 'Concealed and external CPVC / PVC lines', 'Overhead tank and sump connections'],
    materials: ['CPVC, UPVC and PVC pipes', 'Elbows, tees, unions and valves', 'Taps, mixers and health faucets', 'Solvent cement and Teflon tape', 'Flexible connection pipes', 'Floor traps and waste couplings'],
    tellUs: ['What is leaking or blocked', 'Bathroom, kitchen or outdoor', 'Concealed or open pipeline', 'Photos, if you can share them on WhatsApp'],
    alt: 'Plumber fitting a chrome mixer tap under a kitchen sink' },
  { slug: 'painting', name: 'Painting', short: 'Painting', launch: true,
    line: 'Interior and exterior repaints, putty, texture and waterproof coats.',
    intro: 'Repainting a 2BHK before a tenant moves in, refreshing one feature wall, or waterproofing a terrace before the monsoon. A painting crew inspects the walls, measures the area and quotes before any work starts. Paint, putty and rollers come to the site with the crew.',
    jobs: ['Full home repainting: interior and exterior', 'Wall putty, primer and crack filling', 'Texture and feature walls', 'Wood and metal enamel for doors, grills and gates', 'Terrace and exterior waterproof coatings', 'Touch-ups after plumbing or electrical work'],
    materials: ['Emulsion and enamel paints', 'Wall putty and primer', 'Rollers, brushes, trays', 'Masking tape and sheets', 'Sandpaper and scrapers', 'Waterproofing compounds'],
    tellUs: ['Rooms or area to paint', 'Fresh coat or repaint over old paint', 'Any dampness or cracks', 'Preferred shade or brand, if any'],
    alt: 'Painter rolling a fresh coat of white paint onto a living-room wall' },
  { slug: 'ac-services', name: 'AC Services', short: 'AC', launch: true,
    line: 'Installation, servicing, gas top-up, repair and uninstallation.',
    intro: 'Before summer arrives in Hyderabad, an AC that only blows air is an emergency. Technicians handle split and window units across major brands: deep cleaning, gas charging, PCB faults and fresh installations with copper piping.',
    jobs: ['Split and window AC installation', 'Wet servicing and deep cleaning', 'Gas leak detection and refilling', 'Cooling, noise and water-leak repairs', 'Uninstallation and re-installation when shifting', 'Stabiliser and dedicated power point setup'],
    materials: ['Copper piping and insulation', 'Outdoor unit stands', 'Drain pipes', 'Refrigerant gas', 'Capacitors and spares', 'Stabilisers'],
    tellUs: ['Split or window, and tonnage', 'Brand and age', 'The problem, or install / service', 'Floor and outdoor unit location'],
    alt: 'AC technician servicing a split air-conditioner on a bedroom wall' },
  { slug: 'cctv', name: 'CCTV Installation', short: 'CCTV', launch: true,
    line: 'Camera installation, DVR/NVR setup, mobile viewing and maintenance.',
    intro: 'Cameras for a gated villa, a ground-floor shop or the staircase of an apartment block. The technician surveys camera positions, plans the cable runs and sets up live viewing on your phone before leaving the site.',
    jobs: ['New CCTV installation: homes, shops, offices', 'IP and HD analog camera setup', 'DVR / NVR configuration and storage sizing', 'Mobile app live view setup', 'Shifting, repairing and re-cabling old systems', 'Video door phones and intercoms'],
    materials: ['Dome and bullet cameras', 'DVR / NVR units and hard disks', 'Coaxial and Cat6 cable', 'BNC / RJ45 connectors', 'SMPS power supplies', 'Casing, clamps and junction boxes'],
    tellUs: ['Number of camera points', 'Indoor, outdoor or both', 'Existing system to replace or new', 'Recording days needed'],
    alt: 'Technician mounting a dome CCTV camera on the outside wall of a home' },
  { slug: 'home-materials', name: 'Home Materials', short: 'Materials', launch: true,
    line: 'Hardware, electrical, plumbing and building materials to your site.',
    intro: 'Order the materials on their own, for your own worker or for a job already running. 10 HANDS routes the order to a nearby partner store and a delivery partner brings it to the site, targeting one hour within the service area.',
    jobs: ['Electrical and plumbing materials', 'Paint and painting tools', 'Hardware, fasteners and tools', 'Tiles, adhesive and grout', 'Gypsum boards and channels', 'Small building materials'],
    materials: ['Wires, switches, MCBs', 'Pipes, fittings, taps', 'Paint, putty, rollers', 'Cable, connectors, cameras', 'Gypsum boards, screws, channels', 'Hand tools and consumables'],
    tellUs: ['Item list (a photo of a handwritten list is fine)', 'Brand, if specific', 'Site address and landmark', 'Who receives it at site'],
    alt: 'Delivery partner unloading boxes of materials at an apartment entrance' },
  { slug: 'railing-works', name: 'Railing Works', short: 'Railings', launch: false,
    line: 'Steel, MS and glass railings for balconies, staircases and terraces.',
    intro: 'Stainless-steel balcony railings, MS staircase grills, glass-and-steel terrace edges. Fabricators measure on site, share the design and finish, fabricate, then install and finish cleanly.',
    jobs: ['Balcony and terrace railings', 'Staircase handrails and balustrades', 'SS 304 and MS fabrication', 'Glass railings with steel fittings', 'Window and door safety grills', 'Gates and repair welding'],
    materials: ['SS 304 / 202 pipes and sections', 'MS sections and flats', 'Toughened glass and clamps', 'Anchor fasteners', 'Welding consumables', 'Primer and enamel finish'],
    tellUs: ['Location and running length', 'Steel, MS or glass', 'Design preference or reference photo', 'Floor level and access'],
    alt: 'Fabricator installing a stainless-steel balcony railing' },
  { slug: 'interior-designing', name: 'Interior Designing', short: 'Interiors', launch: false,
    line: 'Planning, modular kitchens, wardrobes, furnishing and execution.',
    intro: 'For a new flat handover or a full makeover. A designer plans the space with you, then the same platform runs carpentry, electrical, false ceiling, painting and materials, so one team is accountable from drawing to handover.',
    jobs: ['Space planning and 2D / 3D design', 'Modular kitchens and wardrobes', 'TV units, study and storage', 'Furnishing, curtains and soft decor', 'Turnkey execution with all trades', 'Single-room and full-home makeovers'],
    materials: ['Plywood, MDF and laminates', 'Hardware: hinges, channels, handles', 'Edge banding and adhesives', 'Lighting and profiles', 'Curtains and blinds', 'Decor fittings'],
    tellUs: ['Property type and size (e.g. 3BHK, 1,650 sq ft)', 'Rooms in scope', 'Possession date or timeline', 'Rough budget range'],
    alt: 'Interior designer reviewing finish samples beside a new wardrobe' },
  { slug: 'tiles-flooring', name: 'Tiles & Flooring', short: 'Tiles', launch: false,
    line: 'Floor and wall tiling, bathroom tiling, regrouting and replacement.',
    intro: 'Vitrified floors, anti-skid bathroom tiles, kitchen dados and broken-tile replacement. Tile masons check levels and wastage before work starts, so tile, adhesive and grout are ordered once, in the right quantity.',
    jobs: ['Vitrified and ceramic floor tiling', 'Bathroom wall and floor tiling', 'Kitchen dado and backsplash', 'Broken tile replacement', 'Regrouting and epoxy grouting', 'Granite and marble fixing'],
    materials: ['Floor and wall tiles', 'Tile adhesive', 'Cement and sand', 'Grout and epoxy grout', 'Spacers and levelling clips', 'Tile edge trims'],
    tellUs: ['Area in sq ft', 'Floor, wall or bathroom', 'New, or replacing old tiles', 'Tile already bought, or needed'],
    alt: 'Tile mason laying a large grey vitrified floor tile' },
  { slug: 'gypsum-false-ceiling', name: 'Gypsum & False Ceilings', short: 'Gypsum', launch: false,
    line: 'False ceilings, cove lighting, partitions and decorative gypsum.',
    intro: 'A gypsum false ceiling with cove lights in the living room, a partition for a home office, or a damaged panel to replace. Installers mark the ceiling plan with you, frame it with GI channels, and finish ready for paint.',
    jobs: ['Gypsum board false ceilings', 'Cove and profile lighting ceilings', 'POP and grid ceilings', 'Gypsum partitions and wall panelling', 'Damaged panel and crack repairs', 'Ceiling light cut-outs and access panels'],
    materials: ['Gypsum boards', 'GI channels and ceiling sections', 'Screws and fasteners', 'Jointing compound and tape', 'Cornice and trims', 'Light cut-out tools'],
    tellUs: ['Room and ceiling area', 'Design: plain, cove or layered', 'Lighting points planned', 'Ceiling height'],
    alt: 'Installer fixing a gypsum board to a false-ceiling frame' },
];
const PARTNER_TYPES = ['Register as a service professional', 'Register as a material vendor', 'Register as a delivery partner'];

/* =========================================================================
   3. Helpers
   ========================================================================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const root = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;

function enquiryMessage(d = {}) {
  const lines = [d.intro || (d.service ? `Hi 10 HANDS, I'd like to enquire about ${d.service}.` : "Hi 10 HANDS, I'd like to make an enquiry.")];
  const filled = [['Name', d.name], ['Phone', d.phone], ['Location', d.location], ['Work needed', d.description]].filter(([, v]) => v && v.trim());
  if (filled.length) { lines.push(''); filled.forEach(([k, v]) => lines.push(`${k}: ${v.trim()}`)); }
  return lines.join('\n');
}
function waLink(d = {}) {
  const number = SITE.whatsappNumber.replace(/[^\dX]/gi, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(enquiryMessage(d))}`;
}
const imgSet = (slug) => `assets/img/${slug}-sm.webp 640w, assets/img/${slug}.webp 1200w`;

/* =========================================================================
   4. Static wiring: links, selects, cards
   ========================================================================= */
function wireLinks() {
  $$('[data-wa]').forEach((a) => {
    a.href = a.dataset.waText ? waLink({ intro: a.dataset.waText }) : waLink({ service: a.dataset.waService });
  });
  $$('[data-tel]').forEach((a) => (a.href = SITE.phoneHref));
  $$('[data-phone-text]').forEach((s) => (s.textContent = SITE.phoneDisplay));
  $$('[data-year]').forEach((s) => (s.textContent = new Date().getFullYear()));
}

function buildSelects() {
  const starter = $('[data-starter-service]');
  SERVICES.forEach((s) => starter.add(new Option(s.name, s.name)));

  const form = $('[data-form-service]');
  form.add(new Option('Choose a service', ''));
  const g1 = document.createElement('optgroup'); g1.label = 'Home services';
  SERVICES.forEach((s) => g1.append(new Option(s.name, s.name)));
  const g2 = document.createElement('optgroup'); g2.label = 'Join 10 HANDS';
  PARTNER_TYPES.forEach((p) => g2.append(new Option(p, p)));
  form.append(g1, g2, new Option('Something else / not sure', 'Something else'));

  const foot = $('[data-foot-services]');
  foot.innerHTML = SERVICES.map((s) => `<li><a href="#services" data-open="${s.slug}">${esc(s.name)}</a></li>`).join('');
}

function buildPicks() {
  const ul = $('[data-picks]');
  ul.innerHTML = SERVICES.map((s) => `<li><button type="button" aria-pressed="false" data-pick="${esc(s.name)}">${esc(s.short)}</button></li>`).join('');
  const select = $('[data-starter-service]');
  const sync = () => $$('[data-pick]', ul).forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pick === select.value)));
  ul.addEventListener('click', (e) => {
    const b = e.target.closest('[data-pick]');
    if (!b) return;
    select.value = b.dataset.pick;
    sync();
    scene.focusService?.(SERVICES.findIndex((s) => s.name === b.dataset.pick));
  });
  select.addEventListener('change', sync);

  $('[data-starter]').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = e.currentTarget;
    window.open(waLink({ service: f.service.value || undefined, location: f.location.value }), '_blank', 'noopener');
  });
}

function buildServices() {
  const bento = $('[data-bento]');
  const size = (i) => (i === 0 ? 'card--xl' : i === 5 || i >= 8 ? 'card--wide' : '');
  bento.innerHTML = SERVICES.map((s, i) => `
    <button class="card ${size(i)}" type="button" aria-pressed="false" aria-controls="service-sheet" data-svc="${s.slug}" data-tilt>
      <img srcset="${imgSet(s.slug)}" sizes="(max-width: 640px) 50vw, (max-width: 1100px) 33vw, 25vw"
           src="assets/img/${s.slug}.webp" alt="${esc(s.alt)}" width="1200" height="805" loading="lazy" decoding="async" />
      <span class="card__cap">
        <span class="card__name">${esc(s.name)}${s.launch ? ' <span class="now">Booking now</span>' : ''}</span>
        <span class="card__line">${esc(s.line)}</span>
      </span>
    </button>`).join('');

  const sheet = $('[data-sheet]');
  const render = (slug, scroll) => {
    const s = SERVICES.find((x) => x.slug === slug) || SERVICES[0];
    $$('.card', bento).forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.svc === s.slug)));
    const list = (items) => items.map((t) => `<li>${esc(t)}</li>`).join('');
    sheet.innerHTML = `
      <div class="sheet__top">
        <h3>${esc(s.name)}</h3>
        <div class="sheet__act">
          <a class="btn btn--primary" href="${waLink({ service: s.name })}" target="_blank" rel="noopener"><svg class="ic"><use href="#i-wa"/></svg>Enquire on WhatsApp</a>
          <a class="lnk" href="#enquire" data-preset="${esc(s.name)}">Use the form <svg class="ic"><use href="#i-arrow"/></svg></a>
        </div>
        <p class="sheet__intro">${esc(s.intro)}</p>
      </div>
      <div class="sheet__cols">
        <div><h4>Typical jobs</h4><ul class="ticks">${list(s.jobs)}</ul></div>
        <div><h4>Materials we can bring to site</h4><ul class="dots">${list(s.materials)}</ul></div>
        <div><h4>Tell us, for a faster quote</h4><ul class="dots">${list(s.tellUs)}</ul></div>
      </div>`;
    if (scroll) {
      sheet.focus({ preventScroll: true });
      const r = sheet.getBoundingClientRect();
      if (r.top > innerHeight * 0.6 || r.top < 0) sheet.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
      if (window.gsap && !reduced) gsap.fromTo(sheet.children, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.06, ease: 'expo.out' });
    }
  };
  render(SERVICES[0].slug, false);
  bento.addEventListener('click', (e) => {
    const c = e.target.closest('[data-svc]');
    if (c) render(c.dataset.svc, true);
  });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-open]');
    if (a) { e.preventDefault(); render(a.dataset.open, true); }
  });
}

/* =========================================================================
   5. Header, menu, tabs, presets
   ========================================================================= */
function wireChrome() {
  const bar = $('[data-bar]');
  const onScroll = () => bar.classList.toggle('is-scrolled', scrollY > 24);
  onScroll();
  addEventListener('scroll', onScroll, { passive: true });

  const btn = $('[data-menu]');
  const setOpen = (open) => {
    bar.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
    $('[data-menu-open]', btn).hidden = open;
    $('[data-menu-close]', btn).hidden = !open;
  };
  btn.addEventListener('click', () => setOpen(!bar.classList.contains('is-open')));
  $$('#nav a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && bar.classList.contains('is-open')) { setOpen(false); btn.focus(); } });

  // Current-section highlight
  const links = new Map($$('#nav a').map((a) => [a.getAttribute('href').slice(1), a]));
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      const a = links.get(en.target.id);
      if (a && en.isIntersecting) { links.forEach((l) => l.removeAttribute('aria-current')); a.setAttribute('aria-current', 'true'); }
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  links.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });

  // Tabs (roving focus)
  const tabs = $$('[data-tabs] [role="tab"]');
  const select = (t, focus) => {
    tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
    const panel = document.getElementById(t.getAttribute('aria-controls'));
    if (window.gsap && !reduced) gsap.fromTo(panel.children, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.55, stagger: 0.07, ease: 'expo.out' });
  };
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t));
    t.addEventListener('keydown', (e) => {
      const n = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (n) { e.preventDefault(); select(tabs[(i + n + tabs.length) % tabs.length], true); }
      if (e.key === 'Home') { e.preventDefault(); select(tabs[0], true); }
      if (e.key === 'End') { e.preventDefault(); select(tabs[tabs.length - 1], true); }
    });
  });

  // "Use the form" links preselect the category
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-preset]');
    if (!a) return;
    const sel = $('[data-form-service]');
    sel.value = a.dataset.preset;
    sel.dispatchEvent(new Event('input', { bubbles: true }));
  });
}

/* =========================================================================
   6. Enquiry form
   ========================================================================= */
function wireForm() {
  const host = $('[data-enquiry]');
  const form = $('[data-enq-form]', host);
  const done = $('[data-done]', host);
  const waBtn = $('[data-enq-wa]', host);
  const submit = $('[data-submit]', host);
  const label = $('[data-submit-label]', host);
  const fail = $('[data-fail]', host);
  const FIELDS = ['name', 'phone', 'location', 'service', 'description'];
  const PHONE_RE = /^(?:\+?91[\s-]?|0)?[6-9]\d{9}$/;
  const touched = new Set();
  const submitText = SITE.formEndpoint ? 'Send enquiry' : 'Review enquiry';
  label.textContent = submitText;

  const read = () => Object.fromEntries(FIELDS.map((f) => [f, form.elements[f].value]));
  const validate = (v) => {
    const e = {};
    const name = v.name.trim();
    if (!name) e.name = 'Enter your name so we know who to ask for.';
    else if (name.length < 2) e.name = 'Name looks too short.';
    else if (!/^[\p{L} .'-]+$/u.test(name)) e.name = 'Use letters only in the name.';
    const phone = v.phone.replace(/[\s()-]/g, '');
    if (!phone) e.phone = 'Enter a phone number so we can call you back.';
    else if (!PHONE_RE.test(phone)) e.phone = 'Enter a 10-digit Indian mobile number, e.g. 98765 43210.';
    if (!v.location.trim()) e.location = 'Enter your locality, e.g. Kukatpally or Medak town.';
    else if (v.location.trim().length < 3) e.location = 'Add a little more detail to the location.';
    if (!v.service) e.service = 'Choose the service you need, or "Something else".';
    const d = v.description.trim();
    if (!d) e.description = 'Describe the work in a line or two.';
    else if (d.length < 10) e.description = 'Add a bit more detail, at least 10 characters, so the right person comes prepared.';
    return e;
  };
  const details = (v) => {
    const join = /^Register as/.test(v.service);
    return {
      service: v.service && v.service !== 'Something else' ? v.service : undefined,
      intro: join ? `Hi 10 HANDS, I'd like to ${v.service.charAt(0).toLowerCase()}${v.service.slice(1)}.` : undefined,
      name: v.name, phone: v.phone, location: v.location, description: v.description,
    };
  };
  const show = (errors, only) => {
    FIELDS.forEach((f) => {
      if (only && !only.has(f)) return;
      const el = form.elements[f];
      $(`#${el.id}-err`).textContent = errors[f] || '';
      el.setAttribute('aria-invalid', errors[f] ? 'true' : 'false');
    });
  };
  const syncWa = () => (waBtn.href = waLink(details(read())));
  syncWa();

  form.addEventListener('input', (e) => {
    syncWa();
    if (touched.has(e.target.name)) show(validate(read()), new Set([e.target.name]));
  });
  form.addEventListener('focusout', (e) => {
    const t = e.target;
    if (!FIELDS.includes(t.name) || !t.value) return;
    touched.add(t.name);
    show(validate(read()), new Set([t.name]));
  });
  form.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    fail.hidden = true;
    const v = read();
    const errors = validate(v);
    FIELDS.forEach((f) => touched.add(f));
    show(errors);
    const first = FIELDS.find((f) => errors[f]);
    if (first) { form.elements[first].focus(); return; }

    let delivered = false;
    if (SITE.formEndpoint) {
      submit.disabled = true;
      label.textContent = 'Sending…';
      try {
        const body = new FormData();
        FIELDS.forEach((f) => body.append(f, v[f]));
        if (SITE.web3formsKey) body.append('access_key', SITE.web3formsKey);
        body.append('subject', `10 HANDS enquiry: ${v.service}`);
        const res = await fetch(SITE.formEndpoint, { method: 'POST', body, headers: { Accept: 'application/json' } });
        delivered = res.ok;
      } catch { delivered = false; }
      submit.disabled = false;
      label.textContent = submitText;
      if (!delivered) { syncWa(); fail.hidden = false; return; }
    }

    const firstName = v.name.trim().split(/\s+/)[0];
    $('[data-done-title]', host).textContent = delivered ? `Thanks, ${firstName}. We've received your enquiry` : `Thanks, ${firstName}. Your enquiry is ready to send`;
    $('[data-done-body]', host).textContent = delivered
      ? `The 10 HANDS team will call you on ${v.phone.trim()} about your ${v.service.toLowerCase()} request. For a faster reply, continue on WhatsApp.`
      : 'Send it to the 10 HANDS team on WhatsApp to finish. Every detail below is already in the message, and the team replies there.';
    const dl = $('[data-summary]', host);
    dl.replaceChildren();
    [['Service', v.service], ['Name', v.name], ['Phone', v.phone], ['Location', v.location], ['Work', v.description]].forEach(([k, val]) => {
      const row = document.createElement('div');
      const dt = document.createElement('dt'); dt.textContent = k;
      const dd = document.createElement('dd'); dd.textContent = val.trim();
      row.append(dt, dd); dl.append(row);
    });
    $('[data-done-wa]', host).href = waLink(details(v));
    form.hidden = true;
    done.hidden = false;
    done.focus();
  });
  $('[data-edit]', host).addEventListener('click', () => { done.hidden = true; form.hidden = false; form.elements.name.focus(); });
}

/* =========================================================================
   7. Motion: GSAP + ScrollTrigger
   ========================================================================= */
function splitWords(el) {
  const words = el.textContent.trim().split(/\s+/);
  el.setAttribute('aria-label', el.textContent.trim());
  el.innerHTML = words.map((w) => `<span class="split-w" aria-hidden="true" style="overflow:clip;vertical-align:top;padding-bottom:0.08em;margin-bottom:-0.08em"><span class="split-i" style="display:inline-block">${esc(w)}</span></span>`).join(' ');
  return $$('.split-i', el);
}

function wireMotion() {
  const { gsap, ScrollTrigger } = window;
  if (!gsap || !ScrollTrigger) { root.classList.add('no-gsap'); return; }
  gsap.registerPlugin(ScrollTrigger);
  if (reduced) return;

  // Hero entrance: one orchestrated moment
  const heroWords = splitWords($('.hero__h'));
  const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
  tl.from(heroWords, { yPercent: 110, duration: 1.1, stagger: 0.06 }, 0.15)
    .to('.hero [data-rise]', { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 0.55);

  // Section headings: words rise on entry
  $$('[data-split]').forEach((h) => {
    if (h.classList.contains('hero__h')) return;
    const w = splitWords(h);
    gsap.from(w, { yPercent: 110, duration: 1, stagger: 0.045, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
  });
  $$('[data-rise]').forEach((el) => {
    if (el.closest('.hero')) return;
    gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });

  // Bento cards and partner panels stagger in with depth
  ScrollTrigger.batch('.card', {
    start: 'top 92%', once: true,
    onEnter: (els) => gsap.from(els, { opacity: 0, y: 50, rotateX: -10, transformOrigin: '50% 100%', duration: 1, stagger: 0.07, ease: 'expo.out' }),
  });
  ScrollTrigger.batch('.role, .flow li', {
    start: 'top 92%', once: true,
    onEnter: (els) => gsap.from(els, { opacity: 0, y: 40, duration: 0.9, stagger: 0.08, ease: 'expo.out' }),
  });

  // Parallax depth on the material-run photograph
  gsap.fromTo('.run__media img', { yPercent: -8 }, { yPercent: 4, ease: 'none', scrollTrigger: { trigger: '.run', start: 'top bottom', end: 'bottom top', scrub: true } });

  // Signature: the material-run clock, scrubbed by scroll
  const ring = $('[data-clock-ring]');
  const minEl = $('[data-clock-min]');
  const stops = $$('[data-stops] li');
  const C = 2 * Math.PI * 86;
  const marks = [0, 0.16, 0.6, 0.96];
  const paint = (p) => {
    ring.style.strokeDashoffset = String(C * (1 - p));
    minEl.textContent = String(Math.round(p * 60));
    let cur = 0;
    stops.forEach((li, i) => { const on = p >= marks[i]; li.classList.toggle('is-on', on); if (on) cur = i; });
    stops.forEach((li, i) => li.classList.toggle('is-cur', i === cur));
  };
  paint(0);
  const mm = gsap.matchMedia();
  mm.add('(min-width: 56.01rem)', () => {
    ScrollTrigger.create({ trigger: '[data-run]', start: 'top top', end: '+=140%', pin: true, scrub: 0.6, onUpdate: (s) => paint(s.progress) });
  });
  mm.add('(max-width: 56rem)', () => {
    ScrollTrigger.create({ trigger: '.clock', start: 'top 80%', end: 'bottom 35%', scrub: 0.6, onUpdate: (s) => paint(s.progress) });
  });

  // 3D card tilt (pointer devices only)
  if (finePointer) {
    $$('[data-tilt]').forEach((el) => {
      const rx = gsap.quickTo(el, 'rotationX', { duration: 0.6, ease: 'power3.out' });
      const ry = gsap.quickTo(el, 'rotationY', { duration: 0.6, ease: 'power3.out' });
      const max = el.classList.contains('role') ? 4 : 7;
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        ry(((e.clientX - r.left) / r.width - 0.5) * max * 2);
        rx(-((e.clientY - r.top) / r.height - 0.5) * max * 2);
      });
      el.addEventListener('pointerleave', () => { rx(0); ry(0); });
    });
  }

  // Hand the hero's scroll progress to the 3D scene
  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onUpdate: (s) => (scene.scroll = s.progress) });
  addEventListener('load', () => ScrollTrigger.refresh());
}

/* =========================================================================
   8. Three.js hero: the material orbit
   ========================================================================= */
const scene = { scroll: 0 };

async function startScene() {
  const canvas = $('[data-scene]');
  const fail = () => root.classList.add('no-webgl');
  if (new URLSearchParams(location.search).has('no3d')) return fail();
  // Skip 3D where it would hurt: no WebGL, a software/blocklisted GPU, or data-saver mode.
  if (navigator.connection?.saveData) return fail();
  const probe = document.createElement('canvas');
  const gl = probe.getContext('webgl2', { failIfMajorPerformanceCaveat: true }) || probe.getContext('webgl', { failIfMajorPerformanceCaveat: true });
  if (!gl) return fail();
  const dbg = gl.getExtension('WEBGL_debug_renderer_info');
  const gpu = dbg ? String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL)) : '';
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  if (/swiftshader|llvmpipe|software|basic render/i.test(gpu)) return fail();

  let THREE, RoundedBoxGeometry, RoomEnvironment;
  try {
    THREE = await import('three');
    ({ RoundedBoxGeometry } = await import('three/addons/geometries/RoundedBoxGeometry.js'));
    ({ RoomEnvironment } = await import('three/addons/environments/RoomEnvironment.js'));
  } catch (err) {
    console.warn('[10hands] 3D scene unavailable, showing static hero.', err);
    return fail();
  }

  const small = matchMedia('(max-width: 56rem)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: !small, powerPreference: 'high-performance' });
  let dpr = Math.min(devicePixelRatio, small ? 1.5 : 1.75);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x070d18, 1);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const s = new THREE.Scene();
  s.fog = new THREE.Fog(0x070d18, 9, 18);
  const pmrem = new THREE.PMREMGenerator(renderer);
  s.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();

  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 0, 10);

  s.add(new THREE.HemisphereLight(0xa9bfff, 0x2a1606, 0.5));
  const key = new THREE.DirectionalLight(0xffd9b3, 2.4); key.position.set(5, 6, 6); s.add(key);
  const rim = new THREE.DirectionalLight(0x6f8cff, 1.6); rim.position.set(-6, 2, -4); s.add(rim);
  const warm = new THREE.PointLight(0xf28c28, 26, 9, 1.6); warm.position.set(1.8, -0.6, 2.4); s.add(warm);

  // Materials
  const M = {
    copper: new THREE.MeshStandardMaterial({ color: 0xc8794a, metalness: 1, roughness: 0.28 }),
    wireRed: new THREE.MeshPhysicalMaterial({ color: 0xd2452a, roughness: 0.38, clearcoat: 0.6 }),
    wireBlue: new THREE.MeshPhysicalMaterial({ color: 0x2f5fd0, roughness: 0.38, clearcoat: 0.6 }),
    pvc: new THREE.MeshPhysicalMaterial({ color: 0xe9edf3, roughness: 0.32, clearcoat: 0.8, clearcoatRoughness: 0.2 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xc9d0da, metalness: 1, roughness: 0.22 }),
    galv: new THREE.MeshStandardMaterial({ color: 0x9aa6b6, metalness: 0.9, roughness: 0.42 }),
    orange: new THREE.MeshPhysicalMaterial({ color: 0xd9621a, roughness: 0.42, clearcoat: 0.6 }),
    navy: new THREE.MeshPhysicalMaterial({ color: 0x17243b, roughness: 0.25, clearcoat: 1 }),
    tile: new THREE.MeshPhysicalMaterial({ color: 0x6e7f99, roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.05 }),
    lens: new THREE.MeshPhysicalMaterial({ color: 0x0c1422, metalness: 0.3, roughness: 0.05, clearcoat: 1 }),
  };

  const seg = small ? 0.6 : 1;
  const r = (n) => Math.max(8, Math.round(n * seg));

  class Helix extends THREE.Curve {
    constructor(radius, height, turns) { super(); Object.assign(this, { radius, height, turns }); }
    getPoint(t, target = new THREE.Vector3()) {
      const a = t * Math.PI * 2 * this.turns;
      return target.set(Math.cos(a) * this.radius, (t - 0.5) * this.height, Math.sin(a) * this.radius);
    }
  }

  const make = {
    wireCoil(mat) {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new Helix(0.55, 0.62, 7), r(260), 0.055, r(10)), mat));
      return g;
    },
    copperCoil() {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.TubeGeometry(new Helix(0.42, 0.9, 9), r(300), 0.035, r(8)), M.copper));
      return g;
    },
    elbow() {
      const g = new THREE.Group();
      const R = 0.45, t = 0.15;
      g.add(new THREE.Mesh(new THREE.TorusGeometry(R, t, r(20), r(36), Math.PI / 2), M.pvc));
      const cuff = new THREE.CylinderGeometry(t * 1.18, t * 1.18, 0.28, r(28));
      const a = new THREE.Mesh(cuff, M.pvc); a.position.set(R, -0.13, 0); g.add(a);
      const b = new THREE.Mesh(cuff, M.pvc); b.rotation.z = Math.PI / 2; b.position.set(-0.13, R, 0); g.add(b);
      return g;
    },
    paintTin() {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.72, r(40)), M.steel));
      const band = new THREE.Mesh(new THREE.CylinderGeometry(0.425, 0.425, 0.42, r(40), 1, true), M.orange); g.add(band);
      const lid = new THREE.Mesh(new THREE.TorusGeometry(0.4, 0.025, r(10), r(40)), M.steel); lid.rotation.x = Math.PI / 2; lid.position.y = 0.36; g.add(lid);
      const handle = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.012, 6, r(32), Math.PI), M.galv); handle.position.y = 0.36; g.add(handle);
      return g;
    },
    switchPlate() {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new RoundedBoxGeometry(1.05, 0.95, 0.09, 4, 0.06), M.pvc));
      const rocker = new RoundedBoxGeometry(0.3, 0.52, 0.08, 3, 0.03);
      const a = new THREE.Mesh(rocker, M.pvc); a.position.set(-0.2, 0, 0.07); a.rotation.x = 0.08; g.add(a);
      const b = new THREE.Mesh(rocker, M.orange); b.position.set(0.2, 0, 0.07); b.rotation.x = -0.08; g.add(b);
      return g;
    },
    tile() {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new RoundedBoxGeometry(1.15, 1.15, 0.07, 2, 0.02), M.tile));
      return g;
    },
    cctv() {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.46, 0.5, 0.12, r(40)), M.pvc));
      const dome = new THREE.Mesh(new THREE.SphereGeometry(0.4, r(36), r(18), 0, Math.PI * 2, 0, Math.PI / 2), M.lens);
      dome.position.y = 0.06; g.add(dome);
      const eye = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.06, r(20)), M.navy); eye.rotation.x = Math.PI / 2.6; eye.position.set(0, 0.28, 0.25); g.add(eye);
      return g;
    },
    channel() {
      const shape = new THREE.Shape();
      shape.moveTo(-0.3, 0); shape.lineTo(0.3, 0); shape.lineTo(0.3, 0.32); shape.lineTo(0.25, 0.32); shape.lineTo(0.25, 0.05);
      shape.lineTo(-0.25, 0.05); shape.lineTo(-0.25, 0.32); shape.lineTo(-0.3, 0.32); shape.closePath();
      const geo = new THREE.ExtrudeGeometry(shape, { depth: 1.7, bevelEnabled: false });
      geo.center();
      const g = new THREE.Group(); g.add(new THREE.Mesh(geo, M.galv)); return g;
    },
    screw() {
      const g = new THREE.Group();
      g.add(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.06, 6), M.steel));
      const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.02, 0.42, 10), M.steel); shaft.position.y = -0.24; g.add(shaft);
      return g;
    },
  };

  // Layout: desktop clusters right of the copy; phones get a smaller orbit above it.
  const desktopLayout = [
    ['paintTin', [2.35, 0.55, 0.6], 1.15],
    ['wireCoil', [4.05, 1.75, -0.6], 1.0, M.wireRed],
    ['elbow', [2.75, 2.5, -1.8], 1.0],
    ['switchPlate', [3.85, -0.75, 0.5], 0.95],
    ['tile', [2.0, -1.75, -0.6], 1.0],
    ['cctv', [4.45, 0.35, -2.2], 1.0],
    ['channel', [2.6, -2.05, -1.4], 0.95],
    ['copperCoil', [3.3, -0.35, -3.0], 1.0],
    ['wireCoil', [5.2, -1.7, -2.6], 0.8, M.wireBlue],
    ['screw', [3.15, 1.85, 1.2], 1.1],
    ['screw', [1.75, -0.45, 1.3], 0.9],
    ['screw', [5.1, 0.95, 0.8], 0.8],
  ];
  const mobileLayout = [
    ['paintTin', [0.9, 2.55, -0.6], 0.85],
    ['wireCoil', [-1.25, 3.0, -1.4], 0.75, M.wireRed],
    ['elbow', [2.15, 3.55, -2.2], 0.8],
    ['switchPlate', [-2.0, 1.85, -2.6], 0.75],
    ['cctv', [2.3, 1.55, -2.8], 0.75],
    ['tile', [-0.35, 4.0, -3.4], 0.75],
    ['screw', [0.0, 1.6, 0.4], 0.8],
  ];
  const layout = small ? mobileLayout : desktopLayout;

  const orbit = new THREE.Group();
  s.add(orbit);
  const items = layout.map(([kind, pos, scale, mat], i) => {
    const obj = make[kind](mat);
    const holder = new THREE.Group();
    holder.add(obj);
    holder.position.set(...pos);
    holder.userData = {
      base: new THREE.Vector3(...pos),
      scale,
      spin: new THREE.Vector3((Math.random() - 0.5) * 0.35, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 0.25),
      phase: Math.random() * Math.PI * 2,
      amp: 0.12 + Math.random() * 0.12,
      drift: new THREE.Vector3(pos[0] - 2.5, pos[1], 0).normalize().multiplyScalar(1.6 + Math.random()),
      hover: 0,
      kind,
    };
    obj.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
    holder.scale.setScalar(reduced ? scale : 0.0001);
    orbit.add(holder);
    return holder;
  });

  // Hover picking (pointer devices only)
  const ray = new THREE.Raycaster();
  const ndc = new THREE.Vector2(9, 9);
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
  let hovered = null;
  const hero = $('.hero');
  addEventListener('pointermove', (e) => {
    pointer.tx = (e.clientX / innerWidth) * 2 - 1;
    pointer.ty = (e.clientY / innerHeight) * 2 - 1;
    if (finePointer) { ndc.set(pointer.tx, -pointer.ty); }
  }, { passive: true });

  // Pick a trade in the hero → nudge its material forward
  const kindFor = { Electrical: 'wireCoil', Plumbing: 'elbow', Painting: 'paintTin', 'AC Services': 'copperCoil', 'CCTV Installation': 'cctv', 'Home Materials': 'switchPlate', 'Railing Works': 'screw', 'Interior Designing': 'switchPlate', 'Tiles & Flooring': 'tile', 'Gypsum & False Ceilings': 'channel' };
  let focusKind = null, focusUntil = 0;
  scene.focusService = (i) => {
    const svc = SERVICES[i];
    if (!svc) return;
    focusKind = kindFor[svc.name];
    focusUntil = performance.now() + 2200;
    requestRender();
  };

  const resize = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the cluster framed on narrow-but-not-mobile widths
    camera.position.z = small ? 10 : Math.max(10, 13.5 - camera.aspect * 2.2);
    camera.updateProjectionMatrix();
    requestRender();
  };
  new ResizeObserver(resize).observe(canvas);

  // Entrance
  if (!reduced && window.gsap) {
    items.forEach((it, i) => gsap.to(it.scale, { x: it.userData.scale, y: it.userData.scale, z: it.userData.scale, duration: 1.6, delay: 0.25 + i * 0.07, ease: 'elastic.out(1, 0.7)', onUpdate: requestRender }));
  } else {
    items.forEach((it) => it.scale.setScalar(it.userData.scale));
  }

  // Render loop: runs only while the hero is on screen and the tab is visible.
  const clock = new THREE.Clock();
  let visible = true, raf = 0, frames = 0, slowFrames = 0, quality = 0;
  let sampleStart = performance.now(), lastFrame = 0;
  const giveUp = () => {
    dead = true;
    renderer.dispose();
    io.disconnect();
    fail();
  };
  const io = new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible) requestRender(); }, { threshold: 0 });
  io.observe(hero);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { clock.getDelta(); requestRender(); } });

  let dead = false;
  function requestRender() { if (!raf && !dead) raf = requestAnimationFrame(frame); }

  function frame() {
    raf = 0;
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const p = scene.scroll;

    pointer.x += (pointer.tx - pointer.x) * 0.06;
    pointer.y += (pointer.ty - pointer.y) * 0.06;
    orbit.rotation.y = pointer.x * 0.28 + p * 0.6;
    orbit.rotation.x = pointer.y * 0.16 + p * 0.25;
    orbit.position.y = p * 2.2;
    camera.position.x = pointer.x * 0.35;
    camera.position.y = -pointer.y * 0.25;
    camera.lookAt(small ? 0 : 1.0, small ? 2 : 0, 0);

    if (finePointer) {
      ray.setFromCamera(ndc, camera);
      const hit = ray.intersectObjects(items, true)[0];
      let h = hit ? hit.object : null;
      while (h && !items.includes(h)) h = h.parent;
      hovered = h;
      canvas.style.cursor = h ? 'grab' : '';
    }
    const now = performance.now();
    items.forEach((it) => {
      const u = it.userData;
      const focus = (it === hovered || (focusKind === u.kind && now < focusUntil)) ? 1 : 0;
      u.hover += (focus - u.hover) * 0.08;
      it.position.set(
        u.base.x + u.drift.x * p * 2,
        u.base.y + Math.sin(t * 0.8 + u.phase) * u.amp + u.drift.y * p * 2,
        u.base.z + u.hover * 1.1 + p * 1.5,
      );
      const obj = it.children[0];
      const boost = reduced ? 0 : 1 + u.hover * 5;
      obj.rotation.x += u.spin.x * dt * boost;
      obj.rotation.y += u.spin.y * dt * boost;
      obj.rotation.z += u.spin.z * dt * boost;
    });
    warm.intensity = 26 + Math.sin(t * 1.3) * 4;

    renderer.render(s, camera);

    // Adaptive quality, measured only over continuous rendering. The loop pauses while the
    // hero is scrolled away or the tab is hidden; that idle time must never count as slow frames.
    const end = performance.now();
    const resumed = end - lastFrame > 250;
    lastFrame = end;
    if (resumed) { frames = 0; sampleStart = end; }
    else if (quality < 2) {
      frames++;
      slowFrames = end - now > 120 ? slowFrames + 1 : 0; // consecutive very slow frames
      const span = end - sampleStart;
      if (slowFrames > 5) return giveUp();
      if (span > 2000) {
        const fps = (frames * 1000) / span;
        if (quality === 0) {
          // first window: drop resolution once if needed, then measure again
          if (fps < 45 && dpr > 1) { dpr = 1; renderer.setPixelRatio(1); resize(); }
          quality = 1; frames = 0; sampleStart = end;
        } else {
          if (fps < 20) return giveUp();
          quality = 2; // settled: stop measuring
        }
      }
    }
    if (!reduced && visible && !document.hidden) requestRender();
  }

  resize();
  // Compile shaders off the main thread where supported, so the page never stalls on first paint.
  try { await renderer.compileAsync(s, camera); } catch { /* older drivers: compile on first render */ }
  root.classList.add('webgl-on');
  requestRender();
}

/* =========================================================================
   9. Boot
   ========================================================================= */
wireLinks();
buildSelects();
buildPicks();
buildServices();
wireChrome();
wireForm();

function boot() {
  wireMotion();
  root.classList.add('ready');
  startScene();
}
// GSAP arrives through deferred classic scripts, which run before this module.
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
else boot();
