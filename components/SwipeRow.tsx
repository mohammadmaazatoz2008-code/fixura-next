'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** Must match the fade width of .swipe-row in app/globals.css (4.5rem). */
const FADE = 72;

/**
 * A row that swipes sideways on phones. Its right edge fades while there is more to see.
 * `active` is the position of the selected item, which is scrolled into view when it changes.
 */
export function SwipeRow({ active, className = '', ...rest }: ComponentProps<'div'> & { active?: number }) {
  const row = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(true);

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () => setMore(el.scrollLeft + el.clientWidth < el.scrollWidth - 2);
    const ro = new ResizeObserver(update);
    ro.observe(el);
    el.addEventListener('scroll', update, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener('scroll', update);
    };
  }, []);

  // Moves the row only, never the page: a room can also be picked on the plan below its tabs.
  useEffect(() => {
    const el = row.current;
    const item = active === undefined ? undefined : (el?.children[active] as HTMLElement | undefined);
    if (!el || !item) return;
    const start = parseFloat(getComputedStyle(el).paddingLeft);
    const hidden = item.offsetLeft < el.scrollLeft + start - 1 || item.offsetLeft + item.offsetWidth > el.scrollLeft + el.clientWidth - FADE;
    if (hidden) el.scrollTo({ left: item.offsetLeft - start });
  }, [active]);

  return <div ref={row} data-more={more} className={`swipe-row ${className}`} {...rest} />;
}
