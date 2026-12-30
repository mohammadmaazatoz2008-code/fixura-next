import { notFound } from 'next/navigation';
import { BeforeAfter } from '@/components/BeforeAfter';
import { CctvPlanner } from '@/components/CctvPlanner';
import { Hero, heroButton } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { ServiceRows, type Row } from '@/components/PageParts';
import { FaqSection, MoreServices, Process, SubServices } from '@/components/Sections';
import { JsonLd } from '@/components/ui';
import { DEFAULT_PROCESS } from '@/data/content';
import { CATEGORIES, categoryBySlug } from '@/data/services';
import { breadcrumbLd, faqLd, pageMetadata, serviceLd } from '@/lib/seo';

// One page per service category: /ac-services, /plumbing, ... Only these slugs exist.
export const dynamicParams = false;
export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ service: c.slug }));
}

const CCTV_ROWS: Row[] = [
  {
    photo: 'security',
    alt: 'Dome camera fitted under the timber roof of a villa',
    eyebrow: 'What’s included',
    title: 'More than',
    accent: 'a camera on a wall.',
    text: 'A useful system starts with the right positions and ends with you knowing how to find a recording.',
    points: [
      ['Positions planned with you', 'We discuss coverage, blind spots and privacy before drilling.'],
      ['Tidy cabling', 'Cable routes are agreed first and kept as discreet as the building allows.'],
      ['Set up on your phone', 'We show you how to check live video and playback before we leave.'],
    ],
    quote: 'security/new-installation',
    button: 'Get an installation quote',
  },
];

export async function generateMetadata({ params }: PageProps<'/[service]'>) {
  const c = categoryBySlug((await params).service);
  if (!c) return {};
  return pageMetadata({ path: '/' + c.slug, title: c.title || `${c.name} Services in Dubai — Fixura`, description: c.meta });
}

export default async function ServicePage({ params }: PageProps<'/[service]'>) {
  const c = categoryBySlug((await params).service);
  if (!c) notFound();
  const second =
    c.second === 'projects' ? (
      <a className={`${heroButton} btn-glass`} href="#projects">
        <Icon name="grid" />
        <span>See before &amp; after</span>
      </a>
    ) : c.second === 'planner' ? (
      <a className={`${heroButton} btn-glass`} href="#planner">
        <Icon name="camera" />
        <span>Plan my cameras</span>
      </a>
    ) : (
      <a className={`${heroButton} btn-glass`} href="#services">
        <Icon name="grid" />
        <span>{c.listLabel || `All ${c.name.charAt(0).toLowerCase() + c.name.slice(1)} services`}</span>
      </a>
    );
  const process = c.process ?? DEFAULT_PROCESS;

  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: c.name, description: c.meta, path: '/' + c.slug, items: c.items }),
          breadcrumbLd([
            ['Home', '/'],
            [c.name, '/' + c.slug],
          ]),
          faqLd(c.faq),
        ]}
      />
      <Hero
        photo={c.photo}
        alt={c.alt}
        crumb={c.name}
        label={`${c.name} in Dubai`}
        title={c.hero.title}
        accent={c.hero.accent}
        text={c.hero.text}
        quote={c.key}
        action={`Get ${c.quoteWord} quote`}
        second={second}
      />
      <SubServices category={c} />
      {c.slug === 'renovation' && <BeforeAfter />}
      {c.slug === 'cctv' && (
        <>
          <ServiceRows rows={CCTV_ROWS} />
          <CctvPlanner />
        </>
      )}
      <Process heading={process.heading} steps={process.steps} quote={c.process ? c.key : ''} />
      <FaqSection items={c.faq} />
      <MoreServices current={c.slug} />
    </>
  );
}
