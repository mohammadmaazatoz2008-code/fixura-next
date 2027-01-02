import { notFound } from 'next/navigation';
import { BeforeAfter } from '@/components/BeforeAfter';
import { CctvPlanner } from '@/components/CctvPlanner';
import { CctvSections } from '@/components/CctvSections';
import { CtaBanner } from '@/components/CtaBanner';
import { Hero, heroButton } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { FaqSection, Highlights, Included, MoreServices, Process, SubServices } from '@/components/Sections';
import { JsonLd } from '@/components/ui';
import { DEFAULT_PROCESS, serviceCta } from '@/data/content';
import { CATEGORIES, categoryBySlug } from '@/data/services';
import { PHONE_URL } from '@/data/site';
import { breadcrumbLd, faqLd, pageMetadata, serviceLd } from '@/lib/seo';

// One page per service category: /ac-services, /plumbing, ... Only these slugs exist.
export const dynamicParams = false;
export function generateStaticParams() {
  return CATEGORIES.map((c) => ({ service: c.slug }));
}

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
    ) : c.second === 'call' && PHONE_URL ? (
      <a className={`${heroButton} btn-glass`} href={PHONE_URL}>
        <Icon name="phone" />
        <span>Call now</span>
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
        action={`Book ${c.quoteWord} service`}
        second={second}
      />
      <Highlights items={c.highlights} className="bg-sand" />
      <Included included={c.included} quote={c.key} action={`Book ${c.quoteWord} service`} />
      <SubServices category={c} />
      {c.slug === 'renovation' && <BeforeAfter />}
      {c.slug === 'cctv' && (
        <>
          <CctvSections />
          <CctvPlanner />
        </>
      )}
      <Process heading={process.heading} steps={process.steps} quote={c.process ? c.key : ''} />
      <CtaBanner content={serviceCta(c.cta)} quote={c.key} button={`Book ${c.quoteWord} service`} className="pt-section" />
      <FaqSection items={c.faq} heading={[`${c.name.replace(/ services$/i, '')} questions,`, 'answered.']} />
      <MoreServices current={c.slug} />
    </>
  );
}
