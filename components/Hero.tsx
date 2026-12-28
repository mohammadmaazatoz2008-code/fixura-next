import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { QuoteButton } from './QuoteButton';
import { Eyebrow } from './ui';
import type { Photo } from '@/data/services';

const btn =
  'btn min-h-[3.3rem] gap-[0.45rem] px-[clamp(0.9rem,3.85vw,1.4rem)] py-[0.78rem] text-[clamp(0.925rem,3.74vw,1rem)] max-[430px]:[&_.ic]:hidden md:min-h-[3.63rem] md:gap-3 md:px-[1.58rem] md:text-[1.03rem]';
export const heroButton = btn;

/** Dark photo banner at the top of the home page and service pages. */
export function Hero({
  variant = 'page',
  id = 'top',
  photo,
  alt,
  crumb,
  label,
  title,
  accent,
  text,
  quote,
  action,
  second,
  label_id,
}: {
  variant?: 'home' | 'page';
  id?: string;
  photo: Photo;
  alt: string;
  crumb?: string;
  label: string;
  title: string;
  accent: string;
  text: string;
  quote: string;
  action: string;
  second: ReactNode;
  label_id?: string;
}) {
  const home = variant === 'home';
  return (
    <section id={id} aria-label={label_id} className="relative isolate overflow-hidden bg-coal text-white">
      <div className="scenes pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <Image
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={alt}
          priority
          className={`absolute inset-0 size-full object-cover ${photo.fit === 'below-nav' ? 'top-[var(--nav-size)] h-[calc(100%-var(--nav-size))]' : ''}`}
          style={{ objectPosition: photo.fit === 'below-nav' ? 'right top' : photo.position }}
        />
      </div>
      <div
        className={`wrap flex flex-col justify-center pt-[calc(var(--nav-size)+7svh)] md:pt-[var(--nav-size)] ${
          home
            ? 'min-h-[max(34rem,84svh)] pb-14 md:min-h-[max(42rem,100svh)] md:pb-28 xl:min-h-[max(46rem,100svh)] xl:pb-[clamp(7.5rem,10.1vw,11rem)]'
            : 'min-h-[max(34rem,min(74svh,52rem))] pb-[clamp(4rem,6vw,7rem)]'
        }`}
      >
        <div className="py-[2.3rem] xl:pt-12 xl:pb-8">
          {crumb && (
            <nav aria-label="Breadcrumb" className="mb-[1.4rem] flex gap-[0.55rem] text-[0.95rem] text-white/75">
              <Link href="/" className="-my-3 py-3 hover:text-white hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{crumb}</span>
            </nav>
          )}
          <Eyebrow className="text-glow xl:mb-[clamp(1.5rem,2vw,2rem)] xl:tracking-[0.145em]">
            <span>{label}</span>
          </Eyebrow>
          <h1
            className={`text-glow -ml-[0.045em] leading-[1.08] font-[595] tracking-[-0.044em] xl:leading-[1.05] xl:tracking-[-0.052em] [&>em]:mt-[0.095em] [&>em]:ml-[0.022em] [&>em]:block [&>em]:w-fit [&>em]:text-[1.085em] [&>em]:leading-[1.05] [&>em]:tracking-[-0.032em] xl:[&>em]:text-[1.035em] xl:[&>em]:leading-[1.04] [&>span]:block [&>span]:w-fit ${
              home
                ? 'text-[clamp(2.3rem,12.15vw,5.25rem)] md:text-[clamp(4.5rem,10vw,5.9rem)] xl:text-[clamp(4.65rem,min(7.15vw,12.4vh),9.2rem)]'
                : 'text-[clamp(3.3rem,min(5.7vw,10.5vh),7.2rem)]'
            }`}
          >
            <span>{title}</span> <em>{accent}</em>
          </h1>
          <p className="text-glow mt-[1.05rem] mb-[1.7rem] max-w-[25em] text-[clamp(1.075rem,3.9vw,1.2rem)] leading-[1.52] font-[470] text-pretty text-white md:max-w-[24em] xl:mt-[1.2rem] xl:mb-8 xl:max-w-[min(28em,43vw)] xl:text-[clamp(1.15rem,1.47vw,1.45rem)]">
            {text}
          </p>
          <div className="flex flex-wrap items-center gap-[0.65rem] md:gap-[0.9rem]">
            <QuoteButton quote={quote} className={`${btn} btn-orange`}>
              <Icon name="chat" />
              <span>{action}</span>
            </QuoteButton>
            {second}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Light banner for text pages (about, privacy, terms, 404). */
export function TextHero({ label, crumb, title, accent, text }: { label: string; crumb?: string; title: string; accent: string; text?: string }) {
  return (
    <section id="top" className="border-b border-line pt-[calc(var(--nav-size)+clamp(2.5rem,5vw,5rem))] pb-[clamp(2rem,4vw,4rem)]">
      <div className="wrap">
        {crumb && (
          <nav aria-label="Breadcrumb" className="mb-[1.4rem] flex gap-[0.55rem] text-[0.95rem] text-muted">
            <Link href="/" className="-my-3 py-3 hover:text-ink hover:underline">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{crumb}</span>
          </nav>
        )}
        <Eyebrow>{label}</Eyebrow>
        <h1 className="mt-[0.9rem] text-[clamp(2.8rem,6vw,5.6rem)] leading-[1.02] tracking-[-0.045em] [&>em]:font-normal">
          <span>{title}</span> <em>{accent}</em>
        </h1>
        {text && <p className="mt-[1.1rem] max-w-[38em] text-[clamp(1.05rem,1.3vw,1.25rem)]">{text}</p>}
      </div>
    </section>
  );
}
