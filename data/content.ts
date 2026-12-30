// Shared page content: home page cards, room finder, before/after projects, FAQs and steps.
import type { IconName } from '@/components/Icon';
import type { Faq, Step } from './services';

export const AREAS = [
  'Dubai Marina', 'JLT', 'Downtown', 'Business Bay', 'Al Barsha', 'Jumeirah', 'Palm Jumeirah',
  'Dubai Hills', 'Arabian Ranches', 'JVC', 'Mirdif', 'Deira', 'Al Quoz', 'Silicon Oasis',
];

/** Default "How it works" steps (pages without their own steps). */
export const DEFAULT_PROCESS: { heading: [string, string]; steps: Step[] } = {
  heading: ['From request', 'to repair.'],
  steps: [
    { icon: 'quote', title: 'Tell us what’s wrong', text: 'Choose a service and describe what you’ve noticed. For a renovation, tell us what you want to change.' },
    { icon: 'calendar', title: 'Agree on the work', text: 'We review the job, arrange a site visit if needed and confirm the scope, price and timing with you.' },
    { icon: 'done', title: 'Check the result', text: 'Once the work is complete, we test the repair or walk you through the finished space together.' },
  ],
};

export const HOME_FAQ: Faq[] = [
  { q: 'Can I request several repairs at once?', a: 'Yes. [Build a repair list](/repair-list) and add any extra details in the quote form. We’ll let you know whether the jobs can be combined in one visit.' },
  { q: 'What should I include in a quote request?', a: 'Tell us your area, property type and which rooms need attention. A short description of the problem is enough to start. You can attach photos to the message in WhatsApp or email before you send it.' },
  { q: 'Do you work on both apartments and villas?', a: 'Yes. For an apartment, share any building access rules or permitted working hours. For a villa, mention whether the job is indoors, outdoors or both.' },
  { q: 'When will I know the cost?', a: 'The price depends on labour, parts and access. We’ll review your request and confirm whether an inspection is needed before preparing a quote. You decide whether to go ahead.' },
];

export const MAINTENANCE_FAQ: Faq[] = [
  { q: 'How quickly can you come for a repair?', a: 'Send your request with the area and a short description. We’ll reply with the earliest available visit and let you know if the job needs an inspection first.' },
  { q: 'Do you bring the parts?', a: 'For common repairs we bring standard parts. If something specific is needed, such as a matching tap or a particular light fitting, we’ll confirm it with you before buying.' },
  { q: 'Can you service all the AC units in my home in one visit?', a: 'Yes. Tell us how many indoor units you have and whether they are split or ducted so we can plan the time needed.' },
  { q: 'Can I combine several small jobs?', a: 'Yes. [Build a repair list](/repair-list) and we’ll tell you which jobs can be handled in the same visit.' },
];

export const REPAIR_LIST_FAQ: Faq[] = [
  { q: 'Is there a minimum number of jobs?', a: 'No. You can send one job or many. A list just helps us plan the right team and time.' },
  { q: 'Can AC, plumbing and electrical jobs be done in one visit?', a: 'Often, yes. If a job needs a specialist or a separate visit, we’ll tell you before you agree.' },
  { q: 'What if my job isn’t on the list?', a: 'Tick the closest match, then describe the extra jobs in the quote form.' },
];

export const REPAIR_LIST_PROCESS: { heading: [string, string]; steps: Step[] } = {
  heading: ['One list,', 'one visit.'],
  steps: [
    { icon: 'quote', title: 'Tick your jobs', text: 'Choose every repair you need, then add rooms and sizes in the quote form. You can attach photos to the message before you send it.' },
    { icon: 'calendar', title: 'We plan the visit', text: 'We group the jobs that can be done together and confirm the price and time with you.' },
    { icon: 'done', title: 'Everything fixed', text: 'Our team works through the list and checks each job with you before leaving.' },
  ],
};

/** Repair-list jobs. `kind` is the quote-form choice the job belongs to. */
export const REPAIR_JOBS: { label: string; kind: string }[] = [
  { label: 'Service the AC', kind: 'cooling' },
  { label: 'Fix a leaking tap', kind: 'plumbing' },
  { label: 'Replace a light fitting', kind: 'electrical' },
  { label: 'Repair a door or lock', kind: 'repairs' },
  { label: 'Clear a blocked drain', kind: 'plumbing' },
  { label: 'Touch up paint', kind: 'repairs' },
  { label: 'Mount a TV or shelf', kind: 'repairs' },
  { label: 'Check existing CCTV', kind: 'security' },
  { label: 'Clean AC filters', kind: 'cooling' },
  { label: 'Fix a running toilet', kind: 'plumbing' },
  { label: 'Install a ceiling fan', kind: 'electrical' },
  { label: 'Repair cracked tiles', kind: 'repairs' },
];

export type Photo = { src: string; width: number; height: number };
const img = (name: string, width: number, height: number): Photo => ({ src: `/assets/images/${name}.webp`, width, height });
export const PHOTOS = {
  care: img('care', 1672, 941),
  plumbing: img('plumbing', 1122, 1402),
  electrical: img('electrical', 1122, 1402),
  joinery: img('joinery', 1122, 1402),
  kitchen: img('kitchen', 1672, 941),
  villa: img('villa', 1817, 866),
  office: img('office', 1586, 992),
  security: img('security', 1536, 1024),
};
export type PhotoName = keyof typeof PHOTOS;

/**
 * Cards and detail sheets on the home and maintenance pages, and the room finder.
 * Names match the Services menu and the quote form.
 * quote = the quote-form choice (defaults to the card key); page = the service page linked from the sheet.
 */
export type Card = {
  group: 'repair' | 'build' | 'protect' | 'none';
  name: string;
  quote?: string;
  page: string;
  pageLabel: string;
  summary: string;
  photo: PhotoName;
  description: string;
  tasks: string[];
};
export const CARDS: Record<string, Card> = {
  cooling: {
    group: 'repair', name: 'AC services', page: '/ac-services', pageLabel: 'See all AC services',
    summary: 'Servicing, repairs, cooling faults, leaks and duct cleaning.', photo: 'care',
    description: 'Warm air, a dripping indoor unit or a room that never cools down? Tell us what you’ve noticed and which unit is affected.',
    tasks: ['AC servicing', 'AC repair', 'Cooling faults', 'AC water leaks', 'Air duct cleaning'],
  },
  plumbing: {
    group: 'repair', name: 'Plumbing', page: '/plumbing', pageLabel: 'See all plumbing services',
    summary: 'Leaks, drains, water heaters, pumps and tanks.', photo: 'plumbing',
    description: 'A dripping mixer, a slow drain and a leaking supply pipe need different fixes. We trace the fault and check the water flow after the repair.',
    tasks: ['Water leakage', 'Clogged drain', 'Water heater', 'Sanitary fitting'],
  },
  electrical: {
    group: 'repair', name: 'Electrical', page: '/electrical', pageLabel: 'See all electrical services',
    summary: 'Faults, sockets, lighting, chandeliers and rewiring.', photo: 'electrical',
    description: 'From one flickering light to a room that needs new fittings, we check the installation and identify the work your space needs.',
    tasks: ['Short circuit', 'Sockets & switches', 'Lighting & ceiling fans', 'Electrical rewiring'],
  },
  repairs: {
    group: 'repair', name: 'Handyman repairs', page: '/repair-list', pageLabel: 'Build a repair list',
    summary: 'Doors, cabinets, wall mounting and paint touch-ups.', photo: 'joinery',
    description: 'Combine the small jobs around your home in one request. Mention the rooms, the number of items and any parts you already have.',
    tasks: ['Door, lock and hinge repairs', 'Cabinet adjustments', 'Shelves, curtains and wall mounting', 'Painting, plaster and tile touch-ups'],
  },
  appliance: {
    group: 'none', name: 'Appliance repair', page: '/appliance-repair', pageLabel: 'See appliance repairs',
    summary: 'Washing machine and fridge repairs.', photo: 'kitchen',
    description: 'Washing machines and fridges that have stopped working properly. Tell us the brand, the model and what’s wrong.',
    tasks: ['Washing machine repair', 'Fridge & freezer repair'],
  },
  villa: {
    group: 'build', name: 'Villa renovation', quote: 'renovation/villa', page: '/renovation#villa', pageLabel: 'See renovation services',
    summary: 'Interior and exterior finishes, new flooring and custom joinery.', photo: 'villa',
    description: 'Update a villa room by room or plan a complete refurbishment. Start with the rooms you use most and tell us what you want to keep.',
    tasks: ['Layout and finish planning', 'Interior and exterior upgrades', 'Flooring, joinery and lighting', 'Coordination of plumbing and electrical work'],
  },
  kitchen: {
    group: 'build', name: 'Kitchen renovation', quote: 'renovation/kitchen', page: '/renovation#kitchen', pageLabel: 'See renovation services',
    summary: 'Layouts, cabinetry, worktops, splashbacks and appliances.', photo: 'kitchen',
    description: 'Create a kitchen with more space to cook and store. We plan the layout, cabinets and surfaces together with you.',
    tasks: ['Room layout and material selection', 'Cabinetry and worktops', 'Splashbacks and tiling', 'Lighting and appliances'],
  },
  bathroom: {
    group: 'none', name: 'Bathroom renovation', quote: 'renovation/bathroom', page: '/renovation#bathroom', pageLabel: 'See renovation services',
    summary: 'New layouts, tiling, fixtures and waterproofing.', photo: 'kitchen',
    description: 'Make a small bathroom easier to use, or plan a complete update with new tiles and fixtures.',
    tasks: ['Layout and fixture planning', 'Tiling', 'Showers, basins and toilets', 'Waterproofing'],
  },
  office: {
    group: 'build', name: 'Office fit-out', quote: 'renovation/office-fit-out', page: '/renovation#office-fit-out', pageLabel: 'See renovation services',
    summary: 'Partitions, ceilings, lighting and built-in storage for offices and shops.', photo: 'office',
    description: 'Turn an empty office or shop into a usable space. Share the floor plan if you have one and tell us when you need to move in.',
    tasks: ['Partitions, ceilings and wall finishes', 'Custom joinery and built-in storage', 'Lighting and power', 'AC coordination'],
  },
  security: {
    group: 'protect', name: 'CCTV & security', page: '/cctv', pageLabel: 'See CCTV services',
    summary: 'Camera installation, upgrades and maintenance.', photo: 'security',
    description: 'Plan cameras for a villa, apartment or business, or upgrade equipment you already own. We discuss coverage, permissions and access with you before installation.',
    tasks: ['New installation', 'System upgrades', 'CCTV maintenance', 'Mobile viewing'],
  },
};

export const CARD_GROUPS: { key: 'repair' | 'build' | 'protect'; label: string }[] = [
  { key: 'repair', label: 'Maintenance & repairs' },
  { key: 'build', label: 'Renovation & fit-out' },
  { key: 'protect', label: 'CCTV & security' },
];
export const GROUP_NAMES: Record<Card['group'], string> = {
  repair: 'Maintenance & repairs',
  build: 'Renovation & fit-out',
  protect: 'CCTV & security',
  none: 'Fixura services',
};

/** Room finder. Pin positions are percentages on the original villa illustration (rooms.webp). */
export const ROOMS: { name: string; desc: string; x: number; y: number; jobs: [string, string][] }[] = [
  { name: 'Living room', desc: 'Keep it cool, bright and comfortable.', x: 24, y: 45, jobs: [['cooling', 'AC isn’t cooling'], ['electrical', 'Replace a light or socket'], ['repairs', 'Mount shelves or a TV']] },
  { name: 'Bathroom', desc: 'Leaks, drains, tiles and full bathroom makeovers.', x: 44, y: 31, jobs: [['plumbing', 'Fix a leak or blocked drain'], ['repairs', 'Repair grout or tiles'], ['bathroom', 'Renovate the bathroom']] },
  { name: 'Kitchen', desc: 'Taps, cabinets, appliances and complete kitchen remodels.', x: 72, y: 35, jobs: [['plumbing', 'Repair a tap or sink'], ['appliance', 'Repair a fridge or washing machine'], ['kitchen', 'Remodel the kitchen']] },
  { name: 'Entrance', desc: 'Doors, outdoor lighting and CCTV at the front of your home.', x: 48, y: 58, jobs: [['security', 'Install or service CCTV'], ['repairs', 'Repair a door or lock'], ['electrical', 'Replace outdoor lighting']] },
  { name: 'Pool & garden', desc: 'Outdoor lighting, paint and exterior upgrades around the pool and garden.', x: 74, y: 73, jobs: [['electrical', 'Repair garden lighting'], ['repairs', 'Touch up exterior paint'], ['villa', 'Upgrade the villa exterior']] },
];

/**
 * Before-and-after concepts. To use real project photos, replace these files in public/assets/images/
 * (keep each pair the same size and crop) and update the text here:
 *   kitchen: before-kitchen.webp + kitchen.webp  1672 x 941
 *   villa:   before-villa.webp   + villa.webp    1816 x 866
 *   office:  before-office.webp  + office.webp   1586 x 992
 */
export const PROJECTS = {
  kitchen: {
    label: 'Kitchen', title: 'Kitchen renovation', button: 'Get a kitchen quote', quote: 'kitchen',
    description: 'Full-height walnut storage and a deeper marble island make room for three at breakfast.',
    before: 'Pale timber cupboards and dark worktops', after: 'Walnut cabinets and a marble island with seating',
    beforeSrc: '/assets/images/before-kitchen.webp', afterSrc: '/assets/images/kitchen.webp', width: 1672, height: 941, position: 'center',
  },
  villa: {
    label: 'Villa', title: 'Villa renovation', button: 'Plan a villa renovation', quote: 'villa',
    description: 'Timber screens and deeper overhangs shade the new glazing and open the living room to the pool.',
    before: 'Older stucco villa and balcony railings', after: 'Modern limestone villa with timber screens',
    beforeSrc: '/assets/images/before-villa.webp', afterSrc: '/assets/images/villa.webp', width: 1817, height: 866, position: '74% center',
  },
  office: {
    label: 'Office', title: 'Office fit-out', button: 'Request a fit-out quote', quote: 'office',
    description: 'A glass meeting room, fitted desks and a compact reception area bring daylight into the heart of the office.',
    before: 'Empty concrete office shell', after: 'Fitted office with glass partitions and walnut panelling',
    beforeSrc: '/assets/images/before-office.webp', afterSrc: '/assets/images/office.webp', width: 1586, height: 992, position: 'center',
  },
} as const;
export type ProjectKey = keyof typeof PROJECTS;

/** CCTV camera planner. `property` must match a "Property type" choice in the quote form; blank lets the customer choose. */
export const CCTV_PLACES: { icon: IconName; title: string; property: string; text: string; spots: string[] }[] = [
  {
    icon: 'house', title: 'Villa', property: 'Villa',
    text: 'Entrances, driveways, gardens and pool areas, with night vision and outdoor-rated cameras.',
    spots: ['Main entrance', 'Driveway & garage', 'Garden', 'Pool area', 'Side & back doors', 'Boundary wall & gate'],
  },
  {
    icon: 'homes', title: 'Apartment', property: 'Apartment',
    text: 'Door and indoor cameras that respect building rules and your neighbours’ privacy.',
    spots: ['Front door', 'Hallway', 'Living room', 'Balcony'],
  },
  {
    icon: 'office', title: 'Shop or office', property: '',
    text: 'Counters, stock rooms and entry points, with recording and remote viewing for owners.',
    spots: ['Entrance', 'Counter & till', 'Stock room', 'Reception', 'Work area', 'Parking or loading area'],
  },
];

/** "Get a quote" page. */
export const QUOTE_CHECKLIST: [string, string][] = [
  ['Your area and property type', 'For example, a two-bedroom apartment in JLT.'],
  ['What’s wrong or what you want', 'A short description and the rooms involved are enough to start.'],
  ['Photos, if you have them', 'Attach them to the message in WhatsApp or email before you send it.'],
  ['Access rules and timing', 'Tell us about building permits, permitted working hours and the days that suit you.'],
];

export const QUOTE_PROCESS: { heading: [string, string]; steps: Step[] } = {
  heading: ['Three steps', 'to a quote.'],
  steps: [
    { icon: 'quote', title: 'Fill in the form', text: 'Choose a service, then add your area and the job details.' },
    { icon: 'chat', title: 'Review and send', text: 'Check your message, then share it with us on WhatsApp.' },
    { icon: 'calendar', title: 'Agree on the work', text: 'We arrange a site visit if one is needed, then confirm the scope, price and timing.' },
  ],
};

export const QUOTE_FAQ: Faq[] = [
  { q: 'Does sending a request commit me to anything?', a: 'No. We review your request and prepare a quote. You decide whether to go ahead.' },
  { q: 'Will I need a site visit before I get a price?', a: 'It depends on the job. We’ll tell you if we need to see it first. The price depends on labour, parts and access.' },
  { q: 'What happens to the details I enter?', a: 'They stay on your device until you choose to share them. The form prepares a message, and nothing is sent until you send it yourself.' },
  { q: 'Can I ask for several jobs at once?', a: 'Yes. [Build a repair list](/repair-list) and send all the jobs in one request.' },
];
