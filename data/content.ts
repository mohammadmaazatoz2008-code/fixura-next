// Shared page content: home page cards, room finder, before/after projects, FAQs and steps.
import type { IconName } from '@/components/Icon';
import type { Faq, Highlight, Step } from './services';

export const AREAS = [
  'Dubai Marina', 'JLT', 'Downtown', 'Business Bay', 'Al Barsha', 'Jumeirah', 'Palm Jumeirah',
  'Dubai Hills', 'Arabian Ranches', 'JVC', 'Mirdif', 'Deira', 'Al Quoz', 'Silicon Oasis',
];

const PRICE_FIRST: Highlight = { icon: 'quote', title: 'Price agreed first', text: 'Confirmed before any work starts.' };
/** The white bar under the banner on pages that aren't a service category. Service pages have theirs in data/services.ts. */
export const HIGHLIGHTS: Record<'home' | 'maintenance' | 'repairList' | 'quote' | 'contact', Highlight[]> = {
  home: [
    { icon: 'tool', title: 'Repairs to fit-outs', text: 'From one tap to a full renovation.' },
    PRICE_FIRST,
    { icon: 'place', title: 'Across Dubai', text: 'Apartments, villas, shops and offices.' },
  ],
  maintenance: [
    { icon: 'tool', title: 'AC, water & power', text: 'Plus appliances and handyman jobs.' },
    { icon: 'calendar', title: 'Fewer visits', text: 'Small jobs combined where possible.' },
    PRICE_FIRST,
  ],
  repairList: [
    { icon: 'quote', title: 'One request', text: 'Tick every job, then add details.' },
    { icon: 'calendar', title: 'Fewer visits', text: 'Jobs grouped where possible.' },
    { icon: 'done', title: 'Checked with you', text: 'We go through each job before leaving.' },
  ],
  quote: [
    { icon: 'done', title: 'No commitment', text: 'You decide whether to go ahead.' },
    { icon: 'shield', title: 'You stay in control', text: 'Nothing is sent until you send it.' },
    PRICE_FIRST,
  ],
  contact: [
    { icon: 'chat', title: 'WhatsApp is quickest', text: 'Send a message and a few photos.' },
    { icon: 'quote', title: 'No commitment', text: 'You decide whether to go ahead.' },
    { icon: 'place', title: 'Across Dubai', text: 'Apartments, villas, shops and offices.' },
  ],
};

/** Default "How it works" steps (pages without their own steps). */
export const DEFAULT_PROCESS: { heading: [string, string]; steps: Step[] } = {
  heading: ['From request', 'to repair.'],
  steps: [
    { icon: 'quote', title: 'Tell us what’s wrong', text: 'Choose a service and describe what you’ve noticed. For a renovation, tell us what you want to change.' },
    { icon: 'calendar', title: 'Agree on the work', text: 'We review the job, arrange a site visit if needed and confirm the scope, price and timing with you.' },
    { icon: 'done', title: 'Check the result', text: 'Once the work is complete, we test the repair or walk you through the finished space together.' },
  ],
};

const AREAS_FAQ: Faq = {
  q: 'Which areas of Dubai do you cover?',
  a: `We work across Dubai, including ${AREAS.slice(0, -1).join(', ')} and ${AREAS.at(-1)}. If you don’t see your area, [ask us](/contact).`,
};

export const HOME_FAQ: Faq[] = [
  { q: 'Can I request several repairs at once?', a: 'Yes. [Build a repair list](/repair-list) and add any extra details in the booking form. We’ll let you know whether the jobs can be combined in one visit.' },
  { q: 'What should I include in a quote request?', a: 'Tell us your area, property type and which rooms need attention. A short description of the problem is enough to start. You can attach photos to the message in WhatsApp or email before you send it.' },
  { q: 'Do you work on both apartments and villas?', a: 'Yes. For an apartment, share any building access rules or permitted working hours. For a villa, mention whether the job is indoors, outdoors or both.' },
  { q: 'When will I know the cost?', a: 'The price depends on labour, parts and access. We’ll review your request and confirm whether an inspection is needed before preparing a quote. You decide whether to go ahead.' },
  AREAS_FAQ,
];

export const CONTACT_FAQ: Faq[] = [
  { q: 'What should I send in my first message?', a: 'Your area, the type of property, what’s wrong and the days that suit you. Photos help us quote faster.' },
  { q: 'What if my job is urgent?', a: 'Call us, or tick “This is urgent” in the booking form. If there is smoke, fire or immediate danger, call Dubai Civil Defence on 997 first.' },
  { q: 'What happens after I get in touch?', a: 'We review the job, arrange a site visit if one is needed, then confirm the scope, price and timing. You decide whether to go ahead.' },
  { q: 'Does asking for a quote commit me to anything?', a: 'No. A request is not a booking. Work starts only after you agree to it.' },
];

export const ABOUT_FAQ: Faq[] = [
  { q: 'Do you work with businesses as well as homes?', a: 'Yes. We work in offices and shops as well as apartments and villas, from small repairs to [fit-out](/renovation) and [CCTV](/cctv).' },
  { q: 'Can one request cover several services?', a: 'Yes. [Build a repair list](/repair-list) and we’ll tell you which jobs can be done in the same visit and which need a specialist.' },
  { q: 'When do I find out the price?', a: 'Before any work starts. We review the job, visit if we need to see it, and confirm the price with you.' },
  { q: 'Do I have to use the booking form?', a: 'No. You can also message us on WhatsApp or call. All the ways to reach us are on the [contact page](/contact).' },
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
  { q: 'What if my job isn’t on the list?', a: 'Tick the closest match, then describe the extra jobs in the booking form.' },
];

export const REPAIR_LIST_PROCESS: { heading: [string, string]; steps: Step[] } = {
  heading: ['One list,', 'one visit.'],
  steps: [
    { icon: 'quote', title: 'Tick your jobs', text: 'Choose every repair you need, then add rooms and sizes in the booking form. You can attach photos to the message before you send it.' },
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
  care: img('ac-technician-servicing', 1672, 941),
  plumbing: img('plumber-fixing-pipes', 1122, 1402),
  electrical: img('electrician-fitting-lights', 1122, 1402),
  joinery: img('carpentry-joinery-work', 1122, 1402),
  kitchen: img('kitchen-renovation-after', 1672, 941),
  villa: img('villa-renovation-after', 1817, 866),
  office: img('office-fit-out-after', 1586, 992),
  security: img('cctv-security-camera', 1536, 1024),
  cctv: img('cctv-banner', 1672, 941),
  home: img('home-banner', 1600, 800),
  wiring: img('electrical-banner', 1600, 800),
  renovation: img('renovation-banner', 1600, 800),
  garden: img('before-villa', 1816, 866),
  shell: img('before-office', 1585, 992),
  basin: img('plumbing-banner', 1600, 800),
  painting: img('painting-banner', 1600, 782),
  carpentry: img('carpentry-banner', 1600, 800),
  cleaning: img('cleaning-banner', 1600, 800),
  moving: img('moving-banner', 1774, 887),
  oldKitchen: img('before-kitchen', 1672, 941),
  plan: img('villa-room-finder', 1536, 1024),
  acUnit: img('ac-unit', 400, 400),
  acBanner: img('ac-banner', 1774, 887),
  applianceBanner: img('appliance-banner', 1774, 887),
  // "Book a service" banners
  bookCarpentry: img('book-carpentry', 1584, 672),
  bookCctv: img('book-cctv', 1584, 672),
  bookCleaning: img('book-cleaning', 1584, 672),
  bookElectrical: img('book-electrical', 1584, 672),
  bookHome: img('book-home', 1493, 640),
  bookKitchen: img('book-kitchen', 1493, 640),
  bookMoving: img('book-moving', 1584, 672),
  bookOffice: img('book-office', 1493, 640),
  bookPainting: img('book-painting', 1584, 672),
  bookPlumbing: img('book-plumbing', 1584, 672),
  bookVilla: img('book-villa', 1493, 640),
};
export type PhotoName = keyof typeof PHOTOS;
/** A photo with its alt text, and the part to keep in view when it is cropped. */
export type Shot = { photo: PhotoName; alt: string; position?: string };

/**
 * Cards and detail sheets on the home and maintenance pages, and the room finder.
 * Names match the Services menu and the booking form.
 * quote = the quote-form choice (defaults to the card key); page = the service page linked from the sheet.
 */
export type Card = {
  icon: IconName;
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
    icon: 'ac', group: 'repair', name: 'AC services', page: '/ac-services', pageLabel: 'See all AC services',
    summary: 'Servicing, repairs, cooling faults, leaks and duct cleaning.', photo: 'care',
    description: 'Warm air, a dripping indoor unit or a room that never cools down? Tell us what you’ve noticed and which unit is affected.',
    tasks: ['AC servicing', 'AC repair', 'Cooling faults', 'AC water leaks', 'Air duct cleaning'],
  },
  plumbing: {
    icon: 'drop', group: 'repair', name: 'Plumbing', page: '/plumbing', pageLabel: 'See all plumbing services',
    summary: 'Leaks, drains, water heaters, pumps and tanks.', photo: 'plumbing',
    description: 'A dripping mixer, a slow drain and a leaking supply pipe need different fixes. We trace the fault and check the water flow after the repair.',
    tasks: ['Water leakage', 'Clogged drain', 'Water heater', 'Sanitary fitting'],
  },
  electrical: {
    icon: 'bolt', group: 'repair', name: 'Electrical', page: '/electrical', pageLabel: 'See all electrical services',
    summary: 'Faults, sockets, lighting, chandeliers and rewiring.', photo: 'electrical',
    description: 'From one flickering light to a room that needs new fittings, we check the installation and identify the work your space needs.',
    tasks: ['Short circuit', 'Sockets & switches', 'Lighting & ceiling fans', 'Electrical rewiring'],
  },
  repairs: {
    icon: 'tool', group: 'repair', name: 'Handyman repairs', page: '/repair-list', pageLabel: 'Build a repair list',
    summary: 'Doors, cabinets, wall mounting and paint touch-ups.', photo: 'joinery',
    description: 'Combine the small jobs around your home in one request. Mention the rooms, the number of items and any parts you already have.',
    tasks: ['Door, lock and hinge repairs', 'Cabinet adjustments', 'Shelves, curtains and wall mounting', 'Painting, plaster and tile touch-ups'],
  },
  appliance: {
    icon: 'washer', group: 'none', name: 'Appliance repair', page: '/appliance-repair', pageLabel: 'See appliance repairs',
    summary: 'Washing machine and fridge repairs.', photo: 'kitchen',
    description: 'Washing machines and fridges that have stopped working properly. Tell us the brand, the model and what’s wrong.',
    tasks: ['Washing machine repair', 'Fridge & freezer repair'],
  },
  villa: {
    icon: 'house', group: 'build', name: 'Villa renovation', quote: 'renovation/villa', page: '/renovation#villa', pageLabel: 'See renovation services',
    summary: 'Interior and exterior finishes, new flooring and custom joinery.', photo: 'villa',
    description: 'Update a villa room by room or plan a complete refurbishment. Start with the rooms you use most and tell us what you want to keep.',
    tasks: ['Layout and finish planning', 'Interior and exterior upgrades', 'Flooring, joinery and lighting', 'Coordination of plumbing and electrical work'],
  },
  kitchen: {
    icon: 'kitchen', group: 'build', name: 'Kitchen renovation', quote: 'renovation/kitchen', page: '/renovation#kitchen', pageLabel: 'See renovation services',
    summary: 'Layouts, cabinetry, worktops, splashbacks and appliances.', photo: 'kitchen',
    description: 'Create a kitchen with more space to cook and store. We plan the layout, cabinets and surfaces together with you.',
    tasks: ['Room layout and material selection', 'Cabinetry and worktops', 'Splashbacks and tiling', 'Lighting and appliances'],
  },
  bathroom: {
    icon: 'bath', group: 'none', name: 'Bathroom renovation', quote: 'renovation/bathroom', page: '/renovation#bathroom', pageLabel: 'See renovation services',
    summary: 'New layouts, tiling, fixtures and waterproofing.', photo: 'kitchen',
    description: 'Make a small bathroom easier to use, or plan a complete update with new tiles and fixtures.',
    tasks: ['Layout and fixture planning', 'Tiling', 'Showers, basins and toilets', 'Waterproofing'],
  },
  office: {
    icon: 'office', group: 'build', name: 'Office fit-out', quote: 'renovation/office-fit-out', page: '/renovation#office-fit-out', pageLabel: 'See renovation services',
    summary: 'Partitions, ceilings, lighting and built-in storage for offices and shops.', photo: 'office',
    description: 'Turn an empty office or shop into a usable space. Share the floor plan if you have one and tell us when you need to move in.',
    tasks: ['Partitions, ceilings and wall finishes', 'Custom joinery and built-in storage', 'Lighting and power', 'AC coordination'],
  },
  security: {
    icon: 'camera', group: 'protect', name: 'CCTV & security', page: '/cctv', pageLabel: 'See CCTV services',
    summary: 'Camera installation, upgrades and maintenance.', photo: 'security',
    description: 'Plan cameras for a villa, apartment or business, or upgrade equipment you already own. We discuss coverage, permissions and access with you before installation.',
    tasks: ['New installation', 'System upgrades', 'CCTV maintenance', 'Mobile viewing'],
  },
};

/** Home page service tabs. `short` is the name on phones. */
export const CARD_GROUPS: { key: 'repair' | 'build' | 'protect'; label: string; short: string }[] = [
  { key: 'repair', label: 'Maintenance & repairs', short: 'Repairs' },
  { key: 'build', label: 'Renovation & fit-out', short: 'Renovation' },
  { key: 'protect', label: 'CCTV & security', short: 'CCTV' },
];
export const GROUP_NAMES: Record<Card['group'], string> = {
  repair: 'Maintenance & repairs',
  build: 'Renovation & fit-out',
  protect: 'CCTV & security',
  none: 'Fixura services',
};

/** Room finder. Pin positions are percentages on the original villa illustration (villa-room-finder.webp). */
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
 *   kitchen: before-kitchen.webp + kitchen-renovation-after.webp  1672 x 941
 *   villa:   before-villa.webp   + villa-renovation-after.webp    1816 x 866
 *   office:  before-office.webp  + office-fit-out-after.webp   1586 x 992
 */
export const PROJECTS = {
  kitchen: {
    label: 'Kitchen', title: 'Kitchen renovation', button: 'Book a kitchen renovation', quote: 'kitchen',
    description: 'Full-height walnut storage and a deeper marble island make room for three at breakfast.',
    before: 'Pale timber cupboards and dark worktops', after: 'Walnut cabinets and a marble island with seating',
    beforeSrc: '/assets/images/before-kitchen.webp', afterSrc: '/assets/images/kitchen-renovation-after.webp', width: 1672, height: 941, position: 'center',
  },
  villa: {
    label: 'Villa', title: 'Villa renovation', button: 'Plan a villa renovation', quote: 'villa',
    description: 'Timber screens and deeper overhangs shade the new glazing and open the living room to the pool.',
    before: 'Older stucco villa and balcony railings', after: 'Modern limestone villa with timber screens',
    beforeSrc: '/assets/images/before-villa.webp', afterSrc: '/assets/images/villa-renovation-after.webp', width: 1817, height: 866, position: '74% center',
  },
  office: {
    label: 'Office', title: 'Office fit-out', button: 'Book an office fit-out', quote: 'office',
    description: 'A glass meeting room, fitted desks and a compact reception area bring daylight into the heart of the office.',
    before: 'Empty concrete office shell', after: 'Fitted office with glass partitions and walnut panelling',
    beforeSrc: '/assets/images/before-office.webp', afterSrc: '/assets/images/office-fit-out-after.webp', width: 1586, height: 992, position: 'center',
  },
} as const;
export type ProjectKey = keyof typeof PROJECTS;

/** CCTV camera planner. `property` must match a "Property type" choice in the booking form; blank lets the customer choose. */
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

/** "Why install CCTV" on the CCTV page. The rest of that page is in the "cctv" entry in data/services.ts. */
export const CCTV_BENEFITS: { eyebrow: string; heading: [string, string]; text: string; photo: Shot; items: { icon: IconName; title: string; text: string }[] } = {
  eyebrow: 'Why install CCTV',
  heading: ['Know what’s happening', 'when you’re away.'],
  text: 'A few well-placed cameras can cover the parts of a property that matter most. Here is what they help with.',
  photo: { photo: 'plan', alt: 'Cutaway villa showing the living room, bathroom, kitchen, entrance, pool and garden' },
  items: [
    { icon: 'shield', title: 'Put off intruders', text: 'Cameras people can see at gates and doors can discourage unwanted visitors.' },
    { icon: 'play', title: 'Look back', text: 'Recordings help show what happened, and when, if there is a dispute.' },
    { icon: 'mobile', title: 'Check in live', text: 'Open the cameras on your phone and see your property as it is now.' },
    { icon: 'office', title: 'Follow the workday', text: 'Keep an eye on deliveries, counters and stock rooms from anywhere.' },
  ],
};

/**
 * Sliding photos on the CCTV page. These are example spaces, not finished CCTV jobs.
 * When you have photos of your own installations, add them to PHOTOS above and list them here.
 */
export const CCTV_GALLERY: { eyebrow: string; heading: [string, string]; text: string; slides: (Shot & { label: string })[] } = {
  eyebrow: 'Where cameras go',
  heading: ['Every space', 'needs its own plan.'],
  text: 'A pool, a reception and a front door all need different camera positions. Browse some example spaces, then tell us about yours.',
  slides: [
    { label: 'Roof overhang', photo: 'security', alt: 'Dome camera under a timber roof overhang', position: '48% center' },
    { label: 'Front of the villa', photo: 'home', alt: 'Lit villa entrance with palm trees', position: '58% center' },
    { label: 'Pool', photo: 'villa', alt: 'Modern villa beside a pool at dusk', position: '78% center' },
    { label: 'Reception', photo: 'office', alt: 'Office reception with an armchair and a glass meeting room', position: '88% center' },
    { label: 'Outside walls', photo: 'cctv', alt: 'Technician fitting a camera to an outside wall', position: '92% center' },
    { label: 'Garden', photo: 'garden', alt: 'Villa garden with a pool and palm trees', position: '46% center' },
    { label: 'Indoor rooms', photo: 'kitchen', alt: 'Kitchen with a marble island and walnut cabinets', position: '70% center' },
    { label: 'New offices', photo: 'shell', alt: 'Empty concrete office before fit-out', position: '20% center' },
  ],
};

/** "Book now" page. */
export const QUOTE_CHECKLIST: [string, string][] = [
  ['Your area and property type', 'For example, a two-bedroom apartment in JLT.'],
  ['What’s wrong or what you want', 'A short description and the rooms involved are enough to start.'],
  ['Photos, if you have them', 'Attach them to the message in WhatsApp or email before you send it.'],
  ['Access rules and timing', 'Tell us about building permits, permitted working hours and the days that suit you.'],
];

export const QUOTE_PROCESS: { heading: [string, string]; steps: Step[] } = {
  heading: ['Three steps', 'to book.'],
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

/** FAQs page: the general topics above the services. Each service's own questions are `faq` in data/services.ts. */
export const GENERAL_FAQ: { id: string; icon: IconName; title: string; items: Faq[] }[] = [
  // The last question of these lists is about sending several jobs, which HOME_FAQ already answers.
  { id: 'quotes', icon: 'quote', title: 'Quotes & prices', items: [HOME_FAQ[1], HOME_FAQ[3], ...QUOTE_FAQ.slice(0, -1)] },
  { id: 'visits', icon: 'calendar', title: 'Visits & repairs', items: [HOME_FAQ[0], ...MAINTENANCE_FAQ.slice(0, 2), HOME_FAQ[2], AREAS_FAQ, CONTACT_FAQ[1]] },
];

/** "Book a service" photo banner. `second` is the button beside the quote button. */
export type Cta = { photo: PhotoName; alt: string; eyebrow: string; heading: [string, string]; text: string; second: 'whatsapp' | 'repair-list' };
/** The banner on every service page. Its photo, heading and text are `cta` in data/services.ts. */
export const serviceCta = (cta: Pick<Cta, 'heading' | 'text'> & Partial<Cta>): Cta => ({
  photo: 'bookHome',
  alt: 'Two technicians fitting an outdoor wall light at a modern villa',
  eyebrow: 'Book a service',
  second: 'whatsapp',
  ...cta,
});
export const CTA: Record<'home' | 'contact' | 'maintenance' | 'repairList' | 'about' | 'faq', Cta> = {
  maintenance: serviceCta({
    heading: ['Something', 'needs fixing?'],
    text: 'Tell us what’s wrong and where you are in Dubai. We’ll confirm the price before any work starts.',
  }),
  repairList: serviceCta({
    photo: 'bookCarpentry',
    alt: 'Technician fitting a walnut cabinet door with a drill',
    heading: ['Rather just', 'tell us?'],
    text: 'Skip the list and describe the jobs in your own words. Photos help us quote faster.',
  }),
  faq: {
    ...serviceCta({ heading: ['Still have', 'a question?'], text: 'Ask us on WhatsApp, or send the details of your job and we’ll get back to you.' }),
    eyebrow: 'Ask us',
  },
  about: {
    photo: 'bookOffice',
    alt: 'Bright office reception with a marble desk and city views',
    eyebrow: 'Book a service',
    heading: ['Have a job', 'in mind?'],
    text: 'Tell us what needs doing and where you are in Dubai. We’ll point you to the right team.',
    second: 'whatsapp',
  },
  home: {
    photo: 'bookHome',
    alt: 'Two technicians fitting an outdoor wall light at a modern villa',
    eyebrow: 'Book a service',
    heading: ['Ready to get', 'it fixed?'],
    text: 'Tell us what needs doing and where you are in Dubai. We’ll confirm the price before any work starts.',
    second: 'whatsapp',
  },
  contact: {
    photo: 'bookVilla',
    alt: 'Modern villa with a pool and palm trees at sunset',
    eyebrow: 'Book a service',
    heading: ['Know what', 'you need?'],
    text: 'Choose a service and add the details. Got several small jobs? List them all in one request.',
    second: 'repair-list',
  },
};
