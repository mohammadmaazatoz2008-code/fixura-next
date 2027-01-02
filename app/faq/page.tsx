import Link from 'next/link';
import { CtaBanner } from '@/components/CtaBanner';
import { TextHero } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { FaqList } from '@/components/Sections';
import { SwipeRow } from '@/components/SwipeRow';
import { JsonLd } from '@/components/ui';
import { CTA, GENERAL_FAQ } from '@/data/content';
import { CATEGORIES } from '@/data/services';
import { breadcrumbLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/faq',
  title: 'FAQs: Quotes, Prices & Visits for Home Services — Fixura',
  description: 'Answers about quotes, prices, visits and every Fixura service in Dubai: AC, plumbing, electrical, painting, renovation, cleaning, moving and CCTV.',
});

const GROUPS = [
  ...GENERAL_FAQ.map((g) => ({ ...g, href: '' })),
  ...CATEGORIES.map((c) => ({ id: c.slug, icon: c.icon, title: c.name, items: c.faq, href: `/${c.slug}` })),
];

/** Every question on the site in one place. The service pages already carry the FAQ search tags, so they are not repeated here. */
export default function FaqPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            ['Home', '/'],
            ['FAQs', '/faq'],
          ]),
        ]}
      />
      <TextHero label="FAQs" crumb="FAQs" title="Good to" accent="know." text="Answers about quotes, visits and each of our services. Pick a topic to jump to it." />
      <section className="bg-sand py-section">
        <div className="wrap">
          <nav aria-label="FAQ topics">
            <SwipeRow className="gap-2 pb-[0.2rem] md:mx-0 md:flex-wrap md:overflow-visible md:px-0">
              {GROUPS.map((g) => (
                <a
                  key={g.id}
                  href={`#${g.id}`}
                  className="group inline-flex min-h-11 flex-none items-center gap-2 rounded-full border border-line bg-white px-4 py-[0.55rem] text-[0.95rem] font-[560] text-ink transition-colors hover:border-orange hover:bg-orange"
                >
                  <Icon name={g.icon} className="size-[1.05rem] text-rust transition-colors group-hover:text-ink" />
                  {g.title}
                </a>
              ))}
            </SwipeRow>
          </nav>
          {GROUPS.map((g) => (
            <div key={g.id} id={g.id} className="mt-[clamp(2.8rem,5vw,5rem)] grid scroll-mt-6 grid-cols-1 gap-5 lg:grid-cols-[minmax(0,0.6fr)_minmax(0,1.4fr)] lg:gap-[clamp(2rem,5vw,5.5rem)]">
              <div className="flex items-center gap-4 lg:block">
                <span className="badge">
                  <Icon name={g.icon} />
                </span>
                <div>
                  <h2 className="text-[clamp(1.6rem,2.4vw,2.5rem)] lg:mt-5">{g.title}</h2>
                  {g.href && (
                    <Link href={g.href} className="inline-link mt-1 inline-block lg:mt-3">
                      View service<span className="sr-only">: {g.title}</span>
                    </Link>
                  )}
                </div>
              </div>
              <FaqList items={g.items} />
            </div>
          ))}
        </div>
      </section>
      <CtaBanner content={CTA.faq} className="py-section" />
    </>
  );
}
