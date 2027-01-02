import Link from 'next/link';
import { CtaBanner } from '@/components/CtaBanner';
import { Hero, heroButton } from '@/components/Hero';
import { Icon } from '@/components/Icon';
import { ServiceRows, type Row } from '@/components/PageParts';
import { Band, FaqSection, Highlights, MoreServices, Process } from '@/components/Sections';
import { ServicesBrowser } from '@/components/ServicesBrowser';
import { JsonLd } from '@/components/ui';
import { CTA, DEFAULT_PROCESS, HIGHLIGHTS, MAINTENANCE_FAQ } from '@/data/content';
import { breadcrumbLd, faqLd, pageMetadata, serviceLd } from '@/lib/seo';

const description = 'AC servicing, plumbing, electrical work, appliance and handyman repairs for apartments, villas and offices across Dubai. Book online or on WhatsApp.';
export const metadata = pageMetadata({ path: '/maintenance', title: 'Home Maintenance & Repairs in Dubai: AC, Plumbing — Fixura', description });

const ROWS: Row[] = [
  {
    icon: 'ac',
    photo: 'care',
    alt: 'Technician servicing a split AC unit',
    eyebrow: 'AC services',
    title: 'Cool rooms,',
    accent: 'all year.',
    text: 'Servicing, repairs, cooling faults, water leaks and duct cleaning for split and ducted AC.',
    quote: 'cooling',
    button: 'Book an AC service',
    link: ['/ac-services', 'See all AC services'],
  },
  {
    icon: 'drop',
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
    button: 'Book a plumbing service',
    link: ['/plumbing', 'See all plumbing services'],
    flip: true,
  },
  {
    icon: 'bolt',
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
    button: 'Book an electrical service',
    link: ['/electrical', 'See all electrical services'],
  },
  {
    icon: 'tool',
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
    button: 'Book a handyman',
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
        photo={{ src: '/assets/images/ac-technician-servicing.webp', width: 1672, height: 941, position: '82% center' }}
        alt="Technician checking the filter of a wall-mounted split AC unit"
        crumb="Maintenance & repairs"
        label="Maintenance & repairs in Dubai"
        title="Keep your home"
        accent="running smoothly."
        text="AC servicing, plumbing, electrical faults, appliance and handyman jobs for apartments, villas and offices across Dubai."
        quote=""
        action="Book a repair"
        second={
          <Link className={`${heroButton} btn-glass`} href="/repair-list">
            <Icon name="quote" />
            <span>Build a repair list</span>
          </Link>
        }
      />
      <Highlights items={HIGHLIGHTS.maintenance} className="bg-sand" />
      <Band
        id="services"
        eyebrow="Our repair services"
        heading={['What we', 'fix.']}
        intro={
          <>
            Choose a service to see what’s included, or{' '}
            <Link className="inline-link" href="/repair-list">
              list several jobs
            </Link>{' '}
            in one request.
          </>
        }
      >
        <div className="mt-[clamp(1.8rem,3vw,3rem)]">
          <ServicesBrowser tabs={false} />
        </div>
      </Band>
      <ServiceRows rows={ROWS} />
      <Process heading={DEFAULT_PROCESS.heading} steps={DEFAULT_PROCESS.steps} />
      {/* Not on phones: the booking form below does the same job */}
      <CtaBanner content={CTA.maintenance} button="Book a repair" className="pt-section max-md:hidden" />
      <FaqSection items={MAINTENANCE_FAQ} heading={['Maintenance questions,', 'answered.']} />
      <MoreServices />
    </>
  );
}
