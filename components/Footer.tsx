import Image from 'next/image';
import Link from 'next/link';
import { Icon } from './Icon';
import { CATEGORIES } from '@/data/services';
import { CONTACT, GOOGLE_REVIEW_URL, PHONE_URL, SOCIAL, WHATSAPP_URL } from '@/data/site';

const footLink =
  'flex min-h-11 items-center text-[0.96rem] tracking-[-0.015em] text-[#e0e1dc] hover:text-white hover:underline hover:underline-offset-4 md:text-base xl:min-h-0';

export function Footer() {
  return (
    <footer className="bg-ink pb-[calc(var(--quick-bar)+4.75rem)] text-paper">
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1.25fr)_minmax(0,0.85fr)] gap-x-5 gap-y-10 py-12 md:grid-cols-[1.4fr_1fr_0.75fr] md:gap-8 xl:grid-cols-[2fr_1fr_0.65fr] xl:gap-[2.6rem] xl:py-[4.5rem]">
          <div className="col-span-full flex flex-col items-start md:col-span-1">
            <Link href="/" className="inline-flex min-h-11 items-center gap-2 text-[1.8rem] leading-none font-[740] tracking-[-0.042em] md:text-[2.25rem]">
              <Image src="/assets/brand/fixura.svg" alt="" width={44} height={44} className="size-[1.13em]" />
              Fixura
            </Link>
            <span className="mt-2 inline-flex items-center gap-2 tracking-[-0.015em] text-[#e0e1dc] md:mt-3.5">
              <Icon name="place" className="size-[1.1rem] text-orange" />
              Dubai, United Arab Emirates
            </span>
            {PHONE_URL && (
              <a href={PHONE_URL} className={`${footLink} mt-1.5 gap-2 md:hidden`}>
                <Icon name="phone" className="size-[1.1rem] text-orange" />
                {CONTACT.phone}
              </a>
            )}
            {WHATSAPP_URL && (
              <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className={`${footLink} gap-2 md:hidden`}>
                <Icon name="chat" className="size-[1.1rem] text-orange" />
                Chat on WhatsApp
              </a>
            )}
            {(SOCIAL.length > 0 || GOOGLE_REVIEW_URL) && (
              <nav aria-label="Fixura on the web" className="mt-2 flex flex-wrap gap-x-5 md:mt-4">
                {SOCIAL.map((s) => (
                  <a key={s.url} href={s.url} target="_blank" rel="noopener noreferrer me" className={footLink}>
                    {s.name}
                  </a>
                ))}
                {GOOGLE_REVIEW_URL && (
                  <a href={GOOGLE_REVIEW_URL} target="_blank" rel="noopener noreferrer" className={footLink}>
                    Review us on Google
                  </a>
                )}
              </nav>
            )}
          </div>
          <div className="flex flex-col items-start md:grid md:grid-cols-[repeat(2,max-content)] md:content-start md:gap-x-9 md:gap-y-[0.68rem]">
            <h3 className="col-span-full mb-1 text-[1.1rem] font-[610] tracking-[-0.02em] md:mb-2.5">Services</h3>
            {CATEGORIES.map((c) => (
              <Link key={c.slug} href={`/${c.slug}`} className={footLink}>
                {c.name}
              </Link>
            ))}
            <Link href="/maintenance" className={footLink}>
              Maintenance &amp; repairs
            </Link>
          </div>
          <div className="flex flex-col items-start md:gap-[0.68rem]">
            <h3 className="mb-1 text-[1.1rem] font-[610] tracking-[-0.02em] md:mb-2.5">Explore</h3>
            {[
              ['/get-a-quote', 'Book a service'],
              ['/#rooms', 'Find by room'],
              ['/repair-list', 'Build a repair list'],
              ['/#projects', 'Projects'],
              ['/#process', 'How it works'],
              ['/faq', 'FAQs'],
              ['/about', 'About us'],
              ['/contact', 'Contact us'],
            ].map(([href, label]) =>
              href.startsWith('/#') ? (
                <a key={href} href={href} className={footLink}>
                  {label}
                </a>
              ) : (
                <Link key={href} href={href} className={footLink}>
                  {label}
                </Link>
              ),
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-t border-white/20 py-6 text-[0.94rem] tracking-[-0.015em] text-[#e0e1dc]">
          <span>© {new Date().getFullYear()} Fixura</span>
          <nav aria-label="Legal" className="flex gap-4 md:mr-auto md:ml-6 md:gap-6">
            <Link href="/privacy" className="inline-flex min-h-11 items-center hover:text-white hover:underline">
              Privacy
            </Link>
            <Link href="/terms" className="inline-flex min-h-11 items-center hover:text-white hover:underline">
              Terms
            </Link>
          </nav>
          <a href="#top" className="inline-flex min-h-11 items-center hover:text-white hover:underline">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
