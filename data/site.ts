// Site settings: the ONE place for contact details, the website address and reviews.
// Change a value here, then run `npm run build` again.

/**
 * Website address, used for canonical, share and search tags, robots.txt and sitemap.xml.
 * Set NEXT_PUBLIC_SITE_URL in .env.production (see .env.example) to your real domain before launch.
 * Until then, builds on Vercel use the project's live address. Other builds fall back to the local address, and `npm run build` prints a warning.
 */
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : 'http://localhost:3000')).replace(/\/+$/, '');

/**
 * Optional Google tools. Both stay off until you set them (see .env.example).
 * NEXT_PUBLIC_GSC_VERIFICATION: the code Google Search Console gives you for "HTML tag" verification.
 * NEXT_PUBLIC_GA_ID: your Google Analytics 4 measurement ID, like G-XXXXXXXXXX.
 */
export const GSC_VERIFICATION = process.env.NEXT_PUBLIC_GSC_VERIFICATION || '';
export const GA_ID = process.env.NEXT_PUBLIC_GA_ID || '';

/** Pages that are still drafts: kept out of search results and sitemap.xml. Remove a page here once its text is final. */
export const DRAFT_PAGES = ['/privacy', '/terms'];

/** Business contact details. Anything left blank is hidden on the website. */
export const CONTACT = {
  /** International number with country code, digits only. e.g. '971501234567' */
  whatsapp: '971552500497',
  /** As you want it shown and dialled. e.g. '+971 50 123 4567' */
  phone: '+971 55 250 0497',
  /** e.g. 'hello@fixura.ae' */
  email: '',
  /** e.g. 'Office 12, Al Barsha 1, Dubai' */
  address: '',
  /** e.g. 'Mon–Sat, 8am–8pm' */
  hours: '',
};

/** Contact links built from CONTACT. Blank when the detail is blank. */
export const WHATSAPP_URL = CONTACT.whatsapp && `https://wa.me/${CONTACT.whatsapp.replace(/\D/g, '')}`;
export const PHONE_URL = CONTACT.phone && `tel:${CONTACT.phone.replace(/[^\d+]/g, '')}`;

/**
 * Fixura's own profiles, for example { name: 'Instagram', url: 'https://www.instagram.com/yourname' }.
 * They show in the footer and are given to Google as proof that these profiles belong to Fixura. Hidden while the list is empty.
 * Only add accounts you run, and use the same business name and phone number on every one.
 */
export const SOCIAL: { name: string; url: string }[] = [];

/** Your Google Business Profile on Google Maps. Given to Google in the structured data. Leave blank until you have it. */
export const GOOGLE_PROFILE_URL = '';

/** The link that opens the "write a review" box for your Google Business Profile. Shows as "Review us on Google" in the footer. */
export const GOOGLE_REVIEW_URL = '';

export type Review = { name: string; area?: string; service?: string; text: string };

/**
 * Customer reviews for the home page. The Reviews section stays hidden while this list is empty.
 * Only add real reviews you have permission to publish. Example:
 *   { name: 'Sara K.', area: 'Dubai Marina', service: 'AC servicing', text: 'They found the leak and fixed it.' },
 */
export const REVIEWS: Review[] = [];

export const SHARE_IMAGE = {
  url: '/assets/images/share.jpg',
  width: 1200,
  height: 630,
  alt: 'Two technicians fitting an outdoor wall light at a modern villa',
};
