import Link from 'next/link';
import { Hero, heroButton } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { QuickQuote } from '@/components/QuickQuote';
import { QuoteButton } from '@/components/QuoteButton';
import { Band, CheckList, FaqSection, Highlights, Process, TalkCard } from '@/components/Sections';
import { Eyebrow, JsonLd } from '@/components/ui';
import { HIGHLIGHTS, QUOTE_CHECKLIST, QUOTE_FAQ, QUOTE_PROCESS } from '@/data/content';
import { CATEGORIES } from '@/data/services';
import { WHATSAPP_URL } from '@/data/site';
import { breadcrumbLd, faqLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/get-a-quote',
  title: 'Book a Home Service in Dubai: AC, Plumbing, CCTV — Fixura',
  description: 'Book AC, plumbing, electrical, CCTV, renovation, cleaning and moving in Dubai. Choose a service, describe the job, or message us on WhatsApp.',
});

export default function GetAQuotePage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            ['Home', '/'],
            ['Book a service', '/get-a-quote'],
          ]),
          faqLd(QUOTE_FAQ),
        ]}
      />
      {/* Phones show the form right below the highlights; larger screens keep it last. It is in the page once. */}
      <div className="max-md:flex max-md:flex-col max-md:[reading-flow:flex-visual]">
        <Hero
          photo={{ src: '/assets/images/home-banner.webp', width: 1600, height: 800, position: '92% center' }}
          alt="Two technicians fitting an outdoor wall light at a modern villa"
          crumb="Book a service"
          label="Book a service in Dubai"
          title="Tell us the job."
          accent="We’ll take a look."
          text="Describe what needs doing and where you are. We’ll review it and confirm the price before any work starts."
          quote=""
          action="Book now"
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

        <Highlights items={HIGHLIGHTS.quote} className="bg-coral md:bg-sand" />
        <div className="max-md:order-1">
          <Band
            id="choose"
            eyebrow="Choose a service"
            heading={['What do you', 'need?']}
            intro={
              <>
                Pick one to open the booking form. For several small jobs,{' '}
                <Link className="inline-link" href="/repair-list">
                  build a repair list
                </Link>
                .
              </>
            }
          >
            <div className="card-row grid-cols-2 min-[1101px]:grid-cols-5">
              {CATEGORIES.map((c) => (
                <QuoteButton key={c.slug} quote={c.key} className="card card-hover group relative flex min-h-28 items-end justify-between gap-2 px-4 pt-10 pb-4 text-left text-[1.05rem] leading-tight font-[650] tracking-[-0.02em] md:min-h-32 md:px-5 md:pb-5 min-[1101px]:text-[1.2rem]">
                  <span className="badge absolute -top-6 left-4 md:-top-7 md:left-5">
                    <Icon name={c.icon} />
                  </span>
                  {c.name}
                  <Icon name="arrow" className="text-[#ae390e] transition-transform duration-300 group-hover:translate-x-1" />
                </QuoteButton>
              ))}
            </div>
          </Band>

          <section id="prepare" className="wrap grid grid-cols-1 items-center gap-10 py-section lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-[clamp(3rem,7vw,8rem)]">
            <div>
              <Eyebrow>Before you send</Eyebrow>
              <h2 className="section-title">
                Help us quote <em>faster.</em>
              </h2>
              <CheckList items={QUOTE_CHECKLIST} />
            </div>
            <TalkCard photo={{ photo: 'care', alt: '', position: '88% 40%' }} />
          </section>

          <Process heading={QUOTE_PROCESS.heading} steps={QUOTE_PROCESS.steps} />
          <FaqSection items={QUOTE_FAQ} talk={false} />
        </div>
        <QuickQuote />
      </div>
    </>
  );
}
