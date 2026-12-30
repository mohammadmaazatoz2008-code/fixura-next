'use client';

import { useState } from 'react';
import { Icon } from './Icon';
import { useQuote } from './QuoteProvider';
import { Eyebrow } from './ui';
import { CCTV_PLACES } from '@/data/content';

/** Choose a property and the spots to cover, then carry both into the booking form. */
export function CctvPlanner() {
  const { openQuote } = useQuote();
  const [placeIndex, setPlaceIndex] = useState(0);
  const [spots, setSpots] = useState<string[]>([]);
  const [existing, setExisting] = useState(false);
  const place = CCTV_PLACES[placeIndex];
  const total = spots.length;
  const plural = `${total} area${total === 1 ? '' : 's'}`;

  const request = () => {
    // Keep the order shown on screen, not the order they were ticked in.
    const chosen = place.spots.filter((s) => spots.includes(s));
    const lines = [
      ...(chosen.length ? ['Areas to cover:', ...chosen.map((s) => '• ' + s)] : []),
      ...(existing ? ['I already have cameras or a recorder.'] : []),
    ];
    openQuote({
      key: existing ? 'security/upgrades' : 'security/new-installation',
      property: place.property,
      preset: lines.join('\n'),
    });
  };

  return (
    <section id="planner" aria-labelledby="planner-title" className="bg-ink text-white">
      <div className="wrap grid grid-cols-1 gap-[1.85rem] py-[3.75rem] md:gap-9 xl:grid-cols-[minmax(0,0.84fr)_minmax(0,1.16fr)] xl:items-center xl:gap-[clamp(2.6rem,6vw,7rem)] xl:py-[clamp(4rem,6vw,7.5rem)]">
        <div>
          <Eyebrow>Plan your cameras</Eyebrow>
          <h2 id="planner-title">
            What do you want <em>to see?</em>
          </h2>
          <p className="mt-[0.8rem] max-w-[56ch] text-[#e6e7e3] md:mt-[1.15rem] xl:max-w-[38ch]">
            Choose your property and tick the areas that matter. We’ll use your list to plan camera positions with you.
          </p>
        </div>
        <div className="min-w-0">
          <fieldset className="m-0 min-w-0 border-0 p-0">
            <legend className="mb-3 p-0 text-[1.27rem] font-[620] tracking-[-0.025em]">Your property</legend>
            <div className="grid grid-cols-3 gap-2 md:gap-3">
              {CCTV_PLACES.map((p, i) => (
                <label
                  key={p.title}
                  className="relative flex min-h-14 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-corner border border-white/35 px-2 py-3 text-center text-[0.95rem] max-xs:px-1 max-xs:text-[0.875rem] leading-tight font-[620] transition-colors hover:border-orange has-checked:border-orange has-checked:bg-orange has-checked:text-[#161614] has-focus-visible:outline-3 has-focus-visible:outline-offset-4 has-focus-visible:outline-white md:flex-row md:gap-2.5 md:text-base"
                >
                  <input
                    type="radio"
                    name="cctv-property"
                    className="absolute inset-0 m-0 size-full cursor-pointer appearance-none opacity-0"
                    checked={i === placeIndex}
                    onChange={() => {
                      setPlaceIndex(i);
                      setSpots([]);
                    }}
                  />
                  <Icon name={p.icon} />
                  {p.title}
                </label>
              ))}
            </div>
          </fieldset>
          <p className="mt-4 text-base text-[#e6e7e3]">{place.text}</p>

          <fieldset className="m-0 mt-6 min-w-0 border-0 p-0">
            <legend className="mb-1 p-0 text-[1.27rem] font-[620] tracking-[-0.025em]">Areas to cover</legend>
            <div className="grid grid-cols-1 gap-x-6 xs:grid-cols-2">
              {place.spots.map((s) => (
                <label key={s} className="flex min-h-[3.4rem] cursor-pointer items-center gap-3 border-b border-white/25 py-3 text-base leading-[1.4] [&:hover_.tick]:border-orange">
                  <input
                    type="checkbox"
                    className="tick"
                    checked={spots.includes(s)}
                    onChange={(e) => setSpots(e.target.checked ? [...spots, s] : spots.filter((x) => x !== s))}
                  />
                  <span>{s}</span>
                </label>
              ))}
            </div>
          </fieldset>
          <label className="mt-5 flex min-h-11 cursor-pointer items-center gap-3 text-base [&:hover_.tick]:border-orange">
            <input type="checkbox" className="tick" checked={existing} onChange={(e) => setExisting(e.target.checked)} />
            <span>I already have cameras or a recorder</span>
          </label>

          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <button id="planner-quote" type="button" className="btn btn-orange w-full sm:w-auto" onClick={request}>
              <Icon name="camera" />
              <span>{total ? `Book now for ${plural}` : 'Book a CCTV service'}</span>
            </button>
            <span role="status" className="text-base text-[#eee]">
              {total ? `${plural} selected` : 'Not sure? We can advise on a site visit.'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
