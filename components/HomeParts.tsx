import Link from 'next/link';
import { Icon } from './Icon';
import { SwipeRow } from './SwipeRow';
import { Accent, Eyebrow, SplitHeading } from './ui';
import { CATEGORIES } from '@/data/services';
import { REVIEWS } from '@/data/site';

/** Row of chips linking to every service page (swipeable on phones). */
export function AllServicesStrip() {
  return (
    <nav aria-label="All services" className="mt-[1.6rem] block md:mt-[2.2rem] md:flex md:flex-wrap md:items-center md:gap-x-6 md:gap-y-4">
      <span className="mb-[0.6rem] block text-[0.85rem] font-[660] tracking-[0.125em] uppercase md:mb-0">All services</span>
      <SwipeRow className="gap-2 pb-[0.2rem] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0">
        {CATEGORIES.map((c) => (
          <Link
            key={c.slug}
            href={`/${c.slug}`}
            className="group inline-flex min-h-11 flex-none items-center gap-2 rounded-full border border-line bg-white px-4 py-[0.55rem] text-[0.95rem] font-[560] text-ink transition-colors hover:border-orange hover:bg-orange xl:min-h-0"
          >
            <Icon name={c.icon} className="size-[1.05rem] text-rust transition-colors group-hover:text-ink" />
            {c.name}
          </Link>
        ))}
      </SwipeRow>
    </nav>
  );
}

/** Slim CCTV banner at the end of the home services section. On phones the whole banner is the link. */
export function CctvBanner() {
  return (
    <aside
      aria-labelledby="cctv-banner-title"
      className="relative mt-[clamp(2rem,3vw,3rem)] grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-[0.9rem] rounded-corner bg-sand px-[1.05rem] py-4 md:gap-x-6 md:gap-y-4 md:px-[clamp(1.2rem,2vw,2rem)] md:py-[clamp(1.1rem,1.8vw,1.6rem)]"
    >
      <span className="grid size-[2.6rem] place-items-center rounded-xl bg-peach text-rust md:size-12">
        <Icon name="camera" className="size-6" />
      </span>
      <div>
        <h3 id="cctv-banner-title" className="mb-[0.2rem] text-[clamp(1.15rem,1.4vw,1.4rem)] tracking-[-0.025em]">
          CCTV for homes and businesses
        </h3>
        <p className="m-0 text-[0.95rem] leading-[1.4] md:text-[clamp(1.0625rem,1.25vw,1.2rem)] md:leading-[1.58]">
          New cameras, system upgrades, maintenance and mobile viewing.
        </p>
      </div>
      <Link
        href="/cctv"
        className="btn btn-orange size-[2.9rem] min-h-[2.9rem] rounded-full p-0 max-md:after:absolute max-md:after:inset-0 max-md:after:rounded-corner max-md:after:content-[''] md:size-auto md:min-h-14 md:px-[1.62rem] md:py-[0.9rem]"
      >
        <span className="max-md:sr-only">View CCTV services</span>
        <Icon name="arrow" />
      </Link>
    </aside>
  );
}

/** Customer reviews. Hidden until real reviews are added in data/site.ts. */
export function Reviews() {
  return (
    <section id="reviews" aria-labelledby="reviews-title" hidden={REVIEWS.length === 0} className="wrap py-section">
      <Eyebrow>Reviews</Eyebrow>
      <SplitHeading id="reviews-title" title={<Accent text={['What customers', 'say.']} />} />
      <div className="mt-[clamp(1.5rem,2.5vw,2.5rem)] grid grid-cols-[repeat(auto-fit,minmax(min(100%,19rem),1fr))] gap-[clamp(0.9rem,1.5vw,1.5rem)]">
        {REVIEWS.map((r, i) => (
          <figure key={i} className="m-0 flex flex-col gap-4 rounded-corner border border-line bg-white p-[clamp(1.3rem,2vw,1.9rem)]">
            <blockquote className="m-0 font-serif text-[clamp(1.15rem,1.4vw,1.35rem)] leading-[1.45]">{r.text}</blockquote>
            <figcaption className="mt-auto flex flex-wrap gap-x-3 gap-y-1 text-[0.95rem] text-muted">
              <strong className="text-ink">{r.name}</strong>
              {r.service && <span>{r.service}</span>}
              {r.area && <span>{r.area}</span>}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
