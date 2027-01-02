import type { Metadata } from 'next';
import { CONTACT, DRAFT_PAGES, GOOGLE_PROFILE_URL, PHONE_URL, SHARE_IMAGE, SITE_URL, SOCIAL } from '@/data/site';
import type { Category, Faq } from '@/data/services';

export const pageUrl = (path: string) => SITE_URL + (path === '/' ? '/' : path);

/** Title, description, canonical, Open Graph and Twitter tags for one page. Draft pages get "noindex" instead of a canonical. */
export function pageMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const image = { url: SHARE_IMAGE.url, width: SHARE_IMAGE.width, height: SHARE_IMAGE.height, alt: SHARE_IMAGE.alt };
  return {
    title: { absolute: title },
    description,
    ...(DRAFT_PAGES.includes(path)
      ? { robots: { index: false } }
      : // One language and one region, so each page points to itself. This tells Google the site is for people in the UAE.
        { alternates: { canonical: path, languages: { 'en-AE': path, 'x-default': path } } }),
    openGraph: { type: 'website', siteName: 'Fixura', locale: 'en_AE', title, description, url: path, images: [image] },
    twitter: { card: 'summary_large_image', title, description, images: [SHARE_IMAGE.url] },
  };
}

/** Strip the [text](/link) markup used in FAQ answers. */
export const plain = (s: string) => s.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

const provider = { '@type': 'Organization', name: 'Fixura', url: SITE_URL + '/' };

export const breadcrumbLd = (trail: [string, string][]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: pageUrl(path) })),
});

export const faqLd = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
});

export const serviceLd = ({ name, description, path, items }: { name: string; description: string; path: string; items?: Category['items'] }) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name,
  serviceType: name,
  description,
  url: pageUrl(path),
  areaServed: { '@type': 'City', name: 'Dubai' },
  provider,
  ...(items
    ? {
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: name + ' services',
          itemListElement: items.map((i) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: i.name, description: i.text } })),
        },
      }
    : {}),
});

/** Who Fixura is. Only shows details that are already public on the website. */
export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Fixura',
  url: SITE_URL + '/',
  logo: SITE_URL + '/assets/brand/fixura.svg',
  image: SITE_URL + SHARE_IMAGE.url,
  areaServed: { '@type': 'City', name: 'Dubai' },
  ...(PHONE_URL
    ? { telephone: CONTACT.phone, contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer service', telephone: CONTACT.phone, areaServed: 'AE', availableLanguage: 'English' }] }
    : {}),
  ...(CONTACT.email ? { email: CONTACT.email } : {}),
  ...(GOOGLE_PROFILE_URL ? { hasMap: GOOGLE_PROFILE_URL } : {}),
  ...(SOCIAL.length || GOOGLE_PROFILE_URL ? { sameAs: [...SOCIAL.map((s) => s.url), GOOGLE_PROFILE_URL].filter(Boolean) } : {}),
});

export const websiteLd = () => ({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Fixura', url: SITE_URL + '/' });
