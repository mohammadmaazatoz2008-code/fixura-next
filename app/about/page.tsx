import { CtaBanner } from '@/components/CtaBanner';
import { TextHero } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { AreaList } from '@/components/PageParts';
import { QuoteButton } from '@/components/QuoteButton';
import { Band, FaqSection, PhotoPair, Process, ServiceLinks } from '@/components/Sections';
import { Eyebrow, JsonLd } from '@/components/ui';
import { ABOUT_FAQ, CTA, DEFAULT_PROCESS } from '@/data/content';
import { CATEGORIES } from '@/data/services';
import { breadcrumbLd, faqLd, pageMetadata } from '@/lib/seo';
import Link from 'next/link';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About Fixura: Home Maintenance & Fit-out Team in Dubai',
  description: 'About Fixura: home maintenance, repairs, renovation, cleaning, moving and CCTV for homes and businesses across Dubai, with the price agreed first.',
});

// Owner: add verified company facts here before launch, for example when Fixura started,
// who runs it, the team and your trade licence. Only add what you can prove.
export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            ['Home', '/'],
            ['About us', '/about'],
          ]),
          faqLd(ABOUT_FAQ),
        ]}
      />
      <TextHero
        label="About Fixura"
        crumb="About us"
        title="Home services"
        accent="in Dubai."
        text="Fixura helps homes and businesses across Dubai with repairs, maintenance, renovation, cleaning, moving and CCTV."
      >
        <PhotoPair
          photos={[
            { photo: 'home', alt: 'Two technicians fitting an outdoor wall light at a modern villa', position: '92% center' },
            { photo: 'care', alt: 'Technician checking the filter of a wall-mounted AC unit', position: '88% center' },
          ]}
        />
      </TextHero>
      <Band
        id="what-we-do"
        eyebrow="What we do"
        heading={['One request,', 'the right team.']}
        intro="Choose a service to see what’s included. If you’re not sure who to call, describe the problem and we’ll point you in the right direction."
      >
        <ServiceLinks categories={CATEGORIES} />
      </Band>
      <section className="wrap grid grid-cols-1 items-center gap-10 py-section lg:grid-cols-2 lg:gap-[clamp(2.5rem,6vw,7rem)]">
        <div>
          <Eyebrow>Where we work</Eyebrow>
          <h2 className="section-title mb-4">
            Across <em>Dubai.</em>
          </h2>
          <p>We work in apartments, villas, offices and shops across Dubai, including:</p>
          <AreaList />
        </div>
        <div className="card p-[clamp(1.5rem,3vw,3rem)]">
          <Eyebrow>Your request</Eyebrow>
          <h2 className="section-title mb-4 xl:text-[clamp(2.4rem,3.2vw,3.8rem)]">
            You stay <em>in control.</em>
          </h2>
          <p className="mb-6">
            Our booking form prepares a message on your device. You choose whether to send it by WhatsApp or email, and nothing reaches us until you send it. Read our{' '}
            <Link className="inline-link" href="/privacy">
              privacy policy
            </Link>
            .
          </p>
          <QuoteButton className="btn btn-ink">
            <Icon name="chat" />
            Book now
          </QuoteButton>
        </div>
      </section>
      <Process heading={DEFAULT_PROCESS.heading} steps={DEFAULT_PROCESS.steps} />
      {/* Not on phones: the booking form below does the same job */}
      <CtaBanner content={CTA.about} className="pt-section max-md:hidden" />
      <FaqSection items={ABOUT_FAQ} />
    </>
  );
}
