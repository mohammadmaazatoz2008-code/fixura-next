import { CtaBanner } from '@/components/CtaBanner';
import { Hero, heroButton } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { AreaList, ContactCards } from '@/components/PageParts';
import { QuoteButton } from '@/components/QuoteButton';
import { Band, FaqSection, Highlights, MoreServices } from '@/components/Sections';
import { JsonLd } from '@/components/ui';
import { CONTACT_FAQ, CTA, HIGHLIGHTS } from '@/data/content';
import { CONTACT, WHATSAPP_URL } from '@/data/site';
import { breadcrumbLd, faqLd, pageMetadata } from '@/lib/seo';

// Email is only mentioned once there is an address in data/site.ts.
const WAYS = CONTACT.email ? 'WhatsApp, call or email' : 'WhatsApp or call';

export const metadata = pageMetadata({
  path: '/contact',
  title: 'Contact Fixura: Home Services in Dubai, WhatsApp & Call',
  description: `Contact Fixura for home maintenance, repairs, renovation, fit-out and CCTV across Dubai. ${WAYS} us and we’ll reply with the next steps for your job.`,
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
          faqLd(CONTACT_FAQ),
        ]}
      />
      <Hero
        photo={{ src: '/assets/images/office-fit-out-after.webp', width: 1586, height: 992, position: 'center' }}
        alt="Fitted office with a glass meeting room and walnut panelling"
        crumb="Contact us"
        label="Contact Fixura"
        title="Get in touch,"
        accent="we’re here to help."
        text={`Message us on ${WAYS}. Tell us what needs fixing and where you are in Dubai, and we’ll get back to you.`}
        quote=""
        action="Book now"
        primary={
          // Phones: WhatsApp, the quickest way to reach us. Larger screens keep the quote button.
          WHATSAPP_URL && (
            <>
              <a className={`${heroButton} btn-orange md:hidden`} href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer">
                <Icon name="chat" />
                <span>Chat on WhatsApp</span>
              </a>
              <QuoteButton className={`${heroButton} btn-orange max-md:hidden`}>
                <Icon name="chat" />
                <span>Book now</span>
              </QuoteButton>
            </>
          )
        }
        second={
          <a className={`${heroButton} btn-glass`} href="#contact">
            <Icon name="phone" />
            <span>Contact details</span>
          </a>
        }
      />
      <Highlights items={HIGHLIGHTS.contact} className="bg-sand" />
      <Band id="contact" eyebrow="Contact details" heading={['How to', 'reach us.']} intro="WhatsApp is the quickest way to reach us. Photos of the problem help us quote faster.">
        <ContactCards />
        <div className="mt-[clamp(0.9rem,1.6vw,1.8rem)] grid grid-cols-1 gap-[clamp(0.9rem,1.6vw,1.8rem)] md:grid-cols-2">
          <div className="card p-6 md:p-[clamp(1.6rem,2.4vw,2.6rem)]">
            {CONTACT.hours && (
              <div className="mb-6">
                <h3 className="mb-[0.8rem] text-[1.35rem]">Working hours</h3>
                <p id="contact-hours">{CONTACT.hours}</p>
              </div>
            )}
            <h3 className="mb-[0.8rem] text-[1.35rem]">Not sure which service you need?</h3>
            <p>
              <QuoteButton className="inline-link">Send us a request</QuoteButton> and describe the problem. We’ll point you in the right direction.
            </p>
          </div>
          <div className="card p-6 md:p-[clamp(1.6rem,2.4vw,2.6rem)]">
            <h3 className="mb-[0.8rem] text-[1.35rem]">Areas we cover</h3>
            <p>We work across Dubai, including:</p>
            <AreaList />
          </div>
        </div>
      </Band>
      <CtaBanner content={CTA.contact} className="pt-section" />
      <FaqSection items={CONTACT_FAQ} talk={false} />
      <MoreServices />
    </>
  );
}
