import { TextHero } from '@/components/Hero';
import { DraftNote, Prose } from '@/components/PageParts';
import { JsonLd } from '@/components/ui';
import { breadcrumbLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/terms',
  title: 'Terms of Use (Draft) — Fixura',
  description: 'The terms for using the Fixura website and requesting a quote. Draft terms.',
});

/* DRAFT. When the text is final: remove '/terms' from DRAFT_PAGES in data/site.ts so search engines can list it,
   take "(Draft)" out of the title and description above, and delete <DraftNote>.
   Before launch, check with the business (and ideally a lawyer):
   - the legal company name and trade licence to name here
   - payment terms and any deposit
   - cancellation and rescheduling rules
   - any warranty or guarantee you actually offer on work and parts (none is promised here)
   - liability for damage, and insurance
   - governing law and how disputes are handled (e.g. UAE, Dubai courts)
   - whether the "Project concepts" images will be replaced with real project photos */
export default function TermsPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            ['Home', '/'],
            ['Terms of use', '/terms'],
          ]),
        ]}
      />
      <TextHero label="Terms" crumb="Terms of use" title="Terms" accent="of use." text="The terms for using this website and requesting a quote." />
      <Prose>
        <DraftNote what="page" />
        <h2>1. About these terms</h2>
        <p>These terms cover your use of this website and your quote requests. Work you book with us may also be covered by a separate written quote or agreement.</p>
        <h2>2. Quote requests</h2>
        <p>Sending a request is not a booking. We confirm the scope, price and timing with you before any work starts, and you decide whether to go ahead.</p>
        <h2>3. Prices</h2>
        <p>Prices depend on the job, the materials and access. A price is agreed only when we confirm it to you in writing.</p>
        <h2>4. Your information</h2>
        <p>
          Please give accurate details, including any access rules for your building or community. Some Dubai buildings and communities need approval before work starts. Tell us early so we can help you prepare what’s needed.
        </p>
        <h2>5. Website content</h2>
        <p>The information on this website is general. Some images are concepts or stand-in photos and do not show completed Fixura projects.</p>
        <h2>6. Other services</h2>
        <p>Links to WhatsApp, email or maps open services run by other companies, under their own terms.</p>
        <h2>7. Changes</h2>
        <p>We may update these terms. The latest version will always be on this page.</p>
      </Prose>
    </>
  );
}
