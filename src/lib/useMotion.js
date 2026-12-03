import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { reduced, finePointer } from './whatsapp.js';
import { sceneState } from '../three/state.js';
import { initScroll } from './scroll.js';

gsap.registerPlugin(ScrollTrigger);

// Page-wide motion: hero entrance, heading reveals, list staggers, and the hero's scroll hand-off to the 3D scene.
export function useMotion() {
  useEffect(() => {
    if (reduced) return undefined;
    const q = (sel) => gsap.utils.toArray(sel);

    const stopScroll = initScroll();
    const ctx = gsap.context(() => {
      const heroWords = q('.hero__h .split-i');
      gsap.timeline({ defaults: { ease: 'expo.out' } })
        .from(heroWords, { yPercent: 110, duration: 1.1, stagger: 0.06 }, 0.15)
        .to('.hero [data-rise]', { opacity: 1, y: 0, duration: 1, stagger: 0.12 }, 0.55);

      q('[data-split]').forEach((h) => {
        if (h.classList.contains('hero__h')) return;
        gsap.from(h.querySelectorAll('.split-i'), { yPercent: 110, duration: 1, stagger: 0.045, ease: 'expo.out', scrollTrigger: { trigger: h, start: 'top 88%', once: true } });
      });
      q('[data-rise]').forEach((el) => {
        if (el.closest('.hero')) return;
        gsap.to(el, { opacity: 1, y: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
      });

// Each list reveals in its own way: trades slide in along their rule, partner rows rise, timeline steps just appear in order.
      ScrollTrigger.batch('.trade', { start: 'top 94%', once: true, onEnter: (els) => gsap.from(els, { opacity: 0, x: -22, duration: 0.9, stagger: 0.05, ease: 'power3.out' }) });
      ScrollTrigger.batch('.role', { start: 'top 90%', once: true, onEnter: (els) => gsap.from(els, { opacity: 0, y: 28, duration: 1.1, stagger: 0.12, ease: 'expo.out' }) });
      ScrollTrigger.batch('.panels .flow:not([hidden]) li', { start: 'top 92%', once: true, onEnter: (els) => gsap.from(els, { opacity: 0, duration: 0.8, stagger: 0.14, ease: 'power2.out' }) });

      ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: 'bottom top', onUpdate: (s) => { sceneState.scroll = s.progress; sceneState.wake(); } });

      // Depth: hero copy drifts up and softens as the scene stays put and circles.
      gsap.to('.hero__grid', { yPercent: -9, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: '85% top', scrub: true } });
      gsap.to('.hero__stage', { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

      // Services photo: a slow settle as the panel enters.
      gsap.fromTo('.trades__zoom', { scale: 1.12 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.trades__view', start: 'top 95%', end: 'top 25%', scrub: true } });
    });

    // Cursor-responsive light on the big panels (pointer devices only).
    const glow = [];
    if (finePointer) {
      document.querySelectorAll('[data-glow]').forEach((el) => {
        let raf = 0;
        const move = (e) => {
          if (raf) return;
          raf = requestAnimationFrame(() => {
            raf = 0;
            const r = el.getBoundingClientRect();
            el.style.setProperty('--mx', `${e.clientX - r.left}px`);
            el.style.setProperty('--my', `${e.clientY - r.top}px`);
          });
        };
        el.addEventListener('pointermove', move, { passive: true });
        glow.push(() => { el.removeEventListener('pointermove', move); cancelAnimationFrame(raf); });
      });
    }

    const refresh = () => ScrollTrigger.refresh();
    addEventListener('load', refresh);
    return () => { ctx.revert(); stopScroll(); glow.forEach((f) => f()); removeEventListener('load', refresh); };
  }, []);
}
