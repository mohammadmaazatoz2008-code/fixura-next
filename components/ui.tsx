import Image from 'next/image';
import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';
import { PHOTOS, type Shot } from '@/data/content';

/** Small uppercase label with the orange bars. */
export function Eyebrow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`eyebrow ${className}`}>
      <i aria-hidden="true" />
      {children}
    </div>
  );
}

/** "How can we" + serif "help?" */
export function Accent({ text: [plain, accent], block }: { text: [string, string]; block?: boolean }) {
  return (
    <>
      {plain} <em className={block ? 'block' : undefined}>{accent}</em>
    </>
  );
}

/** Text with [label](/link) markup turned into links. */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[[^\]]+\]\([^)]+\))/g);
  return (
    <>
      {parts.map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        return m ? (
          <Link key={i} href={m[2]} className="inline-link">
            {m[1]}
          </Link>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        );
      })}
    </>
  );
}

/** A cropped photo that fills its box. */
export function Photo({ shot, className = '' }: { shot: Shot; className?: string }) {
  const { src, width, height } = PHOTOS[shot.photo];
  return (
    <Image src={src} width={width} height={height} alt={shot.alt} loading="lazy" className={`size-full object-cover ${className}`} style={{ objectPosition: shot.position }} />
  );
}

/** Structured data for search engines. */
export function JsonLd({ data }: { data: object[] }) {
  return (
    <>
      {data.map((d, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(d).replace(/</g, '\\u003c') }}
        />
      ))}
    </>
  );
}

/** Heading on the left, text or a button on the right (stacked on phones). */
export function SplitHeading({ title, children, as: H = 'h2', id }: { title: ReactNode; children?: ReactNode; as?: 'h1' | 'h2'; id?: string }) {
  return (
    <div className="flex flex-col items-start gap-4 md:flex-row md:items-center md:justify-between md:gap-6">
      <H id={id} className="-ml-[0.028em]">
        {title}
      </H>
      {children}
    </div>
  );
}

/** Heading above a row of cards: on the left on phones, centred on larger screens. `children` is an optional line of text. */
export function SectionHead({ eyebrow, heading, children }: { eyebrow: string; heading: [string, string]; children?: ReactNode }) {
  return (
    <div className="mx-auto max-w-[62rem] md:text-center">
      <Eyebrow className="md:justify-center">{eyebrow}</Eyebrow>
      <h2 className="section-title">
        <Accent text={heading} />
      </h2>
      {children && <p className="mt-4 max-w-[58ch] md:mx-auto md:text-balance">{children}</p>}
    </div>
  );
}
