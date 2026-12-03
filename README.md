# 10 HANDS website

Single-page marketing site for 10 HANDS (home services and material supply in Hyderabad, Secunderabad and Medak). React + Vite, with a React Three Fiber hero.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build → dist/
npm run preview
```

## Before launch

Edit **`src/config.js`**:

| Setting | Purpose |
| --- | --- |
| `whatsappNumber` | **Placeholder (`91XXXXXXXXXX`).** Digits only with country code. Every WhatsApp button uses it. |
| `phoneDisplay`, `phoneHref` | Phone number shown and its `tel:` link. |
| `formEndpoint`, `web3formsKey` | Optional Formspree / Web3Forms endpoint. Empty = the form validates, then hands the enquiry to WhatsApp (it never claims the enquiry was stored). |

## Structure

```
index.html
src/main.jsx, App.jsx        entry + page composition
src/config.js                launch settings
src/data/services.js         the 10 services and partner types
src/lib/                     WhatsApp links, GSAP motion hook
src/components/              Header, Hero, Services, MaterialRun, HowItWorks, About, Partners, Enquiry, Footer
src/three/                   lazy-loaded R3F hero scene (Scene, objects, shared state)
src/styles.css               design tokens and all styles
public/                      fonts, service photos (WebP), wordmark, favicon
```

## Notes

- The 3D scene is code-split and only loads when the device passes a WebGL check (no software renderer, no data-saver). It pauses when off-screen and falls back to the static photo if frame rate is poor. `?no3d` forces the fallback; `?force3d` bypasses the GPU check.
- Reduced-motion preferences disable GSAP motion and the 3D animation.
- The one-hour delivery is a target, never a guarantee; apps are marked "Planned". Add testimonials or numbers only when real.
- Deploys on Vercel as a Vite project (`vercel.json`). The site is one page with anchors.
