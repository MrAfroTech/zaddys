/**
 * Zaddys business information, taken from the shop sign and the
 * "Now Open" flyer. Nothing is invented: unknown values are null and the UI
 * leaves them out.
 */
export const restaurant = {
  name: 'Zaddys',
  fullName: 'Zaddys Subs & Deli Shop',
  tagline: 'Subs & Deli Shop',
  intro: 'Now open on E. Hillsborough Ave in Tampa.',
  address: {
    street: '2001 E. Hillsborough Ave Unit 6',
    city: 'Tampa',
    state: 'FL',
    zip: '33610',
  },
  phone: '813-982-3922',
  phoneHref: 'tel:+18139823922',
  email: 'zaddysintampa@gmail.com',
  website: 'https://zaddysintampa.com',
  // Public site address (canonical links, sitemap). Message links use the
  // SITE_URL env var, which stays on zaddys.seamlessly.us during SMS review.
  siteUrl: 'https://zaddysintampa.com',
  social: {
    instagram: 'https://www.instagram.com/zaddysintampa',
    facebook: 'https://www.facebook.com/zaddysintampa',
  },
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('Zaddys Subs & Deli Shop, 2001 E. Hillsborough Ave Unit 6, Tampa, FL 33610'),
};

/**
 * Payment extras shown on the order page. `cashAppQr` is the restaurant's
 * official Cash App QR code (exported from Cash App); `zelleQr` is the Zelle
 * QR code from the owner's bank app. Tapping either opens the same link as
 * the pay button (clients.zelle_pay_url for Zelle).
 */
export const payments = {
  cashAppQr: '/images/cashapp-qr-zaddysintampa.svg',
  zelleQr: '/images/zelle-qr-zaddys.png',
};

/** How guests order: the site's own online ordering (pickup). */
export const ordering = {
  url: '/order',
  label: 'Order online',
  external: false,
};

/** Props for any "order" link: opens a new tab only for external links. */
export const orderLinkProps = ordering.external
  ? { href: ordering.url, target: '_blank', rel: 'noopener' }
  : { href: ordering.url };
