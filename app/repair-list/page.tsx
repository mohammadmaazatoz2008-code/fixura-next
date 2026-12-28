import { Hero, heroButton } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { RepairList } from '@/components/RepairList';
import { FaqSection, MoreServices, Process } from '@/components/Sections';
import { JsonLd } from '@/components/ui';
import { REPAIR_LIST_FAQ, REPAIR_LIST_PROCESS } from '@/data/content';
import { breadcrumbLd, faqLd, pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/repair-list',
  title: 'Build a Repair List — Fixura Dubai',
  description: 'List several home repairs in Dubai and send them in one quote request. AC, plumbing, electrical, handyman and CCTV jobs.',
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
        photo={{ src: '/assets/images/joinery.webp', width: 1122, height: 1402, position: 'center' }}
        alt="Handyman fitting the hinge of a kitchen cabinet door"
        crumb="Build a repair list"
        label="One quote for several jobs"
        title="A few jobs"
        accent="on your list?"
        text="Tick everything that needs attention and send it in one request. We’ll tell you which jobs can be done in the same visit."
        quote="other"
        action="Request a quote"
        second={
          <a className={`${heroButton} btn-glass`} href="#repair-list">
            <Icon name="quote" />
            <span>Start my list</span>
          </a>
        }
      />
      <RepairList />
      <Process heading={REPAIR_LIST_PROCESS.heading} steps={REPAIR_LIST_PROCESS.steps} quote="other" />
      <FaqSection items={REPAIR_LIST_FAQ} />
      <MoreServices />
    </>
  );
}
