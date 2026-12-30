'use client';

import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Icon } from './Icon';
import { useQuote } from './QuoteProvider';
import { Eyebrow } from './ui';
import { QUOTE_GROUPS } from '@/lib/quote';

/** The band above the footer. The Book now page places the form itself, so it is never on a page twice. */
export function FooterQuote() {
  return usePathname() === '/get-a-quote' ? null : <QuickQuote />;
}

/** The orange "What needs fixing?" band. Carries service and area into the full form. */
export function QuickQuote() {
  const { openQuote } = useQuote();
  const [service, setService] = useState('');
  const [area, setArea] = useState('');
  return (
    <section className="bg-coral text-[#171815]" aria-labelledby="start-title" id="start">
      <div className="wrap grid grid-cols-1 gap-6 py-12 md:gap-[1.85rem] md:py-[3.75rem] xl:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] xl:items-center xl:gap-10 xl:py-[clamp(4rem,6vw,7.5rem)] 2xl:grid-cols-[minmax(0,1fr)_minmax(0,1.07fr)] 2xl:gap-[clamp(2.6rem,6vw,7rem)]">
        <div>
          <Eyebrow className="[&>i]:border-current">Book a service</Eyebrow>
          <h2 id="start-title" className="text-[clamp(2.4rem,11vw,3.4rem)] md:text-[clamp(2.5rem,10vw,4.5rem)] xl:text-[clamp(3rem,5.45vw,6.5rem)]">
            What needs <em>fixing?</em>
          </h2>
          <p className="mt-3 max-w-[56ch] font-[490] text-pretty text-ink md:mt-[1.15rem] xl:max-w-[43ch]">
            Choose a service and enter your area. Add the job details on the next screen and review your request before you share it.
          </p>
        </div>
        <form
          id="quick-start"
          className="grid min-w-0 grid-cols-1 gap-[1.12rem] sm:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] sm:gap-x-4 sm:gap-y-[1.35rem] 2xl:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)]"
          onSubmit={(e) => {
            e.preventDefault();
            openQuote({ key: service, area: area.trim() });
          }}
        >
          <label className="field-label min-w-0 text-[1.03rem]">
            Service
            <select id="quick-job" name="service" required className="field min-h-14 border-ink/45" value={service} onChange={(e) => setService(e.target.value)}>
              <option value="">Choose a service</option>
              {QUOTE_GROUPS.map((g) => (
                <optgroup key={g.label} label={g.label}>
                  {g.options.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.name}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </label>
          <label className="field-label min-w-0 text-[1.03rem]">
            Area in Dubai
            <input
              id="quick-area"
              name="area"
              maxLength={80}
              placeholder="e.g. Al Barsha"
              required
              autoComplete="address-level3"
              className="field min-h-14 border-ink/45"
              value={area}
              onChange={(e) => {
                e.target.setCustomValidity(e.target.value.trim() ? '' : 'Enter your area.');
                setArea(e.target.value);
              }}
            />
          </label>
          <button className="btn btn-ink col-span-full mt-1 px-8 py-[1.15rem] hover:border-white hover:bg-white hover:text-[#171815] sm:mt-0" type="submit">
            <Icon name="chat" />
            Continue to booking
          </button>
        </form>
      </div>
    </section>
  );
}
