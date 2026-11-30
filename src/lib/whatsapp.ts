import { site } from '../config/site';

export interface EnquiryDetails {
  service?: string;
  name?: string;
  location?: string;
  description?: string;
  phone?: string;
  /** Overrides the opening line, e.g. for partner registrations. */
  intro?: string;
}

/** Builds the pre-filled WhatsApp message text. Empty fields are left out. */
export function enquiryMessage(d: EnquiryDetails = {}): string {
  const lines: string[] = [];
  lines.push(
    d.intro ??
      (d.service
        ? `Hi 10 HANDS, I'd like to enquire about ${d.service}.`
        : `Hi 10 HANDS, I'd like to make an enquiry.`),
  );
  const fields: [string, string | undefined][] = [
    ['Name', d.name],
    ['Phone', d.phone],
    ['Location', d.location],
    ['Work needed', d.description],
  ];
  const filled = fields.filter(([, v]) => v && v.trim());
  if (filled.length) {
    lines.push('');
    for (const [k, v] of filled) lines.push(`${k}: ${v!.trim()}`);
  }
  return lines.join('\n');
}

/** Full wa.me link with the message pre-filled. */
export function waLink(d: EnquiryDetails = {}): string {
  const number = site.whatsappNumber.replace(/[^\dX]/gi, '');
  return `https://wa.me/${number}?text=${encodeURIComponent(enquiryMessage(d))}`;
}
