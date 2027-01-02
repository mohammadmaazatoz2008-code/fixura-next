'use client';

import Image from 'next/image';
import { useState } from 'react';
import { Icon } from './Icon';
import { useQuote } from './QuoteProvider';
import { SwipeRow } from './SwipeRow';
import { Eyebrow } from './ui';
import { ROOMS } from '@/data/content';

const pad = (n: number) => String(n).padStart(2, '0');

/** Number, name and description at the top of a room card. */
function RoomIntro({ index }: { index: number }) {
  const { name, desc } = ROOMS[index];
  return (
    <div className="mb-[1.1rem]">
      <span className="mb-2 block text-[0.78rem] font-[650] tracking-[0.14em] text-brown">
        {pad(index + 1)} / {pad(ROOMS.length)}
      </span>
      <h3 className="mb-[0.4rem] font-serif text-[clamp(1.8rem,2.3vw,2.4rem)] leading-[1.1] font-[470] tracking-[-0.02em]">{name}</h3>
      <p className="m-0 text-base">{desc}</p>
    </div>
  );
}

function JobLabel({ index, label }: { index: number; label: string }) {
  return (
    <>
      <span className="job-num min-w-[1.6rem] font-serif text-base text-brown">{pad(index + 1)}</span>
      <span className="flex-1">{label}</span>
      <span className="inline-flex size-[2.05rem] shrink-0 items-center justify-center rounded-full border border-[#e0cdb9] transition-colors group-hover:border-orange group-hover:bg-orange group-hover:text-white">
        <Icon name="plus" className="size-4" />
      </span>
    </>
  );
}

const card = 'col-start-1 row-start-1 rounded-[18px] border border-[#ecdccb] bg-cream p-[clamp(1.4rem,2vw,2rem)]';
const jobRow =
  'flex w-full items-center gap-[0.9rem] border-t border-room-line py-[0.85rem] text-left text-[clamp(1rem,1.19vw,1.25rem)] font-medium tracking-[-0.02em] last:pb-0';

/** "Find by room": tap a room on the villa plan, then a job. */
export function RoomFinder() {
  const { openDetail } = useQuote();
  const [room, setRoom] = useState(0);
  const r = ROOMS[room];

  return (
    <section
      id="rooms"
      className="overflow-hidden bg-[radial-gradient(120%_90%_at_80%_40%,#fbf3ea_0%,transparent_60%),linear-gradient(180deg,#f7ebdf_0%,#f2e1d1_100%)]"
    >
      <div className="wrap flex flex-col items-stretch gap-6 py-section md:grid md:grid-cols-2 md:gap-8 xl:grid-cols-[38%_59%] xl:grid-rows-[auto_auto] xl:items-center xl:justify-between xl:gap-0 xl:py-[clamp(4rem,6vw,7.25rem)] min-[1101px]:grid-cols-[36%_60%]">
        <div className="md:self-start xl:self-end">
          <Eyebrow>Service finder</Eyebrow>
          <h2>
            Find by <em>room.</em>
          </h2>
          <p className="mt-[0.8rem] mb-[1.1rem] max-w-[24em] xl:mt-[1.2rem] xl:mb-[1.6rem]">
            Pick a room on the plan or below, then choose a job to see what’s included and book it.
          </p>
          <SwipeRow active={room} role="group" aria-label="Choose a room" className="mb-[1.2rem] gap-[0.4rem] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 xl:mb-[1.8rem]">
            {ROOMS.map((x, i) => (
              <button
                key={x.name}
                type="button"
                className="room-tab inline-flex min-h-11 flex-none items-center rounded-full border border-[#d6c3af] bg-white/45 px-[0.85rem] py-[0.45rem] text-[0.88rem] font-[560] text-[#4a3f35] transition-colors hover:border-[#b49a80] hover:bg-white aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white xl:min-h-0"
                data-room={i}
                aria-pressed={room === i}
                onClick={() => setRoom(i)}
              >
                {x.name}
              </button>
            ))}
          </SwipeRow>
        </div>

        <div
          id="model"
          className="relative w-full rounded-2xl bg-[#f6eadf] p-[clamp(0.6rem,1.4vw,1.4rem)] shadow-[0_1px_0_#ffffff_inset,0_30px_70px_-30px_#6b45204d,0_10px_24px_-12px_#6b452033] md:col-span-full md:row-start-1 md:w-[94%] md:justify-self-center md:rounded-[22px] xl:col-span-1 xl:col-start-2 xl:row-span-2 xl:w-full"
        >
          <Image
            src="/assets/images/villa-room-finder.webp"
            width={1536}
            height={1024}
            loading="lazy"
            alt="Cutaway villa with a living room, bathroom, kitchen, entrance, and a pool and garden."
            className="h-auto w-full rounded-[14px] [mask-composite:intersect] [mask-image:linear-gradient(0deg,transparent_0%,#000_7%,#000_93%,transparent_100%),linear-gradient(90deg,transparent_0%,#000_5%,#000_95%,transparent_100%)]"
          />
          <div role="group" aria-label="Choose an area" className="absolute inset-[clamp(0.6rem,1.4vw,1.4rem)]">
            {ROOMS.map((x, i) => {
              const on = room === i;
              return (
                <button
                  key={x.name}
                  type="button"
                  aria-label={x.name}
                  aria-pressed={on}
                  data-room={i}
                  onClick={() => setRoom(i)}
                  style={{ left: `${x.x}%`, top: `${x.y}%` }}
                  className={`pin absolute grid size-[1.9rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full backdrop-blur-[6px] transition-[background-color,box-shadow,color] duration-200 before:absolute before:inset-[calc((100%-44px)/2)] before:rounded-full before:content-[''] after:pointer-events-none after:absolute after:-inset-[7px] after:animate-pin-pulse after:rounded-full after:border-[1.5px] after:content-[''] md:size-[2.3rem] ${
                    on
                      ? 'z-[2] bg-orange text-white shadow-[0_0_0_7px_#ff642e38,0_8px_22px_#ff642e55] after:border-[#ff8d5799]'
                      : 'z-[1] bg-white/90 text-ink shadow-[0_6px_18px_#3a24103d] after:border-white/70 hover:bg-white'
                  }`}
                >
                  <Icon name="plus" className="size-[0.85rem] stroke-2 md:size-4" />
                  <span
                    // On phones, rooms at the back have their label above the pin, so it doesn't cover the pin in front.
                    className={`pointer-events-none absolute rounded-full px-[0.72rem] py-[0.32rem] text-[0.75rem] font-semibold whitespace-nowrap shadow-[0_4px_14px_#3a241026] md:text-[0.8rem] ${x.y < 40 ? 'max-md:bottom-[calc(100%+10px)] md:top-[calc(100%+10px)]' : 'top-[calc(100%+10px)]'} ${
                      on ? 'bg-ink text-white' : 'bg-white/95 text-[#2b2520] max-md:opacity-0'
                    }`}
                  >
                    {x.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div id="room-info" aria-live="polite" className="grid w-full md:self-center xl:self-start">
          {/* Invisible copies of every card keep the height the same, so the page doesn't jump when the room changes. */}
          {ROOMS.map((x, i) => (
            <div key={x.name} aria-hidden="true" className={`invisible ${card}`}>
              <RoomIntro index={i} />
              {x.jobs.map(([, label], j) => (
                <div key={label} className={jobRow}>
                  <JobLabel index={j} label={label} />
                </div>
              ))}
            </div>
          ))}
          <div key={`card-${room}`} className={`animate-enter shadow-[0_24px_50px_-28px_#6b45203d] ${card}`}>
            <RoomIntro index={room} />
            {r.jobs.map(([key, label], j) => (
              <button
                key={label}
                type="button"
                className={`group job-link transition-colors hover:text-[#c4461a] ${jobRow}`}
                data-detail={key}
                data-example={`${room}-${j}`}
                onClick={() => openDetail(key, `${room}-${j}`)}
              >
                <JobLabel index={j} label={label} />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
