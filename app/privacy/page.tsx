import Link from 'next/link';
import { TextHero } from '@/components/Hero';
import { DraftNote, Prose } from '@/components/PageParts';
import { JsonLd } from '@/components/ui';
import { breadcrumbLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/privacy',
  title: 'Privacy Policy (Draft) — Fixura',
  description: 'How Fixura handles the information you share when you request a quote. Draft policy.',
});

/* DRAFT. When the text is final: remove '/privacy' from DRAFT_PAGES in data/site.ts so search engines can list it,
   take "(Draft)" out of the title and description above, and delete <DraftNote>.
   Before launch, check with the business (and ideally a lawyer):
   - the legal company name and trade licence to name here
   - a contact email for privacy questions
   - whether you add analytics, cookies, chat widgets or ads (section 5 says there are none)
   - how long you keep messages, photos and job records (section 7)
   - who you share job details with, e.g. staff, subcontractors or suppliers (section 8)
   - what UAE data protection law requires for your business, e.g. the PDPL
   - whether you use WhatsApp Business or a shared inbox to receive requests */
export default function PrivacyPage() {
  const contact = (
    <Link className="inline-link" href="/contact">
      Contact
    </Link>
  );
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            ['Home', '/'],
            ['Privacy policy', '/privacy'],
          ]),
        ]}
      />
      <TextHero label="Privacy" crumb="Privacy policy" title="Privacy" accent="policy." text="How we handle the information you share with us." />
      <Prose>
        <DraftNote what="privacy policy" />
        <h2>1. Who we are</h2>
        <p>Fixura provides home maintenance, repair, renovation, cleaning, moving and CCTV services in Dubai, United Arab Emirates. Our contact details are on the {contact} page.</p>
        <h2>2. What the booking form does</h2>
        <p>
          The booking form on this website works inside your browser. It does not send your details to us or save them on a server. When you press Review request, the form prepares a message on your device. You then choose to send it by WhatsApp or email, or copy it. Nothing reaches us until you send it.
        </p>
        <h2>3. Information you send us</h2>
        <p>
          When you send a request, we receive what you include, such as your name, phone number, area, property type, job details, preferred date and any photos you attach. We use it to reply, prepare a quote, arrange visits and do the work you ask for.
        </p>
        <h2>4. WhatsApp and email</h2>
        <p>Messages you send by WhatsApp or email are handled by those services under their own privacy terms.</p>
        <h2>5. Cookies and tracking</h2>
        <p>This website does not use cookies, analytics or advertising trackers.</p>
        <h2>6. Website hosting</h2>
        <p>Our website host may keep basic technical logs, such as IP addresses and browser type, to keep the site secure and working.</p>
        <h2>7. How long we keep your information</h2>
        <p>We keep your messages only as long as we need them to handle your request, provide the service and meet legal or accounting requirements.</p>
        <h2>8. Sharing</h2>
        <p>We don’t sell your information. We share it only when needed to do the work you asked for, or when the law requires it.</p>
        <h2>9. Your choices</h2>
        <p>You can ask us what information we hold about you, or ask us to correct or delete it. Use the details on the {contact} page.</p>
        <h2>10. Changes</h2>
        <p>We may update this policy. The latest version will always be on this page.</p>
      </Prose>
    </>
  );
}
