import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { AllServicesStrip } from './HomeParts';
import { Icon } from './Icon';
import { QuoteButton } from './QuoteButton';
import { Accent, Eyebrow, Photo, RichText, SectionHead } from './ui';
import type { Shot } from '@/data/content';
import { CATEGORIES, type Category, type Faq, type Highlight, type Included as IncludedText, type Step } from '@/data/services';
import { CONTACT, PHONE_URL, WHATSAPP_URL } from '@/data/site';

/** White bar with three points that overlaps the bottom of the banner. `className` is the background of the section below. */
export function Highlights({ items, className = '' }: { items: Highlight[]; className?: string }) {
  return (
    <div className={`flow-root ${className}`}>
      <ul className="wrap relative z-10 -mt-10 grid grid-cols-3 divide-x divide-line rounded-2xl bg-white py-4 shadow-[0_20px_50px_-24px_#1013105c] md:-mt-12 md:py-6">
        {items.map((h) => (
          <li key={h.title} className="px-3 max-xs:px-2 md:px-6 xl:flex xl:items-center xl:gap-4 xl:px-[clamp(1.2rem,2.2vw,2.4rem)]">
            <span className="mb-2 grid size-9 flex-none place-items-center rounded-lg bg-peach text-rust md:mb-3 md:size-12 md:rounded-xl xl:mb-0">
              <Icon name={h.icon} className="md:size-6" />
            </span>
            <span>
              <strong className="block text-[0.9rem] leading-[1.22] font-[640] tracking-[-0.02em] text-ink max-xs:text-[0.8rem] md:text-[1.12rem]">{h.title}</strong>
              <span className="mt-1 hidden text-[0.95rem] leading-[1.35] text-muted md:block">{h.text}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Large photo with a small one over its corner and the two orange bars from the logo line. */
export function PhotoPair({ photos: [large, small], className = '' }: { photos: [Shot, Shot]; className?: string }) {
  return (
    <div className={`relative w-full pb-[9%] pl-[13%] ${className}`}>
      <i aria-hidden="true" className="absolute top-[9%] left-[1.5%] block h-[12%] w-[8.2%] skew-x-[-19deg] border-x-[clamp(0.45rem,0.85vw,0.95rem)] border-orange md:max-lg:border-x-[1.15rem]" />
      <div className="relative aspect-[1.04] overflow-hidden rounded-[20px] bg-stone">
        <Photo shot={large} />
      </div>
      <div className="absolute bottom-0 left-0 aspect-square w-[43%] overflow-hidden rounded-[20px] border-[6px] border-paper bg-stone md:border-8">
        <Photo shot={small} />
      </div>
    </div>
  );
}

/** "What's included": a checklist beside two photos. */
export function Included({ included: x, quote, action }: { included: IncludedText; quote: string; action: string }) {
  return (
    <section id="details" className="bg-sand">
      <div className="wrap grid grid-cols-1 items-center gap-10 py-section lg:grid-cols-[minmax(0,1.06fr)_minmax(0,0.94fr)] lg:gap-[clamp(2.5rem,6vw,7rem)]">
        <div>
          <Eyebrow>What’s included</Eyebrow>
          <h2 className="section-title">
            <Accent text={x.heading} block />
          </h2>
          <p className="mt-4 max-w-[52ch]">{x.text}</p>
          <CheckList items={x.points} />
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <QuoteButton quote={quote} className="btn btn-ink">
              {action}
            </QuoteButton>
            {PHONE_URL && (
              <a href={PHONE_URL} className="inline-flex min-h-11 items-center gap-2.5 text-[1.1rem] font-[650] tracking-[-0.02em] hover:underline hover:decoration-orange hover:decoration-2 hover:underline-offset-4">
                <Icon name="phone" className="text-rust" />
                {CONTACT.phone}
              </a>
            )}
          </div>
        </div>
        <PhotoPair photos={x.photos} />
      </div>
    </section>
  );
}

/** Ticked list. An item can be plain text or a title with a line under it. */
export function CheckList({ items }: { items: (string | [string, string])[] }) {
  return (
    <ul className="mt-6 grid gap-3.5">
      {items.map((item) => {
        const [title, text] = typeof item === 'string' ? ['', item] : item;
        return (
          <li key={title || text} className="flex items-start gap-3.5 text-[clamp(1rem,1.15vw,1.15rem)] leading-[1.45] text-muted">
            <span className="mt-[0.05em] grid size-6 flex-none place-items-center rounded-full bg-orange text-ink">
              <Icon name="check" className="size-3.5 stroke-[3]" />
            </span>
            <span>
              {title && <strong className="block text-[1.08em] font-[650] tracking-[-0.015em] text-ink">{title}</strong>}
              {text}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** "How it works": numbered step cards. */
export function Process({
  id = 'process',
  eyebrow = 'How it works',
  heading,
  steps,
  quote = '',
  button = 'Book now',
}: {
  id?: string;
  eyebrow?: string;
  heading: [string, string];
  steps: Step[];
  quote?: string;
  button?: string;
}) {
  return (
    <section id={id} className="bg-sand py-section">
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} heading={heading} />
        <ol className="card-row md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s.title} className="card relative px-6 pt-12 pb-7 md:px-[clamp(1.4rem,2vw,2.2rem)] md:pt-14">
              <span className="badge absolute -top-6 left-6 md:-top-7">
                <Icon name={s.icon} />
              </span>
              <span aria-hidden="true" className="absolute top-3 right-6 font-serif text-[3.4rem] leading-none text-[#e3c3ad]">
                {i + 1}
              </span>
              <h3 className="text-[1.35rem] xl:text-[clamp(1.4rem,1.7vw,1.9rem)]">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title}
              </h3>
              <p className="mt-2 text-base leading-normal md:text-[1.05rem]">{s.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-9 text-center">
          <QuoteButton quote={quote} className="btn btn-ink max-sm:w-full">
            {button}
            <Icon name="chat" />
          </QuoteButton>
        </div>
      </div>
    </section>
  );
}

/** Dark card with the WhatsApp and phone buttons. Hidden while both are blank in data/site.ts. */
export function TalkCard({ photo }: { photo?: Shot }) {
  if (!WHATSAPP_URL && !PHONE_URL) return null;
  return (
    <div className="overflow-hidden rounded-[20px] bg-ink text-white">
      {photo && (
        <div className="aspect-[2.1]">
          <Photo shot={photo} />
        </div>
      )}
      <div className="p-[clamp(1.5rem,2.4vw,2.4rem)]">
        <h3>Rather talk to us?</h3>
        <p className="mt-3 text-[#e6e7e3]">Send photos of the problem on WhatsApp, or call and describe it.</p>
        <div className="mt-7 grid grid-cols-1 gap-3 md:max-lg:grid-cols-2">
          {WHATSAPP_URL && (
            <a className="btn btn-orange px-4" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="chat" />
              Chat on WhatsApp
            </a>
          )}
          {PHONE_URL && (
            <a className="btn btn-glass px-4" href={PHONE_URL}>
              <Icon name="phone" />
              Call {CONTACT.phone}
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

/** Questions that open to show the answer. With a `name`, one is open at a time (native <details name>), starting with the first. */
export function FaqList({ items, name, id, className = '' }: { items: Faq[]; name?: string; id?: string; className?: string }) {
  return (
    <div id={id} className={`grid content-start gap-3 ${className}`}>
      {items.map((f, i) => (
        <details key={f.q} name={name} open={!!name && i === 0} className="faq-item">
          <summary>{f.q}</summary>
          <p>
            <RichText text={f.a} />
          </p>
        </details>
      ))}
    </div>
  );
}

/** FAQ cards beside the "Rather talk to us?" card, with a link to the page that has them all. */
export function FaqSection({ items, talk = true, heading = ['Good to', 'know.'] }: { items: Faq[]; talk?: boolean; heading?: [string, string] }) {
  return (
    <section id="faq" className={`wrap grid grid-cols-1 gap-9 py-section ${talk ? 'lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-[clamp(2rem,5vw,5.5rem)]' : 'max-w-[60rem]'}`}>
      <div>
        <Eyebrow>FAQs</Eyebrow>
        <h2 className="section-title">
          {heading[0]} <em>{heading[1]}</em>
        </h2>
        <FaqList id="answers" name="faq" items={items} className="mt-7 md:mt-9" />
        <Link href="/faq" className="arrow-link mt-5">
          See all FAQs
          <Icon name="arrow" />
        </Link>
      </div>
      {talk && (
        <aside className="self-start lg:sticky lg:top-28">
          <TalkCard photo={{ photo: 'villa', alt: '', position: '90% center' }} />
        </aside>
      )}
    </section>
  );
}

/** Icon cards linking to service pages (About page). */
export function ServiceLinks({ categories }: { categories: Category[] }) {
  return (
    <div className="mt-[clamp(1.8rem,3vw,3rem)] grid grid-cols-1 gap-3 min-[601px]:mt-[clamp(3.4rem,4.6vw,4.6rem)] min-[601px]:grid-cols-2 min-[601px]:gap-x-[clamp(0.9rem,1.6vw,1.8rem)] min-[601px]:gap-y-12 min-[1101px]:grid-cols-5">
      {categories.map((c) => (
        <Link key={c.slug} href={`/${c.slug}`} className="card card-hover relative flex items-center gap-4 p-4 min-[601px]:block min-[601px]:px-5 min-[601px]:pt-12 min-[601px]:pb-5">
          <span className="badge min-[601px]:absolute min-[601px]:-top-7 min-[601px]:left-5">
            <Icon name={c.icon} />
          </span>
          <span>
            <strong className="mb-1 block text-[1.2rem] tracking-[-0.02em]">{c.name}</strong>
            <span className="block text-base leading-normal text-muted">{c.short}</span>
          </span>
        </Link>
      ))}
    </div>
  );
}

/** Three photo cards for the services that follow this one in the menu, then links to all of them. */
export function MoreServices({ current, eyebrow = 'More from Fixura', heading = ['Other services', 'in Dubai.'] }: { current?: string; eyebrow?: string; heading?: [string, string] }) {
  const start = CATEGORIES.findIndex((c) => c.slug === current) + 1;
  const next = [0, 1, 2].map((i) => CATEGORIES[(start + i) % CATEGORIES.length]);
  return (
    <section id="more" className="bg-sand py-section">
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} heading={heading} />
        <div className="mt-[clamp(1.8rem,3vw,3rem)] grid grid-cols-1 gap-3 min-[601px]:grid-cols-3 min-[601px]:gap-[clamp(0.9rem,1.6vw,1.8rem)]">
          {next.map((c) => (
            <Link key={c.slug} href={`/${c.slug}`} className="group relative isolate flex aspect-[1.75] flex-col justify-end overflow-hidden rounded-2xl bg-ink p-5 text-white min-[601px]:aspect-[0.86] md:p-[clamp(1.2rem,2vw,2rem)] xl:aspect-[1.12]">
              <CardPhoto photo={c.photo} className="transition-transform duration-700 ease-fx group-hover:scale-[1.05]" />
              <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-[#0b0f0e66] via-[#0b0f0e33] via-45% to-transparent min-[601px]:from-[#0b0f0e99] min-[601px]:via-[#0b0f0e4d]" />
              <span aria-hidden="true" className="absolute top-5 left-5 grid size-11 place-items-center rounded-full bg-orange text-ink">
                <Icon name="arrow" />
              </span>
              <strong className="text-glow block text-[1.4rem] leading-tight font-[620] tracking-[-0.03em] xl:text-[clamp(1.5rem,1.9vw,2.1rem)]">{c.name}</strong>
              <span className="text-glow mt-1.5 block text-base leading-normal text-white">{c.short}</span>
            </Link>
          ))}
        </div>
        <AllServicesStrip />
      </div>
    </section>
  );
}

/** A photo as a card background. Banners are dark on the left, so the right side is kept. */
function CardPhoto({ photo, className = '' }: { photo: Category['photo']; className?: string }) {
  return <Image src={photo.src} width={photo.width} height={photo.height} alt="" loading="lazy" className={`absolute inset-0 -z-20 size-full object-cover object-[88%_center] ${className}`} />;
}

/** Columns the photo card needs to finish the last row of the grid. */
function lastCardSpan(count: number) {
  return `${count % 2 === 0 ? 'min-[601px]:col-span-2' : ''} ${['min-[1001px]:col-span-3', 'min-[1001px]:col-span-2', 'min-[1001px]:col-span-1'][count % 3]}`;
}

/** A category's service cards. The whole card opens the booking form with that service chosen. */
export function SubServices({ category: c }: { category: Category }) {
  return (
    <section id="services" className="py-section">
      <div className="wrap">
        <SectionHead eyebrow={/services$/i.test(c.name) ? c.name : `${c.name} services`} heading={c.heading}>
          Choose a service to book. Your choice is added to the form, so you only need to add the details.
        </SectionHead>
        <div className="mt-[clamp(1.8rem,3vw,3rem)] grid grid-cols-1 gap-3 min-[601px]:mt-[clamp(3.4rem,4.6vw,4.6rem)] min-[601px]:grid-cols-2 min-[601px]:gap-x-[clamp(0.9rem,1.6vw,1.8rem)] min-[601px]:gap-y-12 min-[1001px]:grid-cols-3">
          {c.items.map((i) => (
            <article
              key={i.id}
              id={i.id}
              className={`card card-hover group relative flex scroll-mt-12 items-center gap-4 p-[1.1rem] max-xs:gap-3 max-xs:p-4 has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-orange-soft target:border-orange target:shadow-[0_0_0_4px_#ff642e2e] min-[601px]:flex-col min-[601px]:items-stretch min-[601px]:gap-0 min-[601px]:px-[clamp(1.4rem,1.9vw,1.9rem)] min-[601px]:pt-12 min-[601px]:pb-4 ${i.urgent ? 'border-orange' : ''}`}
            >
              <span className="badge self-start min-[601px]:absolute min-[601px]:-top-7 min-[601px]:left-[clamp(1.4rem,1.9vw,1.9rem)]">
                <Icon name={i.icon} />
              </span>
              <div className="min-w-0 flex-1 min-[601px]:mb-4">
                {i.urgent && (
                  <span className="mb-[0.4rem] inline-block rounded-full bg-peach px-[0.7rem] py-[0.2rem] text-[0.85rem] font-[650] text-[#a33a0f] min-[601px]:absolute min-[601px]:top-4 min-[601px]:right-4 min-[601px]:mb-0">Urgent</span>
                )}
                <h3 className="mb-[0.3rem] text-[1.15rem] tracking-[-0.025em] min-[601px]:mb-2 min-[601px]:text-[clamp(1.25rem,1.5vw,1.55rem)]">{i.name}</h3>
                <p className="text-base leading-normal">{i.text}</p>
              </div>
              <QuoteButton
                quote={`${c.key}/${i.id}`}
                urgent={i.urgent}
                className="flex min-h-11 flex-none items-center gap-2.5 text-left text-base font-[650] text-[#ae390e] outline-none after:absolute after:inset-0 after:rounded-2xl after:content-['']"
              >
                <span className="max-[600px]:sr-only">
                  Book now<span className="sr-only"> for {i.name}</span>
                </span>
                <Icon name="arrow" className="transition-transform duration-300 group-hover:translate-x-1" />
              </QuoteButton>
            </article>
          ))}
          <aside
            aria-labelledby="other-job-title"
            className={`relative isolate flex min-h-[15rem] flex-col items-start justify-end overflow-hidden rounded-2xl bg-ink p-[1.4rem] text-white min-[601px]:p-[clamp(1.4rem,1.9vw,1.9rem)] ${lastCardSpan(c.items.length)}`}
          >
            <CardPhoto photo={c.jobPhoto ?? c.photo} />
            <span aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-[#0b0f0e4d] via-[#0b0f0e40] via-55% to-transparent min-[601px]:from-[#0b0f0e80] min-[601px]:via-[#0b0f0e66]" />
            <h3 id="other-job-title" className="text-glow mb-2 text-[1.4rem] min-[601px]:text-[clamp(1.4rem,1.7vw,1.8rem)]">
              Don’t see your job?
            </h3>
            <p className="text-glow mb-5 max-w-[34ch] text-base leading-normal text-white">Describe it in a booking request and we’ll let you know if we can help.</p>
            <QuoteButton quote={c.key} className="btn btn-orange">
              Describe your job
              <Icon name="arrow" />
            </QuoteButton>
          </aside>
        </div>
      </div>
    </section>
  );
}

/** Sand band with a centred heading, used for card rows on the other pages. */
export function Band({ id, eyebrow, heading, intro, children }: { id: string; eyebrow: string; heading: [string, string]; intro?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} className="bg-sand py-section">
      <div className="wrap">
        <SectionHead eyebrow={eyebrow} heading={heading}>
          {intro}
        </SectionHead>
        {children}
      </div>
    </section>
  );
}
