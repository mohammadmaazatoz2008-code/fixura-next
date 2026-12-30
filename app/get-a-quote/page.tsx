import Link from 'next/link';
import { Hero, heroButton } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { QuoteButton } from '@/components/QuoteButton';
import { FaqSection, Process } from '@/components/Sections';
import { Eyebrow, JsonLd, SideNote, SplitHeading } from '@/components/ui';
import { QUOTE_CHECKLIST, QUOTE_FAQ, QUOTE_PROCESS } from '@/data/content';
import { CATEGORIES } from '@/data/services';
import { CONTACT, PHONE_URL, WHATSAPP_URL } from '@/data/site';
import { breadcrumbLd, faqLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/get-a-quote',
  title: 'Get a Quote for Home Services in Dubai — Fixura',
  description: 'Request a quote for AC, plumbing, electrical, CCTV, renovation, cleaning and moving in Dubai. Choose a service, or message us on WhatsApp.',
});

export default function GetAQuotePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            ['Home', '/'],
            ['Get a quote', '/get-a-quote'],
          ]),
          faqLd(QUOTE_FAQ),
        ]}
      />
      <Hero
        photo={{ src: '/assets/images/home-banner.webp', width: 1600, height: 800, position: '92% center' }}
        alt="Two technicians fitting an outdoor wall light at a modern villa"
        crumb="Get a quote"
        label="Get a quote in Dubai"
        title="Tell us the job."
        accent="We’ll take a look."
        text="Describe what needs doing and where you are. We’ll review it and confirm the price before any work starts."
        quote=""
        action="Start my request"
        second={
          WHATSAPP_URL ? (
            <a className={`${heroButton} btn-glass`} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
              <Icon name="mobile" />
              <span>WhatsApp us</span>
            </a>
          ) : (
            <a className={`${heroButton} btn-glass`} href="#choose">
              <Icon name="grid" />
              <span>Choose a service</span>
            </a>
          )
        }
      />

      <section id="choose" className="wrap py-section">
        <Eyebrow>Choose a service</Eyebrow>
        <SplitHeading
          title={
            <>
              What do you <em>need?</em>
            </>
          }
        >
          <SideNote>
            Pick one to open the quote form. For several small jobs,{' '}
            <Link className="inline-link" href="/repair-list">
              build a repair list
            </Link>
            .
          </SideNote>
        </SplitHeading>
        <div className="mt-[clamp(2rem,3.4vw,3.4rem)] grid grid-cols-2 gap-3 md:gap-4 min-[1101px]:grid-cols-5">
          {CATEGORIES.map((c) => (
            <QuoteButton
              key={c.slug}
              quote={c.key}
              className="group flex min-w-0 flex-col items-start gap-3 rounded-2xl border border-line bg-white p-3.5 text-left sm:min-h-16 sm:flex-row sm:items-center sm:p-4 text-[1.05rem] leading-tight font-[650] tracking-[-0.02em] transition-colors hover:border-orange hover:bg-peach min-[1101px]:min-h-40 min-[1101px]:flex-col min-[1101px]:items-start min-[1101px]:justify-between min-[1101px]:p-6 min-[1101px]:text-[1.2rem]"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-peach text-rust-light transition-colors group-hover:bg-white min-[1101px]:size-[2.8rem]">
                <Icon name={c.icon} className="size-[1.35rem]" />
              </span>
              {c.name}
            </QuoteButton>
          ))}
        </div>
      </section>

      <section id="prepare" className="bg-sand">
        <div className="wrap grid grid-cols-1 gap-10 py-section xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] xl:gap-[clamp(3rem,7vw,8rem)]">
          <div>
            <Eyebrow>Before you send</Eyebrow>
            <h2>
              Help us quote <em>faster.</em>
            </h2>
            <ul className="mt-8">
              {QUOTE_CHECKLIST.map(([title, text]) => (
                <li key={title} className="flex gap-4 border-t border-ink/15 py-4">
                  <Icon name="check" className="mt-1 stroke-[2.5] text-rust" />
                  <span className="text-muted">
                    <strong className="block text-[1.15rem] font-[650] text-ink">{title}</strong>
                    {text}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          {(WHATSAPP_URL || PHONE_URL) && (
            <div className="self-center rounded-[20px] bg-ink p-[clamp(1.6rem,3vw,3rem)] text-white">
              <h3>Rather talk to us?</h3>
              <p className="mt-3 text-[#e6e7e3]">Send photos of the problem on WhatsApp, or call and describe it.</p>
              <div className="mt-7 grid grid-cols-1 gap-3 md:max-xl:grid-cols-2">
                {WHATSAPP_URL && (
                  <a className="btn btn-orange px-4" href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                    <Icon name="chat" />
                    Chat on WhatsApp
                  </a>
                )}
                {PHONE_URL && (
                  <a className="btn btn-glass px-4" href={PHONE_URL}>
                    <Icon name="phone" />
                    Call {CONTACT.phone}
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </section>

      <Process heading={QUOTE_PROCESS.heading} steps={QUOTE_PROCESS.steps} />
      <FaqSection items={QUOTE_FAQ} />
    </>
  );
}
