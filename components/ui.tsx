import Link from 'next/link';
import { Fragment, type ReactNode } from 'react';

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

/** Paragraph on the right of a SplitHeading. */
export function SideNote({ children }: { children: ReactNode }) {
  return <p className="max-w-[28em] md:max-w-[40%] xl:max-w-[min(34%,24em)]">{children}</p>;
}
