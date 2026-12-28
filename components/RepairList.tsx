'use client';

import { useRef, useState } from 'react';
import { Icon } from './Icon';
import { useQuote } from './QuoteProvider';
import { Eyebrow } from './ui';
import { REPAIR_JOBS } from '@/data/content';

/** Tick several jobs and send them in one quote request. */
export function RepairList() {
  const { openQuote } = useQuote();
  const [ticked, setTicked] = useState<Set<number>>(new Set());
  const first = useRef<HTMLInputElement>(null);
  const total = ticked.size;
  const plural = (n: number) => `${n} job${n === 1 ? '' : 's'}`;

  const request = () => {
    const jobs = REPAIR_JOBS.filter((_, i) => ticked.has(i));
    const kinds = new Set(jobs.map((j) => j.kind));
    openQuote({ key: kinds.size === 1 ? jobs[0].kind : 'other', preset: jobs.map((j) => '• ' + j.label).join('\n') });
  };

  return (
    <section id="repair-list" aria-labelledby="bundle-title" className="bg-ink text-white">
      <div className="wrap grid grid-cols-1 gap-[1.85rem] py-[3.75rem] md:gap-9 xl:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] xl:items-center xl:gap-12 xl:py-[clamp(4rem,6vw,7.5rem)] min-[1151px]:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] min-[1151px]:gap-[clamp(2.6rem,6vw,7rem)]">
        <div>
          <Eyebrow>One quote request</Eyebrow>
          <h2 id="bundle-title">
            Tick your <em className="xl:block">jobs.</em>
          </h2>
          <p className="mt-[0.8rem] max-w-[56ch] text-[#e6e7e3] md:mt-[1.15rem] xl:max-w-[38ch]">
            Select everything that needs attention. We’ll review the jobs together and let you know which ones can be handled in the same visit.
          </p>
        </div>
        <div>
          <fieldset className="m-0 min-w-0 border-0 p-0">
            <legend className="mb-[0.62rem] p-0 text-[clamp(1.27rem,1.6vw,1.9rem)] font-[620] tracking-[-0.025em]">Choose one or more jobs</legend>
            <div className="check-list grid grid-cols-1 gap-x-4 xs:grid-cols-2 min-[1151px]:gap-x-[1.6rem]">
              {REPAIR_JOBS.map((j, i) => (
                <label
                  key={j.label}
                  className="flex min-h-11 cursor-pointer items-start gap-[0.55rem] border-b border-white/25 py-[0.85rem] text-base leading-[1.4] sm:items-center md:min-h-[3.65rem] md:gap-[0.76rem] md:py-[0.94rem] md:text-[clamp(1rem,1.24vw,1.22rem)] [&:hover_.tick]:border-orange"
                >
                  <input
                    ref={i === 0 ? first : undefined}
                    type="checkbox"
                    className="tick mt-[0.05rem] sm:mt-0"
                    value={j.label}
                    data-kind={j.kind}
                    checked={ticked.has(i)}
                    onChange={(e) => {
                      const next = new Set(ticked);
                      if (e.target.checked) next.add(i);
                      else next.delete(i);
                      setTicked(next);
                    }}
                  />
                  <span>{j.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <div className="mt-[1.7rem] flex flex-wrap items-center justify-center gap-x-[0.85rem] gap-y-[0.72rem] sm:justify-start md:mt-8 md:gap-x-[1.3rem] md:gap-y-[0.9rem]">
            <button id="list-quote" type="button" className="btn btn-orange w-full sm:w-auto" onClick={request}>
              <Icon name="quote" />
              <span>{total ? `Get a quote for ${plural(total)}` : 'Request a quote'}</span>
            </button>
            <span id="list-tally" role="status" className="text-base text-[#eee]">
              {total ? `${plural(total)} selected` : 'You can add more details next.'}
            </span>
            {total > 0 && (
              <button
                type="button"
                className="inline-link min-h-11"
                onClick={() => {
                  setTicked(new Set());
                  first.current?.focus({ preventScroll: true });
                }}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
