import Link from 'next/link';
import { Hero, heroButton } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { ServiceRows, type Row } from '@/components/PageParts';
import { FaqSection, MoreServices, Process } from '@/components/Sections';
import { ServicesBrowser } from '@/components/ServicesBrowser';
import { Eyebrow, JsonLd, SideNote, SplitHeading } from '@/components/ui';
import { DEFAULT_PROCESS, MAINTENANCE_FAQ } from '@/data/content';
import { breadcrumbLd, faqLd, pageMetadata, serviceLd } from '@/lib/seo';

const description = 'AC servicing, plumbing, electrical work, appliance and handyman repairs for apartments, villas and offices across Dubai.';
export const metadata = pageMetadata({ path: '/maintenance', title: 'Maintenance & Repairs in Dubai — Fixura', description });

const ROWS: Row[] = [
  {
    photo: 'care',
    alt: 'Technician servicing a split AC unit',
    eyebrow: 'AC services',
    title: 'Cool rooms,',
    accent: 'all year.',
    text: 'Servicing, repairs, cooling faults, water leaks and duct cleaning for split and ducted AC.',
    quote: 'cooling',
    button: 'Get an AC quote',
    link: ['/ac-services', 'See all AC services'],
  },
  {
    photo: 'plumbing',
    alt: 'Plumber repairing pipes under a basin',
    eyebrow: 'Plumbing',
    title: 'Leaks and drips,',
    accent: 'traced and fixed.',
    text: 'A dripping mixer, a slow drain and a leaking supply pipe need different fixes. We trace the fault and check the water flow after the repair.',
    points: [
      ['Leaks', 'Leak detection and pipe repairs.'],
      ['Fittings', 'Taps, showers, basins and toilets.'],
      ['Drains & heaters', 'Blocked sinks and drains, water heater repairs.'],
    ],
    quote: 'plumbing',
    button: 'Get a plumbing quote',
    link: ['/plumbing', 'See all plumbing services'],
    flip: true,
  },
  {
    photo: 'electrical',
    alt: 'Electrician fitting a pendant light',
    eyebrow: 'Electrical work',
    title: 'Lights out?',
    accent: 'Back on.',
    text: 'From one flickering light to a room that needs new fittings, we check the installation and identify the work your space needs.',
    points: [
      ['Installation', 'Lighting and ceiling fan installation.'],
      ['Replacement', 'Switches, sockets and outdoor lights.'],
      ['Fault finding', 'Fault and circuit checks to make it safe.'],
    ],
    quote: 'electrical',
    button: 'Get an electrical quote',
    link: ['/electrical', 'See all electrical services'],
  },
  {
    photo: 'joinery',
    alt: 'Handyman fitting the hinge of a kitchen cabinet door',
    eyebrow: 'Handyman repairs',
    title: 'Small jobs,',
    accent: 'one visit.',
    text: 'Combine the small jobs around your home in one request. Mention the rooms, the number of items and any parts you already have.',
    points: [
      ['Doors & locks', 'Door, lock and hinge repairs.'],
      ['Carpentry', 'Cabinet adjustments, shelves and curtains.'],
      ['Finishing', 'Painting, plaster, TV mounting and tile touch-ups.'],
    ],
    quote: 'repairs',
    button: 'Get a handyman quote',
    link: ['/repair-list', 'Build a repair list'],
    flip: true,
  },
];

export default function MaintenancePage() {
  return (
    <>
      <JsonLd
        data={[
          serviceLd({ name: 'Maintenance & repairs', description, path: '/maintenance' }),
          breadcrumbLd([
            ['Home', '/'],
            ['Maintenance & repairs', '/maintenance'],
          ]),
          faqLd(MAINTENANCE_FAQ),
        ]}
      />
      <Hero
        photo={{ src: '/assets/images/care.webp', width: 1672, height: 941, position: '82% center' }}
        alt="Technician checking the filter of a wall-mounted split AC unit"
        crumb="Maintenance & repairs"
        label="Maintenance & repairs in Dubai"
        title="Keep your home"
        accent="running smoothly."
        text="AC servicing, plumbing, electrical faults, appliance and handyman jobs for apartments, villas and offices across Dubai."
        quote=""
        action="Get a repair quote"
        second={
          <Link className={`${heroButton} btn-glass`} href="/repair-list">
            <Icon name="quote" />
            <span>Build a repair list</span>
          </Link>
        }
      />
      <section id="services" className="wrap py-section">
        <Eyebrow>Our repair services</Eyebrow>
        <SplitHeading
          title={
            <>
              What we <em>fix.</em>
            </>
          }
        >
          <SideNote>
            Choose a service to see what’s included, or{' '}
            <Link className="inline-link" href="/repair-list">
              list several jobs
            </Link>{' '}
            in one request.
          </SideNote>
        </SplitHeading>
        <div className="mt-[clamp(2rem,3.4vw,3.4rem)]">
          <ServicesBrowser tabs={false} />
        </div>
      </section>
      <ServiceRows rows={ROWS} />
      <Process heading={DEFAULT_PROCESS.heading} steps={DEFAULT_PROCESS.steps} />
      <FaqSection items={MAINTENANCE_FAQ} />
      <MoreServices />
    </>
  );
}
