'use client';

import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { Photo } from './ui';
import { CCTV_GALLERY } from '@/data/content';

const { slides } = CCTV_GALLERY;

/** Distance from one slide to the next, and how far the row can scroll. */
function measure(row: HTMLUListElement) {
  const [a, b] = row.children as unknown as HTMLElement[];
  return { step: b.offsetLeft - a.offsetLeft, max: row.scrollWidth - row.clientWidth };
}

/** Sliding row of photos with dots. Swipe, scroll, or use the dots and arrows. */
export function CctvGallery() {
  const row = useRef<HTMLUListElement>(null);
  const [stops, setStops] = useState(slides.length);
  const [current, setCurrent] = useState(0);

  // One dot per position the row can stop at, which depends on how many slides fit.
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () => {
      const { step, max } = measure(el);
      const last = Math.ceil(max / step - 0.05);
      setStops(last + 1);
      setCurrent(el.scrollLeft >= max - 2 ? last : Math.min(last, Math.round(el.scrollLeft / step)));
    };
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, []);

  const go = (to: number) => {
    const el = row.current;
    if (el) el.scrollTo({ left: to * measure(el).step });
  };
  const arrow =
    'grid size-11 flex-none place-items-center rounded-full border border-line transition-colors hover:border-orange hover:bg-orange disabled:pointer-events-none disabled:opacity-35';

  return (
    <div className="mt-[clamp(1.8rem,3vw,3rem)] rounded-corner border border-line bg-white p-2 pb-4 md:p-3 md:pb-6">
      <ul
        ref={row}
        tabIndex={0}
        aria-label="Example spaces"
        className="relative flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain scroll-smooth rounded-[8px] [scrollbar-width:none] focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-orange-soft md:gap-3 [&::-webkit-scrollbar]:hidden"
      >
        {slides.map((s) => (
          <li key={s.label} className="relative aspect-[0.76] w-[74%] flex-none snap-start overflow-hidden rounded-[8px] bg-stone min-[480px]:w-[44%] md:w-[31%] xl:w-[19.2%]">
            <Photo shot={s} />
            <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-[#0b0f0ee6] to-transparent px-4 pt-12 pb-4 text-[1.05rem] leading-tight font-[620] tracking-[-0.02em] text-white">{s.label}</span>
          </li>
        ))}
      </ul>
      <div className="mt-4 flex items-center justify-center gap-2 md:mt-6">
        <button type="button" className={arrow} aria-label="Previous photo" disabled={current === 0} onClick={() => go(current - 1)}>
          <Icon name="prev" />
        </button>
        <div className="flex min-w-0">
          {Array.from({ length: stops }, (_, i) => (
            <button key={i} type="button" className="group grid h-11 w-6 place-items-center" aria-label={`Go to photo ${i + 1}`} aria-current={i === current} onClick={() => go(i)}>
              <span className="size-2.5 rounded-full border border-ink transition-colors group-hover:border-orange group-hover:bg-orange group-aria-[current=true]:border-orange group-aria-[current=true]:bg-orange" />
            </button>
          ))}
        </div>
        <button type="button" className={arrow} aria-label="Next photo" disabled={current >= stops - 1} onClick={() => go(current + 1)}>
          <Icon name="next" />
        </button>
      </div>
    </div>
  );
}
