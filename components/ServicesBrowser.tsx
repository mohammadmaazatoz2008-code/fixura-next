'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from './Icon';
import { useQuote } from './QuoteProvider';
import { CARD_GROUPS, CARDS, PHOTOS } from '@/data/content';

type Group = 'repair' | 'build' | 'protect';
const PHOTO_POSITION: Record<string, string> = { care: '82% 50%', villa: '73% center' };

/** Service cards with the "Maintenance / Renovation / CCTV" tabs (tabs hidden on the maintenance page). */
export function ServicesBrowser({ initial = 'repair', tabs = true }: { initial?: Group; tabs?: boolean }) {
  const { openQuote, openDetail } = useQuote();
  const [group, setGroup] = useState<Group>(initial);
  const cards = Object.entries(CARDS).filter(([, c]) => c.group === group);

  return (
    <>
      {tabs && (
        <div
          role="group"
          aria-label="Filter services"
          className="my-[1.42rem] grid grid-cols-3 gap-[0.3rem] rounded-2xl border border-line bg-sand p-[0.3rem] md:mt-[clamp(2.1rem,3.25vw,3.8rem)] md:mb-8 md:flex md:items-center md:gap-[2.1rem] md:rounded-none md:border-x-0 md:border-t-0 md:bg-transparent md:p-0 xl:gap-[clamp(1.8rem,3.4vw,4.25rem)]"
        >
          {CARD_GROUPS.map((g) => (
            <button
              key={g.key}
              type="button"
              data-filter={g.key}
              aria-label={g.label}
              aria-pressed={group === g.key}
              onClick={() => setGroup(g.key)}
              className="flex min-h-[3.4rem] items-center justify-center rounded-xl px-[0.35rem] py-[0.55rem] text-center text-[0.9375rem] whitespace-nowrap max-xs:px-0.5 leading-[1.2] font-[620] text-muted transition-colors hover:text-ink aria-pressed:bg-white aria-pressed:text-ink aria-pressed:shadow-[0_1px_3px_#0000001f] md:-mb-px md:min-h-0 md:rounded-none md:border-b-2 md:border-transparent md:px-0 md:py-4 md:whitespace-normal md:text-[clamp(1rem,1.21vw,1.3rem)] md:font-[550] md:tracking-[-0.026em] md:aria-pressed:border-orange md:aria-pressed:bg-transparent md:aria-pressed:shadow-none"
            >
              <span className="md:hidden">{g.short}</span>
              <span className="max-md:hidden">{g.label}</span>
            </button>
          ))}
        </div>
      )}

      <div id="service-grid" data-view={group} aria-live="polite">
        {group === 'protect' ? (
          <article className="cctv-feature grid animate-arrive grid-cols-1 items-center overflow-hidden rounded-2xl border border-line bg-white md:grid-cols-[44%_56%] xl:grid-cols-[1fr_0.95fr]">
            <Image
              src={PHOTOS.security.src}
              width={PHOTOS.security.width}
              height={PHOTOS.security.height}
              alt="Camera under a villa entrance canopy"
              className="aspect-[1.62] size-full object-cover md:aspect-auto md:max-h-[34rem]"
            />
            <div className="p-[1.45rem] md:p-[clamp(2rem,4vw,5rem)]">
              <h3 className="mb-4 text-[1.8rem] md:text-[clamp(2rem,3vw,3.7rem)]">CCTV installation &amp; maintenance</h3>
              <p className="mb-[1.6rem] max-w-[28em]">
                Choose a new camera system or keep your existing one running. We handle fitting, recorder setup and mobile viewing for homes and businesses.
              </p>
              <div className="flex flex-wrap items-center gap-5">
                <button type="button" className="btn btn-orange" data-quote="security" onClick={() => openQuote({ key: 'security' })}>
                  Book a CCTV service
                </button>
                <Link className="text-link" href="/cctv">
                  View CCTV services
                </Link>
              </div>
            </div>
          </article>
        ) : (
          <div
            className={`grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-[clamp(0.9rem,1.6vw,1.8rem)] ${
              group === 'build' ? 'xl:grid-cols-3' : 'xl:grid-cols-4'
            }`}
          >
            {cards.map(([key, c], i) => (
              <button
                key={key}
                type="button"
                data-detail={key}
                onClick={() => openDetail(key)}
                aria-labelledby={`service-name-${key}`}
                aria-describedby={`summary-${key}`}
                style={{ animationDelay: `${i * 0.05}s` }}
                className="card card-hover group service-card grid min-w-0 animate-arrive grid-cols-[6.6rem_minmax(0,1fr)] text-left md:flex md:flex-col"
              >
                <span className={`relative block w-full ${group === 'build' ? 'md:h-[clamp(12rem,24vw,19rem)]' : 'md:h-[clamp(12rem,26vw,17rem)]'} xl:h-[clamp(13rem,16.5vw,20rem)]`}>
                  <Image
                    src={PHOTOS[c.photo].src}
                    width={PHOTOS[c.photo].width}
                    height={PHOTOS[c.photo].height}
                    alt=""
                    loading="lazy"
                    className="absolute inset-0 size-full rounded-l-[15px] bg-stone object-cover md:rounded-t-[15px] md:rounded-bl-none"
                    style={{ objectPosition: PHOTO_POSITION[c.photo] }}
                  />
                  <span className="badge absolute -bottom-7 left-6 max-md:hidden">
                    <Icon name={c.icon} />
                  </span>
                </span>
                <span className="flex flex-1 flex-col items-start p-4 md:px-6 md:pt-11 md:pb-6">
                  <strong
                    id={`service-name-${key}`}
                    className="mb-1 block text-[1.2rem] leading-[1.18] font-[640] tracking-[-0.024em] md:mb-2 md:text-[1.32rem] xl:text-[clamp(1.32rem,1.6vw,1.8rem)]"
                  >
                    {c.name}
                  </strong>
                  <span id={`summary-${key}`} className="mb-3 block text-[0.98rem] leading-[1.45] text-pretty text-muted md:text-base">
                    {c.summary}
                  </span>
                  <span className="arrow-link mt-auto" aria-hidden="true">
                    View service
                    <Icon name="arrow" />
                  </span>
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {group !== 'protect' && (
        <div className="mt-[1.4rem] flex flex-wrap items-center gap-x-[0.5em] gap-y-[0.35em] border-t border-line pt-[1.1rem] md:mt-[2.4rem] md:pt-[1.55rem]">
          {group === 'repair' ? (
            <>
              <p>Got a few things to fix?</p>
              <Link className="inline-link text-[clamp(1.06rem,1.25vw,1.2rem)]" href="/repair-list">
                Build a repair list
              </Link>
            </>
          ) : (
            <>
              <p>Want to see what could change?</p>
              <Link className="inline-link text-[clamp(1.06rem,1.25vw,1.2rem)]" href="/renovation#projects">
                Compare renovation ideas
              </Link>
            </>
          )}
        </div>
      )}
    </>
  );
}
