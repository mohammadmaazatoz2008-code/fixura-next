import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon, type IconName } from './Icon';
import { QuoteButton } from './QuoteButton';
import { Eyebrow } from './ui';
import { AREAS, PHOTOS, type PhotoName } from '@/data/content';
import { CONTACT } from '@/data/site';

export type Row = {
  photo: PhotoName;
  alt: string;
  eyebrow: string;
  title: string;
  accent: string;
  text: string;
  points?: [string, string][];
  quote: string;
  button: string;
  link?: [string, string];
  flip?: boolean;
};

/** Photo + text rows on the maintenance page. */
export function ServiceRows({ rows }: { rows: Row[] }) {
  return (
    <section id="details" className="wrap pb-section">
      <div className="grid gap-[clamp(3.5rem,6vw,7rem)]">
        {rows.map((r) => (
          <article
            key={r.eyebrow}
            className="grid grid-cols-1 items-center gap-[1.8rem] lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8 xl:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] xl:gap-[clamp(2.6rem,6vw,7rem)]"
          >
            <div className={`relative aspect-[1.62] self-stretch overflow-hidden rounded-corner bg-[#e6e2d9] lg:aspect-auto lg:min-h-96 ${r.flip ? 'lg:order-2' : ''}`}>
              <Image
                src={PHOTOS[r.photo].src}
                width={PHOTOS[r.photo].width}
                height={PHOTOS[r.photo].height}
                alt={r.alt}
                loading="lazy"
                className="absolute inset-0 size-full object-cover object-[54%_center]"
              />
            </div>
            <div>
              <Eyebrow>{r.eyebrow}</Eyebrow>
              <h2>
                {r.title} <em className="lg:block">{r.accent}</em>
              </h2>
              <p className="mt-[0.8rem] max-w-[54ch] md:mt-[1.15rem] lg:max-w-[43ch]">{r.text}</p>
              {r.points && (
                <ul className="mt-[1.55rem] mb-[1.9rem]">
                  {r.points.map(([t, d]) => (
                    <li key={t} className="flex items-baseline gap-[0.85rem] border-t border-line py-4 text-[clamp(1rem,1.15vw,1.2rem)] leading-[1.47] text-muted last:pb-0">
                      <Icon name="check" className="mt-[0.2rem] self-start stroke-[2.5] text-[#ae390e]" />
                      <span>
                        <strong className="mb-[0.1em] block text-[1.1em] font-[650] tracking-[-0.015em] text-ink">{t}</strong>
                        {d}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
              <div className={`flex flex-wrap items-center gap-x-6 gap-y-3 ${r.points ? '' : 'mt-7'}`}>
                <QuoteButton quote={r.quote} className="btn btn-ink">
                  {r.button}
                </QuoteButton>
                {r.link && (
                  <Link className="inline-link py-3" href={r.link[0]}>
                    {r.link[1]}
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/** Contact cards, filled from CONTACT in data/site.ts. Blank details show "Coming soon". */
export function ContactCards() {
  const wa = CONTACT.whatsapp.replace(/\D/g, '');
  const tel = CONTACT.phone.replace(/[^\d+]/g, '');
  const email = CONTACT.email.trim();
  const address = CONTACT.address.trim();
  const cards: { icon: IconName; title: string; action: string; value?: string; href?: string; external?: boolean }[] = [
    { icon: 'chat', title: 'WhatsApp', action: 'Chat on WhatsApp', value: wa && (tel.replace(/\D/g, '') === wa ? CONTACT.phone : '+' + wa), href: wa && `https://wa.me/${wa}`, external: true },
    { icon: 'phone', title: 'Call us', action: 'Call now', value: tel && CONTACT.phone, href: tel && `tel:${tel}` },
    { icon: 'mail', title: 'Email', action: 'Send an email', value: email, href: email && `mailto:${email}` },
    { icon: 'place', title: 'Office', action: 'Open in Maps', value: address, href: address && `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`, external: true },
  ];
  return (
    <div id="contact-cards" className="mt-[clamp(2rem,3vw,3rem)] grid grid-cols-1 gap-3 min-[601px]:gap-[clamp(0.9rem,1.5vw,1.8rem)] md:grid-cols-2 min-[1101px]:grid-cols-4">
      {cards.map((c) => (
        <article
          key={c.title}
          data-contact={c.title}
          className="grid grid-cols-[auto_minmax(0,1fr)] content-start items-start gap-x-4 rounded-corner border border-line bg-white px-[1.2rem] py-[1.15rem] min-[601px]:flex min-[601px]:flex-col min-[601px]:gap-2 min-[601px]:px-[1.7rem] min-[601px]:py-[1.8rem]"
        >
          <Icon name={c.icon} className="row-span-3 mt-0.5 size-8 stroke-[1.45] text-rust-light min-[601px]:mb-[0.9rem] min-[601px]:size-[2.3rem]" />
          <h3 className="mb-[0.2rem] text-[1.25rem]">{c.title}</h3>
          <span className={`text-[1.05rem] leading-[1.45] break-words text-muted ${c.value ? '' : 'italic opacity-75'}`}>{c.value || 'Coming soon'}</span>
          {c.value && c.href && (
            <a
              className="mt-1.5 inline-flex min-h-11 items-center justify-self-start font-[650] text-ink underline decoration-orange decoration-2 underline-offset-[0.3em] min-[601px]:mt-auto"
              href={c.href}
              {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {c.action}
            </a>
          )}
        </article>
      ))}
    </div>
  );
}

/** Text page body. */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <section className="wrap py-section">
      <div className="max-w-[46rem] [&_h2]:mt-[2.2rem] [&_h2]:mb-[0.6rem] [&_h2]:text-[clamp(1.3rem,1.7vw,1.6rem)] [&_h2]:tracking-[-0.025em] [&_p]:mb-4 [&_p]:leading-[1.65]">
        {children}
      </div>
    </section>
  );
}

export function DraftNote({ what }: { what: string }) {
  return (
    <div role="note" className="flex items-baseline gap-4 rounded-xl border border-[#e3c3ad] bg-peach px-[1.2rem] py-4">
      <strong className="text-[0.82rem] tracking-[0.1em] text-[#a33a0f] uppercase">Draft</strong>
      <p className="m-0!">This {what} is a draft and is not final yet. It will be checked before the website launches.</p>
    </div>
  );
}

/** Dubai areas we cover. */
export function AreaList() {
  return (
    <ul className="mt-4 flex flex-wrap gap-2">
      {AREAS.map((a) => (
        <li key={a} className="rounded-full border border-line px-[0.85rem] py-[0.35rem] text-[0.95rem] text-muted">
          {a}
        </li>
      ))}
    </ul>
  );
}
