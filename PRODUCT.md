# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

React + Vite, static output (`npm run build` → `dist/`). Three.js via React Three Fiber for the hero. Moved from Astro, 2026-12-03. No backend.

## Users

Primary: homeowners, apartment residents and tenants in Hyderabad, Secunderabad and Medak who need a repair, installation or finishing job done and don't want to find a separate electrician, plumber, painter and material shop.

Secondary, confirmed in the brief: property managers, builders, contractors, interior designers, offices, shops and real-estate companies.

Supply side, recruited through the site: service professionals, material vendors and delivery partners.

## Product Purpose

10 HANDS is a home-services and material-supply marketplace. One platform books a vetted professional for any of 10 categories and gets the materials that job needs to the site, aiming for one hour within the service area.

In this phase the website is the MVP: enquiries arrive by WhatsApp and an enquiry form. Success means qualified enquiries for the first services, plus sign-ups from professionals and vendors.

## Positioning

Services and materials come from one platform. The USP is **one-hour material delivery to the work site**: when a job needs wires, pipes, paint or gypsum channels, a nearby partner vendor sources them and a delivery partner brings them, so the professional doesn't stop work to go to a shop.

Tagline: "Every Home Service. Every Material. One Platform." Secondary line: "Your Home. Our Hands."

## Operating Context

- Booking today: WhatsApp and phone, plus the website enquiry form. There is no app yet.
- Planned four-sided platform (customer, professional and vendor apps, plus an admin dashboard) with OTP login, quotations, payments, tracking and ratings. These are **planned, not live**, and the site must not present them as available.
- Material flow: Order → Source (nearby partner vendor) → Deliver (delivery partner) → Complete the work.
- Phase 1 focus services: electrical, plumbing, CCTV, AC services and painting.

## Capabilities and Constraints

- 10 categories: Painting, CCTV, Plumbing, Electrical, AC Services, Railing Works, Interior Designing, Tiles & Flooring, Gypsum & False Ceilings, Home Materials.
- WhatsApp enquiry links are pre-filled with the service, name, location and description. The number lives in one config file and is currently a **placeholder** that must be replaced before launch.
- The enquiry form validates on the client only. It has no backend: the site must not claim submissions are stored. Real delivery needs a form service such as Formspree, Web3Forms or Netlify Forms.
- The one-hour delivery is a **target within the service area, for locally available materials**, and must always be worded that way, never as an unconditional guarantee.
- Revenue (commission, material margin, delivery fees, vendor partnerships, project management fees) is internal and is not shown on the site.

## Brand Commitments

- Name: **10 HANDS**, presented as a typographic wordmark with no symbol. Requires a horizontal primary, a white version and a typographic favicon, all SVG.
- Binding palette: Deep Navy #17243B (primary), Warm Orange #F28C28 (accent, used for CTAs, active states and key highlights), #FFFFFF, #F5F6F8, text #182230 and #667085.
- Avoid heavy gradients and decorative effects.

## Evidence on Hand

- No photography yet. Images are to be AI-generated (realistic Indian residential settings, natural light, no text or watermarks). No generation service is connected yet, so the site ships with a generation script and designed placeholders.
- **None** of the following exist: testimonials, ratings, job counts, partner logos, press, pricing or team bios. They must not be fabricated, and the site says it is launching.

## Product Principles

1. Honest about stage: launching in Hyderabad, with booking by WhatsApp today and the app later.
2. The material promise is the differentiator, so it is shown as an operational mechanism, not a slogan.
3. Every page ends in a concrete next step: WhatsApp or the enquiry form.
4. Local and specific: real localities, real jobs, real materials.

## Accessibility & Inclusion

Many visitors will be on mid-range Android phones over mobile data. Mobile-first, light pages, large tap targets, WCAG AA contrast, and forms usable with one hand.
