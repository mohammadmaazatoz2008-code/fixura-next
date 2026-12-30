import type { Metadata } from 'next';
import Link from 'next/link';
import { TextHero } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { MoreServices } from '@/components/Sections';

export const metadata: Metadata = {
  title: { absolute: 'Page Not Found — Fixura' },
  description: 'This page could not be found.',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <>
      <TextHero label="Error 404" title="Page" accent="not found." text="The page may have moved, or the link may be wrong. Try one of these instead." />
      <section className="wrap flex flex-wrap gap-3 py-[clamp(2rem,3vw,3rem)]">
        <Link className="btn btn-ink" href="/">
          <Icon name="house" />
          Go to the home page
        </Link>
        <Link className="btn btn-outline" href="/contact">
          <Icon name="chat" />
          Contact us
        </Link>
      </section>
      <MoreServices eyebrow="Our services" heading={['Find a', 'service.']} />
    </>
  );
}
