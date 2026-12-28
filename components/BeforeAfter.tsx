'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { useQuote } from './QuoteProvider';
import { Eyebrow } from './ui';
import { PROJECTS, type ProjectKey } from '@/data/content';

const tag =
  'absolute top-[0.94rem] rounded-full bg-[#141613d9] px-[0.92rem] py-[0.42rem] text-[0.9rem] font-[550] tracking-[-0.015em] text-white backdrop-blur-[12px] md:top-[1.6rem] md:px-[1.15rem] md:py-[0.55rem] md:text-[0.94rem]';

/** The picture with the draggable divider. One native range input works with keys, mouse and touch. */
function Comparison({
  project,
  split,
  setSplit,
  full,
  onZoom,
}: {
  project: ProjectKey;
  split: number;
  setSplit: (n: number) => void;
  full?: boolean;
  onZoom?: () => void;
}) {
  const p = PROJECTS[project];
  const box = useRef<HTMLDivElement>(null);
  const before = useRef<HTMLSpanElement>(null);
  const after = useRef<HTMLSpanElement>(null);
  const [show, setShow] = useState({ before: true, after: true });

  // Hide a label while the divider covers it.
  useEffect(() => {
    const check = () => {
      const w = box.current?.clientWidth ?? 0;
      const at = (w * split) / 100;
      const b = before.current;
      const a = after.current;
      setShow({
        before: !b || at > b.offsetLeft + b.offsetWidth + 5,
        after: !a || at < a.offsetLeft - 5,
      });
    };
    check();
    const ro = new ResizeObserver(check);
    if (box.current) ro.observe(box.current);
    return () => ro.disconnect();
  }, [split]);

  return (
    <div
      ref={box}
      data-project={project}
      className={`relative isolate overflow-hidden rounded-corner bg-[#292a27] select-none has-[input:focus-visible]:outline-3 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-orange ${
        full ? 'mx-auto max-h-[92svh] w-auto max-w-full' : 'h-[clamp(19rem,85vw,28rem)] w-full md:h-[clamp(27rem,43vw,49rem)]'
      }`}
      style={full ? { aspectRatio: `${p.width} / ${p.height}` } : undefined}
    >
      <div className="absolute inset-0">
        <Image src={p.afterSrc} width={p.width} height={p.height} alt={`After concept. ${p.after}`} loading="lazy" className="size-full object-cover" style={{ objectPosition: p.position }} />
        <span ref={after} className={`${tag} right-[0.94rem] md:right-[1.6rem]`} style={{ visibility: show.after ? 'visible' : 'hidden' }}>
          After
        </span>
      </div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
        <Image src={p.beforeSrc} width={p.width} height={p.height} alt={`Before concept. ${p.before}`} loading="lazy" className="size-full object-cover" style={{ objectPosition: p.position }} />
        <span ref={before} className={`${tag} left-[0.94rem] md:left-[1.6rem]`} style={{ visibility: show.before ? 'visible' : 'hidden' }}>
          Before
        </span>
      </div>
      <div className="pointer-events-none absolute h-full w-0.5 -translate-x-1/2 bg-paper" style={{ left: `${split}%` }}>
        <span className="absolute top-1/2 left-1/2 grid size-[2.9rem] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper text-ink shadow-[0_6px_22px_#1e15072e] transition-colors md:size-[3.65rem] [[data-project]:has(input:active)_&]:bg-orange">
          <Icon name="move" className="size-[1.7rem]" />
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={1}
        value={split}
        onChange={(e) => setSplit(Number(e.target.value))}
        aria-label="Reveal the before design"
        aria-valuetext={`${split} percent before, ${100 - split} percent after`}
        className="compare-range"
      />
      {onZoom && (
        <button
          type="button"
          onClick={onZoom}
          aria-label="View full comparison"
          className="absolute right-[0.94rem] bottom-[0.94rem] inline-flex size-11 items-center justify-center rounded-full bg-[#151612ca] text-white backdrop-blur-[18px] transition-colors hover:bg-paper hover:text-ink md:right-[1.55rem] md:bottom-[1.55rem] md:size-[3.1rem]"
        >
          <Icon name="expand" />
        </button>
      )}
    </div>
  );
}

/** "Before & after" concepts with Kitchen / Villa / Office. */
export function BeforeAfter() {
  const { openQuote } = useQuote();
  const [project, setProject] = useState<ProjectKey>('kitchen');
  const [split, setSplit] = useState(44);
  const dialog = useRef<HTMLDialogElement>(null);
  const zoomButton = useRef<HTMLDivElement>(null);
  const p = PROJECTS[project];

  return (
    <section id="projects" className="bg-ink py-section text-paper">
      <div className="wrap">
        <Eyebrow>Project concepts</Eyebrow>
        <div className="mb-[1.36rem] flex flex-col items-start gap-4 md:mb-[0.7rem] md:flex-row md:items-center md:justify-between md:gap-6">
          <h2 className="-ml-[0.028em]">
            Before <em>&amp; after.</em>
          </h2>
          <div role="group" aria-label="Compare a project" className="flex items-center gap-[clamp(1.6rem,2.25vw,3rem)]">
            {(Object.keys(PROJECTS) as ProjectKey[]).map((k) => (
              <button
                key={k}
                type="button"
                data-project={k}
                aria-pressed={project === k}
                onClick={() => {
                  setProject(k);
                  setSplit(44);
                }}
                className="project-choice relative -mb-px min-h-11 border-b-2 border-transparent py-[0.72rem] text-[clamp(1rem,1.21vw,1.3rem)] font-[550] tracking-[-0.026em] text-[#dadbd5] transition-colors hover:text-white aria-pressed:border-orange aria-pressed:text-white"
              >
                {PROJECTS[k].label}
              </button>
            ))}
          </div>
        </div>
        <p className="mb-8 text-[#e7e7e3]">Drag the divider to see what changes in each design.</p>
        <div ref={zoomButton} key={project} className="animate-enter">
          <Comparison project={project} split={split} setSplit={setSplit} onZoom={() => dialog.current?.showModal()} />
        </div>
        <div className="mt-[1.34rem] flex flex-col items-start gap-[1.35rem] md:mt-[1.8rem] md:flex-row md:items-center md:justify-between md:gap-6">
          <div aria-live="polite">
            <h3>{p.title}</h3>
            <p className="mt-[0.58rem] max-w-[46em] text-[#e0e2db]">{p.description}</p>
          </div>
          <button type="button" className="btn btn-orange" data-quote={p.quote} onClick={() => openQuote({ key: p.quote })}>
            {p.button}
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label="Full project comparison"
        className="m-auto w-[96vw] max-w-none overflow-visible bg-transparent p-0 text-white backdrop:bg-[#0f100ff5]"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current?.close();
        }}
        onClose={() => zoomButton.current?.querySelector<HTMLButtonElement>('[aria-label="View full comparison"]')?.focus()}
      >
        <button type="button" className="close-btn fixed" onClick={() => dialog.current?.close()} aria-label="Close full view">
          <Icon name="close" />
        </button>
        <Comparison project={project} split={split} setSplit={setSplit} full />
      </dialog>
    </section>
  );
}
