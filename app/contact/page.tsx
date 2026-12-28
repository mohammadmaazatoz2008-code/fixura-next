import { Hero, heroButton } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { AreaList, ContactCards } from '@/components/PageParts';
import { QuoteButton } from '@/components/QuoteButton';
import { MoreServices } from '@/components/Sections';
import { Eyebrow, JsonLd, SideNote, SplitHeading } from '@/components/ui';
import { CONTACT } from '@/data/site';
import { breadcrumbLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/contact',
  title: 'Contact Us — Fixura Dubai',
  description: 'Contact Fixura for home maintenance, repairs, renovation, fit-out and CCTV across Dubai. WhatsApp, call or email us.',
});

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            ['Home', '/'],
            ['Contact us', '/contact'],
          ]),
        ]}
      />
      <Hero
        photo={{ src: '/assets/images/office.webp', width: 1586, height: 992, position: 'center' }}
        alt="Fitted office with a glass meeting room and walnut panelling"
        crumb="Contact us"
        label="Contact Fixura"
        title="Get in touch,"
        accent="we’re here to help."
        text="Message us on WhatsApp, call or email. Tell us what needs fixing and where you are in Dubai, and we’ll get back to you."
        quote=""
        action="Request a quote"
        second={
          <a className={`${heroButton} btn-glass`} href="#contact">
            <Icon name="phone" />
            <span>Contact details</span>
          </a>
        }
      />
      <section id="contact" className="wrap py-section">
        <Eyebrow>Contact details</Eyebrow>
        <SplitHeading
          title={
            <>
              How to <em>reach us.</em>
            </>
          }
        >
          <SideNote>WhatsApp is the quickest way to reach us. Photos of the problem help us quote faster.</SideNote>
        </SplitHeading>
        <ContactCards />
        <div className="mt-[clamp(3rem,5vw,5rem)] grid grid-cols-1 gap-[clamp(2rem,5vw,6rem)] border-t border-line pt-[clamp(2rem,3vw,3rem)] md:grid-cols-2">
          <div>
            <h3 className="mb-[0.8rem] text-[1.35rem]">Working hours</h3>
            <p id="contact-hours" className={CONTACT.hours ? '' : 'italic opacity-75'}>
              {CONTACT.hours || 'Coming soon'}
            </p>
            <p className="mt-4">
              Not sure which service you need?{' '}
              <QuoteButton className="inline-link">Send us a request</QuoteButton> and describe the problem. We’ll point you in the right direction.
            </p>
          </div>
          <div>
            <h3 className="mb-[0.8rem] text-[1.35rem]">Areas we cover</h3>
            <p>We work across Dubai, including:</p>
            <AreaList />
          </div>
        </div>
      </section>
      <MoreServices />
    </>
  );
}
