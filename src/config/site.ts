/**
 * 10 HANDS — central site configuration.
 *
 * Everything a non-developer may need to change before launch lives here.
 */

export const site = {
  name: '10 HANDS',
  tagline: 'Every home service. Every material. One platform.',
  shortLine: 'Your home. Our hands.',

  /**
   * WhatsApp number in international format, digits only, no "+" or spaces.
   * Example for an Indian mobile: 919876543210
   *
   * ⚠ PLACEHOLDER — replace before launch. While this still contains "X",
   * WhatsApp buttons open WhatsApp with the message but no valid recipient.
   */
  whatsappNumber: '91XXXXXXXXXX',

  /** Phone number shown on the site and used for tel: links. */
  phoneDisplay: '+91 XXXXX XXXXX',
  phoneHref: 'tel:+91XXXXXXXXXX',

  /** ⚠ Not supplied yet. Leave empty to hide it; set e.g. 'hello@yourdomain.in'. */
  email: '',

  /**
   * Enquiry form delivery.
   *
   * This is a static website: on its own it cannot store or email form
   * submissions. To receive form enquiries, create an endpoint with a form
   * service and paste its URL here, for example:
   *   - Formspree:   https://formspree.io/f/xxxxxxx
   *   - Web3Forms:   https://api.web3forms.com/submit   (also set web3formsKey)
   *   - Getform / Basin / your own API
   *
   * While this is empty, the form still validates and then hands the
   * enquiry to WhatsApp — it never claims the message was stored.
   */
  formEndpoint: '',
  web3formsKey: '',

  /** Launch service area. */
  cities: ['Hyderabad', 'Secunderabad', 'Medak'],

  /** ⚠ Not supplied yet. Leave empty to hide it; set e.g. 'Mon–Sat, 9 am – 7 pm'. */
  hours: '',
} as const;

export const isPlaceholderNumber = /x/i.test(site.whatsappNumber);
