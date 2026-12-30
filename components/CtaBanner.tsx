import Image from 'next/image';
import Link from 'next/link';
import { Icon } from './Icon';
import { QuoteButton } from './QuoteButton';
import { Accent, Eyebrow } from './ui';
import { PHOTOS, type Cta } from '@/data/content';
import { WHATSAPP_URL } from '@/data/site';

/** Photo banner with a quote button. The text is in CTA (data/content.ts), or `cta` in data/services.ts for a service page. On phones the text is on black with the photo below it. */
export function CtaBanner({ content: c, quote, button = 'Book now', className = '' }: { content: Cta; quote?: string; button?: string; className?: string }) {
  const photo = PHOTOS[c.photo];
  return (
    <section id="book" aria-labelledby="book-title" className={`wrap ${className}`}>
      <div className="relative isolate overflow-hidden rounded-[20px] bg-black text-white md:flex md:min-h-[clamp(25rem,36vw,36rem)] md:items-center">
        <Image
          src={photo.src}
          width={photo.width}
          height={photo.height}
          alt={c.alt}
          loading="lazy"
          className="absolute inset-x-0 bottom-0 -z-20 h-[17rem] w-full object-cover object-right md:h-full"
        />
        <div aria-hidden="true" className="cta-shade absolute inset-x-0 bottom-0 -z-10 h-[17rem] md:h-full" />
        <div className="px-[1.4rem] pt-10 pb-[17.25rem] max-md:text-center md:w-[62%] md:p-[clamp(2.4rem,4.5vw,5rem)] xl:w-[56%]">
          <Eyebrow className="md:text-glow max-md:mb-3.5 max-md:justify-center max-md:text-[0.77rem]">{c.eyebrow}</Eyebrow>
          <h2 id="book-title" className="md:text-glow font-[680] [&_em]:text-orange [&_em]:[-webkit-text-stroke:0.014em_currentColor] max-md:text-[clamp(1.7rem,8vw,2.2rem)] xl:text-[clamp(3rem,4.2vw,5rem)]">
            <Accent text={c.heading} />
          </h2>
          <p className="md:text-glow mt-4 max-w-[40ch] text-balance max-md:mx-auto text-white max-md:text-[1.02rem]">{c.text}</p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <QuoteButton quote={quote} className="btn btn-orange">
              <Icon name="calendar" />
              {button}
            </QuoteButton>
            {c.second === 'whatsapp' && WHATSAPP_URL ? (
              <a className="btn btn-glass" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" />
                WhatsApp us
              </a>
            ) : (
              <Link className="btn btn-glass" href="/repair-list">
                <Icon name="quote" />
                Build a repair list
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
