import { TextHero } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { AreaList } from '@/components/PageParts';
import { QuoteButton } from '@/components/QuoteButton';
import { Process, ServiceLinks } from '@/components/Sections';
import { Eyebrow, JsonLd, SideNote, SplitHeading } from '@/components/ui';
import { DEFAULT_PROCESS } from '@/data/content';
import { CATEGORIES } from '@/data/services';
import { breadcrumbLd, pageMetadata } from '@/lib/seo';
import Link from 'next/link';

export const metadata = pageMetadata({
  path: '/about',
  title: 'About Fixura — Home Services in Dubai',
  description: 'About Fixura: home maintenance, repairs, renovation, cleaning, moving and CCTV for homes and businesses across Dubai.',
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
        ]}
      />
      <TextHero
        label="About Fixura"
        crumb="About us"
        title="Home services"
        accent="in Dubai."
        text="Fixura helps homes and businesses across Dubai with repairs, maintenance, renovation, cleaning, moving and CCTV."
      />
      <section id="what-we-do" className="wrap py-section">
        <Eyebrow>What we do</Eyebrow>
        <SplitHeading
          title={
            <>
              One request, <em>the right team.</em>
            </>
          }
        >
          <SideNote>
            Choose a service to see what’s included. If you’re not sure who to call, describe the problem and we’ll point you in the right direction.
          </SideNote>
        </SplitHeading>
        <ServiceLinks categories={CATEGORIES} />
      </section>
      <Process heading={DEFAULT_PROCESS.heading} steps={DEFAULT_PROCESS.steps} />
      <section className="wrap grid grid-cols-1 gap-[clamp(2rem,5vw,6rem)] py-section lg:grid-cols-2">
        <div>
          <Eyebrow>Where we work</Eyebrow>
          <h2 className="mb-4">
            Across <em>Dubai.</em>
          </h2>
          <p>We work in apartments, villas, offices and shops across Dubai, including:</p>
          <AreaList />
        </div>
        <div>
          <Eyebrow>Your request</Eyebrow>
          <h2 className="mb-4">
            You stay <em>in control.</em>
          </h2>
          <p className="mb-6">
            Our quote form prepares a message on your device. You choose whether to send it by WhatsApp or email, and nothing reaches us until you send it. Read our{' '}
            <Link className="inline-link" href="/privacy">
              privacy policy
            </Link>
            .
          </p>
          <QuoteButton className="btn btn-ink">
            <Icon name="chat" />
            Request a quote
          </QuoteButton>
        </div>
      </section>
    </>
  );
}
