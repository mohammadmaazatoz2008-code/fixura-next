import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { Icon } from './Icon';
import { QuoteButton } from './QuoteButton';
import { Eyebrow } from './ui';
import type { Photo } from '@/data/services';

const btn =
  'btn min-h-12 gap-[0.45rem] px-[clamp(0.9rem,3.85vw,1.4rem)] py-[0.78rem] text-[clamp(0.925rem,3.74vw,1rem)] max-[430px]:[&_.ic]:hidden md:min-h-[3.63rem] md:gap-3 md:px-[1.58rem] md:text-[1.03rem] short:min-h-12 short:py-2';
export const heroButton = btn;

/** Dark photo banner at the top of the home page and service pages. The photo fills the banner behind the text; on phones the text and buttons are on plain dark, with the photo below them and only the first sentence of `text`. */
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
  primary,
  second,
  label_id,
}: {
  variant?: 'home' | 'page';
  id?: string;
  photo: Photo;
  alt: string;
  crumb?: string;
  label: string;
  /** Shown in white. `accent` follows on its own line in orange. */
  title: ReactNode;
  accent: string;
  text: string;
  quote: string;
  action: string;
  /** Replaces the main button, which opens the booking form. */
  primary?: ReactNode;
  second: ReactNode;
  label_id?: string;
}) {
  const home = variant === 'home';
  const [, first, rest] = text.match(/^(.+?[.?!])\s+(.+)$/) ?? [null, text, ''];
  const long = action.length > 14;
  return (
    <section id={id} aria-label={label_id} className="relative isolate overflow-hidden bg-coal text-white [--photo:min(84vw,24rem)] max-md:bg-black">
      <div className="scenes pointer-events-none absolute inset-0 -z-10 overflow-hidden max-md:top-auto max-md:h-[calc(var(--photo)+4.5rem)]">
        <Image
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={alt}
          priority
          className={`absolute inset-0 size-full object-cover ${photo.fit === 'below-nav' ? 'max-md:top-5 max-md:h-[calc(100%-1.25rem)] md:top-[var(--nav-size)] md:h-[calc(100%-var(--nav-size))]' : ''}`}
          style={{ objectPosition: photo.fit === 'below-nav' ? 'right top' : photo.position }}
        />
      </div>
      <div
        className={`wrap flex flex-col justify-center pt-[calc(var(--nav-size)+0.5rem)] max-md:pb-[var(--photo)] md:pt-[var(--nav-size)] low:pt-[var(--nav-size)] md:short:min-h-svh short:pt-[var(--nav-size)] short:pb-0 ${
          home
            ? 'md:min-h-[max(42rem,100svh)] md:pb-28 xl:min-h-[max(46rem,100svh)] xl:pb-[clamp(7.5rem,10.1vw,11rem)]'
            : 'md:min-h-[max(34rem,min(74svh,52rem))] md:pb-[clamp(4rem,6vw,7rem)]'
        }`}
      >
        {/* low: keeps the main button above the Call / WhatsApp bar on short phones */}
        <div className="py-[2.3rem] low:pt-4 short:py-4 max-md:text-center xl:pt-12 xl:pb-8">
          {crumb && (
            <nav aria-label="Breadcrumb" className="md:text-glow mb-[1.4rem] low:mb-3 flex max-md:justify-center gap-[0.55rem] text-[0.95rem] short:mb-2.5">
              <Link href="/" className="-my-3 py-3 hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{crumb}</span>
            </nav>
          )}
          <Eyebrow className="md:text-glow max-md:justify-center max-md:mb-3.5 max-md:text-[0.77rem] low:mb-3 short:mb-3 xl:mb-[clamp(1.5rem,2vw,2rem)] xl:tracking-[0.145em]">
            <span>{label}</span>
          </Eyebrow>
          <h1
            className={`md:text-glow md:-ml-[0.045em] max-md:[&>em]:mx-auto max-md:[&>span]:mx-auto leading-[1.08] font-[680] [&>em]:text-orange [&>em]:[-webkit-text-stroke:0.014em_currentColor] tracking-[-0.044em] xl:leading-[1.05] xl:tracking-[-0.052em] [&>em]:mt-[0.095em] md:[&>em]:ml-[0.022em] [&>em]:block [&>em]:w-fit [&>em]:text-[1.085em] [&>em]:leading-[1.05] [&>em]:tracking-[-0.032em] xl:[&>em]:text-[1.035em] xl:[&>em]:leading-[1.04] [&>span]:block [&>span]:w-fit short:text-[2.3rem] short:[&>em]:inline short:[&>span]:inline ${
              home
                ? 'text-[clamp(1.75rem,9vw,2.5rem)] md:[&>span]:max-w-[10em] md:text-[clamp(3.8rem,8.2vw,4.9rem)] xl:text-[clamp(4.1rem,min(5.9vw,11vh),7.6rem)]'
                : 'text-[clamp(1.8rem,9.2vw,2.55rem)] md:text-[clamp(3.3rem,min(5.7vw,10.5vh),7.2rem)]'
            }`}
          >
            <span>{title}</span> <em>{accent}</em>
          </h1>
          <p className="md:text-glow max-md:mx-auto mt-3 mb-5 max-w-[25em] text-[1.06rem] md:mt-[1.05rem] md:mb-[1.7rem] md:text-[1.2rem] leading-[1.52] font-[470] text-pretty text-white md:max-w-[24em] short:mt-2 short:mb-4 short:max-w-[42em] short:text-base xl:mt-[1.2rem] xl:mb-8 xl:max-w-[min(28em,42vw)] xl:text-balance xl:text-[clamp(1.15rem,1.47vw,1.45rem)]">
            {first}
            {rest && <span className="max-md:hidden"> {rest}</span>}
          </p>
          <div className="flex flex-wrap items-center gap-[0.65rem] max-md:justify-center md:gap-[0.9rem]">
            {primary || (
              <QuoteButton quote={quote} className={`${btn} btn-orange`}>
                <Icon name="chat" />
                {/* Long names are shortened on phones, so both buttons fit on one row */}
                <span className={long ? 'max-md:hidden' : ''}>{action}</span>
                {long && <span className="md:hidden">Book now</span>}
              </QuoteButton>
            )}
            {second}
          </div>
        </div>
      </div>
    </section>
  );
}

/** Light banner for text pages (about, privacy, terms, 404). `children` sits on the right on larger screens. */
export function TextHero({ label, crumb, title, accent, text, children }: { label: string; crumb?: string; title: string; accent: string; text?: string; children?: ReactNode }) {
  return (
    <section id="top" className="border-b border-line pt-[calc(var(--nav-size)+clamp(2.5rem,5vw,5rem))] pb-[clamp(2rem,4vw,4rem)]">
      <div className={`wrap ${children ? 'grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-[clamp(2.5rem,6vw,7rem)]' : ''}`}>
        <div>
          {crumb && (
            <nav aria-label="Breadcrumb" className="mb-[1.4rem] flex gap-[0.55rem] text-[0.95rem] text-muted">
              <Link href="/" className="-my-3 py-3 hover:text-ink hover:underline">
                Home
              </Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{crumb}</span>
            </nav>
          )}
          <Eyebrow className="max-md:mb-3.5 max-md:text-[0.72rem]">{label}</Eyebrow>
          <h1 className="mt-[0.9rem] text-[clamp(1.8rem,9vw,2.4rem)] md:text-[clamp(2.8rem,6vw,5.6rem)] leading-[1.02] font-[680] tracking-[-0.045em] [&>em]:font-normal [&>em]:text-rust [&>em]:[-webkit-text-stroke:0.014em_currentColor]">
            <span>{title}</span> <em>{accent}</em>
          </h1>
          {text && <p className="mt-[1.1rem] max-w-[38em] text-[0.95rem] md:text-[clamp(1.05rem,1.3vw,1.25rem)]">{text}</p>}
        </div>
        {children}
      </div>
    </section>
  );
}
