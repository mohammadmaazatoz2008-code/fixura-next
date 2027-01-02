import { CtaBanner } from '@/components/CtaBanner';
import { Hero, heroButton } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { RepairList } from '@/components/RepairList';
import { FaqSection, Highlights, MoreServices, Process } from '@/components/Sections';
import { JsonLd } from '@/components/ui';
import { CTA, HIGHLIGHTS, REPAIR_LIST_FAQ, REPAIR_LIST_PROCESS } from '@/data/content';
import { breadcrumbLd, faqLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/repair-list',
  title: 'Build a Home Repair List in Dubai: Book Many Jobs — Fixura',
  description: 'List several home repairs in Dubai and send them in one booking request. AC, plumbing, electrical, handyman and CCTV jobs, grouped into fewer visits.',
});

export default function RepairListPage() {
  return (
    <>
      <JsonLd
        data={[
          breadcrumbLd([
            ['Home', '/'],
            ['Build a repair list', '/repair-list'],
          ]),
          faqLd(REPAIR_LIST_FAQ),
        ]}
      />
      <Hero
        photo={{ src: '/assets/images/carpentry-joinery-work.webp', width: 1122, height: 1402, position: 'center' }}
        alt="Handyman fitting the hinge of a kitchen cabinet door"
        crumb="Build a repair list"
        label="One booking for several jobs"
        title="A few jobs"
        accent="on your list?"
        text="Tick everything that needs attention and send it in one request. We’ll tell you which jobs can be done in the same visit."
        quote="other"
        action="Book now"
        second={
          <a className={`${heroButton} btn-glass`} href="#repair-list">
            <Icon name="quote" />
            <span>Start my list</span>
          </a>
        }
      />
      <Highlights items={HIGHLIGHTS.repairList} className="bg-ink" />
      <RepairList />
      <Process heading={REPAIR_LIST_PROCESS.heading} steps={REPAIR_LIST_PROCESS.steps} quote="other" />
      {/* Not on phones: the booking form below does the same job */}
      <CtaBanner content={CTA.repairList} quote="other" className="pt-section max-md:hidden" />
      <FaqSection items={REPAIR_LIST_FAQ} />
      <MoreServices />
    </>
  );
}
