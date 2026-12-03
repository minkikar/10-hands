import { useCallback, useEffect, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Services from './components/Services.jsx';
import MaterialRun from './components/MaterialRun.jsx';
import HowItWorks from './components/HowItWorks.jsx';
import About from './components/About.jsx';
import Partners from './components/Partners.jsx';
import Enquiry from './components/Enquiry.jsx';
import Footer from './components/Footer.jsx';
import { SERVICES } from './data/services.js';
import { useMotion } from './lib/useMotion.js';

export default function App() {
  const [selected, setSelected] = useState({ slug: SERVICES[0].slug, n: 0 });
  const [preset, setPreset] = useState({ value: '', n: 0 });

  const onSelect = useCallback((slug) => setSelected((s) => ({ slug, n: s.n + 1 })), []);
  const onPreset = useCallback((value) => setPreset((p) => ({ value, n: p.n + 1 })), []);

  useMotion();
  useEffect(() => { document.documentElement.classList.add('ready'); }, []);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Header />
      <main id="main">
        <Hero />
        <Services selected={selected} onSelect={onSelect} onPreset={onPreset} />
        <MaterialRun />
        <HowItWorks />
        <About />
        <Partners onPreset={onPreset} />
        <Enquiry preset={preset} />
      </main>
      <Footer onOpenService={onSelect} />
    </>
  );
}
