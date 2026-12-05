import type { MouseEvent } from 'react';

// Central site configuration — contact details, socials and WhatsApp live here.
// Update these once and they change across every page.

export const SITE = {
  name: 'St Joseph Sports Academy',
  shortName: 'SJSA',
  tagline: 'Building Champions. Developing Character.',

  phoneDisplay: '+91 97908 27923',
  phoneHref: '+919790827923',
  whatsappHref: 'https://wa.me/919790827923',

  email: 'stjosephsportsacademy05@gmail.com',
  emailDisplay: 'stjosephsportsacademy05@gmail.com',
  emailHref:'https://mail.google.com/mail/?view=cm&fs=1&to=stjosephsportsacademy05@gmail.com',

  addressLines: [
    'St. Joseph School, M.A. Nagar,',
    'Padianallur, Redhills,',
    'Chennai, Tamil Nadu 600052',
  ],
mapsUrl: 'https://www.google.com/maps/place/St+Joseph+Skating+academy/@13.1952497,80.1734245,17z/data=!3m1!4b1!4m6!3m5!1s0x3a527d0070fd2a95:0xe4838426bcc40b41!8m2!3d13.1952445!4d80.1759994!16s%2Fg%2F11x8lxg6bm',
addressHref: 'https://www.google.com/maps/place/St+Joseph+Skating+academy/@13.1952497,80.1734245,17z/data=!3m1!4b1!4m6!3m5!1s0x3a527d0070fd2a95:0xe4838426bcc40b41!8m2!3d13.1952445!4d80.1759994!16s%2Fg%2F11x8lxg6bm',
  hours: [
    { days: 'Mon – Sat', time: '6:00 AM – 9:00 PM' },
  ],

  socials: {
    instagram: 'https://instagram.com',
    facebook: 'https://facebook.com',
    youtube: 'https://youtube.com',
  },
};

export const WHATSAPP_DEFAULT_MESSAGE =
  "Hi! I'm interested in joining St Joseph Sports Academy. Could you please share the details regarding your classes, timings, fees and available programmes? Thank you!";

/** Build a `wa.me` link with a URL-encoded pre-filled WhatsApp message. */
export function whatsappLink(message: string = WHATSAPP_DEFAULT_MESSAGE): string {
  return `${SITE.whatsappHref}?text=${encodeURIComponent(message)}`;
}

const openedWhatsAppUrls = new Set<string>();

/**
 * Prevent WhatsApp from appending `?text=` twice onto an unsent draft when a
 * visitor returns to the page and clicks another WhatsApp button in the same session.
 */
export function handleWhatsAppClick(e: MouseEvent<HTMLAnchorElement>): void {
  const targetHref = e.currentTarget.href;
  if (!targetHref.startsWith(`${SITE.whatsappHref}?text=`)) return;

  if (openedWhatsAppUrls.has(targetHref)) {
    e.preventDefault();
    window.open(SITE.whatsappHref, '_blank', 'noreferrer');
    return;
  }

  openedWhatsAppUrls.add(targetHref);
}