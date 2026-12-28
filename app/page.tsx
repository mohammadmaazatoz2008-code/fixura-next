import { BeforeAfter } from '@/components/BeforeAfter';
import { Hero, heroButton } from '@/components/Hero';
import { AllServicesStrip, CctvBanner, Reviews } from '@/components/HomeParts';
import { Icon } from '@/components/Icon';
import { RoomFinder } from '@/components/RoomFinder';
import { FaqSection, Process } from '@/components/Sections';
import { ServicesBrowser } from '@/components/ServicesBrowser';
import { Eyebrow, JsonLd, SideNote, SplitHeading } from '@/components/ui';
import { DEFAULT_PROCESS, HOME_FAQ } from '@/data/content';
import { faqLd, pageMetadata, websiteLd } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/',
  title: 'Fixura — Home Maintenance, Repairs, Fit-out & CCTV in Dubai',
  description:
    'Explore Fixura home maintenance and repairs in Dubai, from AC, plumbing and electrical work to renovation, interior fit-out and CCTV installation.',
});

export default function Home() {
  return (
    <>
      <JsonLd data={[websiteLd(), faqLd(HOME_FAQ)]} />
      <Hero
        variant="home"
        photo={{ src: '/assets/images/home-banner.webp', width: 1600, height: 800, position: '92% center' }}
        alt="Two technicians fitting an outdoor wall light at a modern villa"
        label="Home maintenance in Dubai"
        title="AC, plumbing and electrical repairs"
        accent="in Dubai."
        text="Repairs and servicing for homes and offices across Dubai. We also handle painting, carpentry, cleaning, moving, renovation and CCTV."
        quote=""
        action="Request a quote"
        second={
          <a className={`${heroButton} btn-glass`} href="#services">
            <Icon name="grid" />
            <span>View services</span>
          </a>
        }
      />

      <section id="services" className="wrap pt-section pb-[clamp(3.25rem,5.4vw,6.25rem)]">
        <Eyebrow>Our services</Eyebrow>
        <SplitHeading
          title={
            <>
              How can we <em>help?</em>
            </>
          }
        >
          <SideNote>
            Choose a service for details and a quote.{' '}
            <a className="inline-link whitespace-nowrap text-ink" href="#rooms">
              Find help by room
            </a>{' '}
            if you’re unsure who to call.
          </SideNote>
        </SplitHeading>
        <ServicesBrowser />
        <AllServicesStrip />
        <CctvBanner />
      </section>

      <Reviews />
      <RoomFinder />
      <BeforeAfter />
      <Process heading={DEFAULT_PROCESS.heading} steps={DEFAULT_PROCESS.steps} />
      <FaqSection items={HOME_FAQ} />
    </>
  );
}
