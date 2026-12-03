import { SITE } from '../config.js';

export function enquiryMessage(d = {}) {
  const lines = [d.intro || (d.service ? `Hi 10 HANDS, I'd like to enquire about ${d.service}.` : "Hi 10 HANDS, I'd like to make an enquiry.")];
  const filled = [['Name', d.name], ['Phone', d.phone], ['Location', d.location], ['Work needed', d.description]].filter(([, v]) => v && v.trim());
  if (filled.length) {
    lines.push('');
    filled.forEach(([k, v]) => lines.push(`${k}: ${v.trim()}`));
  }
  return lines.join('\n');
}

export function waLink(d = {}) {
  const number = SITE.whatsappNumber.replace(/[^\dX]/gi, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(enquiryMessage(d))}`;
}

export const imgSet = (slug) => `/img/${slug}-sm.webp 640w, /img/${slug}.webp 1200w`;
export const root = typeof document !== 'undefined' ? document.documentElement : null;
export const reduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = typeof matchMedia !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches;
