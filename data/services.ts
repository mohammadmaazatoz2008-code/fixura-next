// The service catalogue. Every service page, the Services menu, the footer, the home page
// "All services" strip, the booking form and the sitemap are built from this list.
// The quote-form value of a whole category is its `key`; for one service it is `key/id`.
// The first 5 items of each category show in the Services menu, then "View all".
// In FAQ answers, [text](/page) becomes a link.
import type { PhotoName } from './content';
import type { IconName } from '@/components/Icon';
import type { Shot } from './content';

export type ServiceItem = { id: string; name: string; icon: IconName; text: string; urgent?: boolean };
export type Step = { icon: IconName; title: string; text: string };
export type Faq = { q: string; a: string };
export type Photo = { src: string; width: number; height: number; position?: string; fit?: 'below-nav' };
/** One of the three points in the white bar under a page banner. */
export type Highlight = { icon: IconName; title: string; text: string };
/** "What's included": a large and a small photo beside a checklist. */
export type Included = { photos: [Shot, Shot]; heading: [string, string]; text: string; points: string[] };
export type Category = {
  slug: string;
  name: string;
  icon: IconName;
  key: string;
  photo: Photo;
  alt: string;
  short: string;
  meta: string;
  title?: string;
  hero: { title: string; accent: string; text: string };
  quoteWord: string;
  listLabel?: string;
  heading: [string, string];
  second?: 'projects' | 'call';
  items: ServiceItem[];
  highlights: Highlight[];
  included: Included;
  /** Photo behind the "Don't see your job?" card. Uses `photo` when left out. */
  jobPhoto?: Photo;
  process?: { heading: [string, string]; steps: Step[] };
  /** The photo banner above the FAQs. */
  cta: { photo: PhotoName; alt: string; heading: [string, string]; text: string };
  faq: Faq[];
};

export const CATEGORIES: Category[] = [
  {
    "slug": "ac-services",
    "name": "AC services",
    "icon": "ac",
    "key": "cooling",
    "photo": {
      "src": "/assets/images/ac-banner.webp",
      "width": 1774,
      "height": 887
    },
    "alt": "Technician checking the filter of a wall-mounted split AC unit",
    "short": "Servicing, repairs, cooling faults, leaks and duct cleaning.",
    "meta": "AC services in Dubai: split and ducted AC servicing, AC repair, cooling faults, water leaks and duct cleaning. We confirm the price before work starts.",
    "title": "AC Repair & Servicing in Dubai: Split & Ducted — Fixura",
    "hero": {
      "title": "AC not cooling?",
      "accent": "Let’s find out why.",
      "text": "Split and ducted AC servicing, repairs, cooling faults, water leaks and duct cleaning for homes and offices in Dubai."
    },
    "jobPhoto": {
      "src": "/assets/images/ac-duct.webp",
      "width": 580,
      "height": 380
    },
    "quoteWord": "an AC",
    "listLabel": "All AC services",
    "heading": [
      "AC jobs",
      "we service."
    ],
    "highlights": [
      {
        "icon": "ac",
        "title": "Split & ducted units",
        "text": "Tell us how many you have."
      },
      {
        "icon": "thermo",
        "title": "Cooling, leaks & ducts",
        "text": "Servicing and repairs."
      },
      {
        "icon": "quote",
        "title": "Price agreed first",
        "text": "Confirmed before any work starts."
      }
    ],
    "included": {
      "photos": [
        {
          "photo": "acBanner",
          "alt": "Technician in a white uniform checking the filter of a wall-mounted split AC unit",
          "position": "72% center"
        },
        {
          "photo": "acUnit",
          "alt": "Living room with a split AC unit on the wall"
        }
      ],
      "heading": [
        "Cool air,",
        "without the guesswork."
      ],
      "text": "Tell us which rooms feel warm and what you’ve noticed. We check the unit, explain the fault and agree on the work with you.",
      "points": [
        "Filters, coils, drain lines and fans cleaned and checked.",
        "Leaks checked at the drain line, tray and filter.",
        "Split and ducted systems in homes and offices.",
        "Several units looked at in one visit.",
        "Price confirmed with you before any work starts."
      ]
    },
    "items": [
      {
        "id": "servicing",
        "name": "AC servicing",
        "icon": "ac",
        "text": "Filters, coils, drain lines and fans cleaned and checked on split and ducted units."
      },
      {
        "id": "repair",
        "name": "AC repair",
        "icon": "tool",
        "text": "Units that won’t start, keep tripping, make a new noise or switch off on their own."
      },
      {
        "id": "cooling-faults",
        "name": "Cooling faults",
        "icon": "thermo",
        "text": "Warm air, weak cooling or a room that never reaches the set temperature."
      },
      {
        "id": "water-leaks",
        "name": "AC water leaks",
        "icon": "drop",
        "text": "Water dripping from the indoor unit, often from a blocked drain line or tray."
      },
      {
        "id": "duct-cleaning",
        "name": "Air duct cleaning",
        "icon": "wind",
        "text": "Duct and grille cleaning to help the air flow freely."
      }
    ],
    "cta": {
      "photo": "care",
      "alt": "Technician checking the filter of a wall-mounted AC unit",
      "heading": [
        "Room still",
        "too warm?"
      ],
      "text": "Tell us how many units you have and what you’ve noticed. We’ll confirm the price before any work starts."
    },
    "faq": [
      {
        "q": "How often should my AC be serviced?",
        "a": "It depends on how much you use it and how dusty your area is. Tell us when the units were last serviced and how they are working, and we’ll suggest a plan."
      },
      {
        "q": "Why is water dripping from my indoor unit?",
        "a": "Often the drain line or tray is blocked, or the filter is very dirty. If water is near sockets or lights, switch the unit off and tell us which room it’s in."
      },
      {
        "q": "Do you work on split and ducted systems?",
        "a": "Yes. Tell us how many indoor units you have, the type and the brand if you know it."
      },
      {
        "q": "What should I include in an AC request?",
        "a": "The number of units, which rooms they cool and what you’ve noticed, such as warm air, noise or water. A photo of the unit’s label helps."
      },
      {
        "q": "How much does AC servicing cost?",
        "a": "It depends on how many units you have, whether they are split or ducted, and what needs doing. Send us those details and we’ll confirm the price before any work starts."
      }
    ]
  },
  {
    "slug": "plumbing",
    "name": "Plumbing",
    "icon": "drop",
    "key": "plumbing",
    "photo": {
      "src": "/assets/images/plumbing-banner.webp",
      "width": 1600,
      "height": 800,
      "position": "70% center"
    },
    "alt": "Plumber working on the pipes under a bathroom basin",
    "short": "Leaks, drains, water heaters, pumps and tanks.",
    "meta": "Plumbing in Dubai: emergency repairs, water leaks, clogged drains, water heaters, pumps and tanks. We confirm the price before any work starts.",
    "title": "Plumbing Services in Dubai: Leaks, Drains & Heaters — Fixura",
    "hero": {
      "title": "Plumbing,",
      "accent": "sorted.",
      "text": "Leaks, blocked drains, water heaters, pumps and tanks. We trace the fault and check the water flow after the repair."
    },
    "quoteWord": "a plumbing",
    "heading": [
      "Plumbing jobs",
      "we fix."
    ],
    "highlights": [
      {
        "icon": "alert",
        "title": "Urgent jobs flagged",
        "text": "Tick “This is urgent” in the form."
      },
      {
        "icon": "drop",
        "title": "Leaks traced",
        "text": "We fix the cause, not the symptom."
      },
      {
        "icon": "quote",
        "title": "Price agreed first",
        "text": "Confirmed before any work starts."
      }
    ],
    "included": {
      "photos": [
        {
          "photo": "basin",
          "alt": "Plumber repairing the pipes under a basin",
          "position": "90% center"
        },
        {
          "photo": "plumbing",
          "alt": "Tightening a pipe fitting under a basin",
          "position": "center 75%"
        }
      ],
      "heading": [
        "The cause fixed,",
        "not just the drip."
      ],
      "text": "A dripping mixer, a slow drain and a leaking supply pipe need different fixes. We trace the fault first, then repair it.",
      "points": [
        "Leaks traced to the source before we repair.",
        "Blocked sinks, showers, toilets and floor drains cleared.",
        "Fixtures you’ve already bought fitted, once we’ve checked the model.",
        "Water heaters, pumps and tanks repaired or replaced.",
        "Water flow checked after the repair."
      ]
    },
    "items": [
      {
        "id": "emergency",
        "name": "Emergency plumbing",
        "icon": "alert",
        "text": "Burst pipes, major leaks and overflowing drains. Your request is marked as urgent.",
        "urgent": true
      },
      {
        "id": "water-leakage",
        "name": "Water leakage",
        "icon": "drop",
        "text": "Leaks traced to the source and repaired, from ceilings to under-sink pipes."
      },
      {
        "id": "clogged-drain",
        "name": "Clogged drain",
        "icon": "drain",
        "text": "Blocked sinks, showers, toilets and floor drains cleared."
      },
      {
        "id": "water-heater",
        "name": "Water heater",
        "icon": "heater",
        "text": "Water heaters repaired, replaced or installed."
      },
      {
        "id": "sanitary-fitting",
        "name": "Sanitary fitting",
        "icon": "toilet",
        "text": "Toilets, basins, showers and mixers installed or replaced."
      },
      {
        "id": "water-tank",
        "name": "Water tank",
        "icon": "tank",
        "text": "Water tank cleaning, repairs and replacement."
      },
      {
        "id": "water-pump",
        "name": "Water pump",
        "icon": "pump",
        "text": "Booster and transfer pumps repaired, serviced or installed."
      },
      {
        "id": "washing-machine",
        "name": "Washing machine plumbing",
        "icon": "washer",
        "text": "Inlet and drain connections for washing machines and dishwashers."
      },
      {
        "id": "bath-tub",
        "name": "Bath tub",
        "icon": "bath",
        "text": "Bath tubs installed or replaced, resealed and checked for leaks."
      }
    ],
    "cta": {
      "photo": "bookPlumbing",
      "alt": "Plumber tightening the pipe under a bathroom basin",
      "heading": [
        "Leak or",
        "blocked drain?"
      ],
      "text": "Tell us where the water is coming from and add a photo if you can. We’ll confirm the price before any work starts."
    },
    "faq": [
      {
        "q": "What counts as an emergency?",
        "a": "Burst pipes, major leaks, no water, or an overflowing toilet or drain. Tick “This is urgent” in the booking form so we see it first."
      },
      {
        "q": "Can you find a hidden leak?",
        "a": "Tell us where you see water, stains or damp. We trace the source before repairing, so we fix the cause and not just the symptom."
      },
      {
        "q": "Can you fit a fixture I’ve already bought?",
        "a": "Usually, yes. Tell us the model, or attach a photo to your message, so we can confirm the fittings needed."
      },
      {
        "q": "How much will a plumbing repair cost?",
        "a": "It depends on the fault, the parts and how easy the pipes are to reach. We’ll confirm the price with you before any work starts."
      },
      {
        "q": "What should I do while I wait?",
        "a": "Close the valve nearest the leak, or the main water valve if you can’t find it. Keep water away from sockets and move anything that could be damaged."
      }
    ]
  },
  {
    "slug": "electrical",
    "name": "Electrical",
    "icon": "bolt",
    "key": "electrical",
    "photo": {
      "src": "/assets/images/electrical-banner.webp",
      "width": 1600,
      "height": 800,
      "position": "78% center"
    },
    "alt": "Electrician wiring a wall socket",
    "short": "Faults, sockets, lighting, chandeliers and rewiring.",
    "meta": "Electrical services in Dubai: short circuits, sockets, switches, lighting, ceiling fans and rewiring for homes and offices. Price agreed before work.",
    "title": "Electrician in Dubai: Repairs, Sockets & Lighting — Fixura",
    "hero": {
      "title": "Power and light,",
      "accent": "safely sorted.",
      "text": "Short circuits, sockets, lighting, chandeliers and rewiring for homes and offices in Dubai."
    },
    "quoteWord": "an electrical",
    "heading": [
      "Electrical jobs",
      "we handle."
    ],
    "highlights": [
      {
        "icon": "bolt",
        "title": "Faults traced",
        "text": "Tripping breakers made safe."
      },
      {
        "icon": "bulb",
        "title": "Lights & fans",
        "text": "Indoors, outdoors and in the garden."
      },
      {
        "icon": "quote",
        "title": "Price agreed first",
        "text": "Confirmed before any work starts."
      }
    ],
    "included": {
      "photos": [
        {
          "photo": "wiring",
          "alt": "Electrician working on a wall socket",
          "position": "90% center"
        },
        {
          "photo": "electrical",
          "alt": "Electrician fitting a globe pendant light",
          "position": "center 45%"
        }
      ],
      "heading": [
        "From one socket",
        "to full rewiring."
      ],
      "text": "From one flickering light to a room that needs new fittings, we check the installation and identify the work your space needs.",
      "points": [
        "Tripping breakers and short circuits traced and made safe.",
        "Circuits checked before new sockets or lights are added.",
        "Chandeliers assembled, hung and connected.",
        "Old or damaged wiring and circuits replaced.",
        "Price confirmed with you before any work starts."
      ]
    },
    "items": [
      {
        "id": "short-circuit",
        "name": "Short circuit",
        "icon": "bolt",
        "text": "Tripping breakers and short circuits traced and made safe."
      },
      {
        "id": "sockets",
        "name": "Sockets & switches",
        "icon": "socket",
        "text": "Sockets, switches and USB outlets replaced or added."
      },
      {
        "id": "lighting",
        "name": "Lighting & ceiling fans",
        "icon": "bulb",
        "text": "Indoor, outdoor and garden lighting, plus ceiling fans."
      },
      {
        "id": "chandelier",
        "name": "Chandelier installation",
        "icon": "chandelier",
        "text": "Chandeliers and statement lights assembled, hung and connected."
      },
      {
        "id": "rewiring",
        "name": "Electrical rewiring",
        "icon": "cable",
        "text": "Old or damaged wiring and circuits replaced."
      }
    ],
    "cta": {
      "photo": "bookElectrical",
      "alt": "Electrician on a ladder wiring a ceiling light",
      "heading": [
        "Power",
        "playing up?"
      ],
      "text": "Tell us what trips, flickers or needs fitting. We’ll confirm the price before any work starts."
    },
    "faq": [
      {
        "q": "My breaker keeps tripping. What should I do?",
        "a": "Repeated tripping usually points to a fault or an overloaded circuit. Leave that circuit off and tell us which appliances were running when it tripped."
      },
      {
        "q": "Do you repair AC units and appliances?",
        "a": "Yes, they have their own pages. See [AC services](/ac-services) and [Appliance repair](/appliance-repair)."
      },
      {
        "q": "Can you add new sockets or lights?",
        "a": "Yes. Tell us where you want them and we’ll check the circuit can take the extra load."
      },
      {
        "q": "How much will electrical work cost?",
        "a": "It depends on the fault, the number of fittings and access to the wiring. We’ll confirm the price with you before any work starts."
      },
      {
        "q": "I can smell burning from a socket. What should I do?",
        "a": "Don’t touch the socket. If you can do it safely, switch the power off at the main board and keep away. If you see smoke or fire, call Dubai Civil Defence on 997."
      }
    ]
  },
  {
    "slug": "appliance-repair",
    "name": "Appliance repair",
    "icon": "washer",
    "key": "appliance",
    "photo": {
      "src": "/assets/images/appliance-banner.webp",
      "width": 1774,
      "height": 887
    },
    "alt": "Technician in a white uniform repairing a washing machine",
    "short": "Washing machine and fridge repairs.",
    "meta": "Appliance repair in Dubai: washing machines that won’t spin, drain or start, and fridges or freezers that aren’t cooling. Book online or on WhatsApp.",
    "title": "Appliance Repair in Dubai: Washers & Fridges — Fixura",
    "hero": {
      "title": "Appliance down?",
      "accent": "Let’s get it working.",
      "text": "Washing machine and fridge repairs for homes in Dubai. Tell us the brand, the model and what’s wrong."
    },
    "quoteWord": "an appliance",
    "listLabel": "All appliance repairs",
    "heading": [
      "Appliances",
      "we repair."
    ],
    "highlights": [
      {
        "icon": "washer",
        "title": "Washing machines",
        "text": "Not spinning, draining or starting."
      },
      {
        "icon": "fridge",
        "title": "Fridges & freezers",
        "text": "Not cooling, leaking or noisy."
      },
      {
        "icon": "quote",
        "title": "Parts agreed first",
        "text": "Price confirmed before we order."
      }
    ],
    "included": {
      "photos": [
        {
          "photo": "applianceBanner",
          "alt": "Technician in a white uniform repairing a washing machine",
          "position": "72% center"
        },
        {
          "photo": "oldKitchen",
          "alt": "Kitchen with a built-in oven and timber cupboards",
          "position": "14% center"
        }
      ],
      "heading": [
        "Repair it",
        "or replace it?"
      ],
      "text": "We tell you what’s wrong and what the repair involves, so you can decide whether the appliance is worth keeping.",
      "points": [
        "Brand and model checked before we arrange a visit.",
        "Washing machines that won’t spin, drain, fill or start.",
        "Fridges and freezers that aren’t cooling or are leaking.",
        "Parts and price confirmed with you before ordering."
      ]
    },
    "items": [
      {
        "id": "washing-machine",
        "name": "Washing machine repair",
        "icon": "washer",
        "text": "Washing machines that won’t spin, drain, fill or start, or that leak or make a loud noise."
      },
      {
        "id": "fridge",
        "name": "Fridge & freezer repair",
        "icon": "fridge",
        "text": "Fridges and freezers that aren’t cooling, are leaking water or have become noisy."
      }
    ],
    "cta": {
      "photo": "bookKitchen",
      "alt": "Kitchen with built-in ovens, walnut cabinets and a marble island",
      "heading": [
        "Machine",
        "stopped working?"
      ],
      "text": "Send us the brand, the model and what’s wrong. We’ll confirm the price before any work starts."
    },
    "faq": [
      {
        "q": "Which brands do you repair?",
        "a": "Tell us the brand and model in your request. We’ll let you know if we can help before we arrange a visit."
      },
      {
        "q": "My washing machine won’t drain. What should I do?",
        "a": "Switch it off and unplug it. Don’t force the door open. Tell us what happened during the last wash."
      },
      {
        "q": "Is it worth repairing an old appliance?",
        "a": "We’ll tell you what’s wrong and what the repair involves, so you can decide whether to repair or replace it."
      },
      {
        "q": "Do you supply appliance parts?",
        "a": "If a part needs replacing, we’ll confirm the part and the price with you before ordering it."
      },
      {
        "q": "How much will a repair cost?",
        "a": "It depends on the fault and the price of any part. We’ll confirm both with you before we order parts or start work."
      }
    ]
  },
  {
    "slug": "painting",
    "name": "Painting",
    "icon": "roller",
    "key": "painting",
    "photo": {
      "src": "/assets/images/painting-banner.webp",
      "width": 1600,
      "height": 782,
      "position": "76% center"
    },
    "alt": "Painter rolling orange paint onto the outside wall of a modern villa",
    "short": "Interior, exterior, wallpaper and drywall repair.",
    "meta": "Interior and exterior painting, wallpaper, end of tenancy and drywall repair for villas, apartments and offices in Dubai. Price confirmed first.",
    "title": "Painting Services in Dubai: Interior & Exterior — Fixura",
    "hero": {
      "title": "Fresh paint,",
      "accent": "clean finish.",
      "text": "Interior and exterior painting, wallpaper and drywall repair for villas, apartments and offices across Dubai."
    },
    "quoteWord": "a painting",
    "heading": [
      "Painting jobs",
      "we cover."
    ],
    "highlights": [
      {
        "icon": "roller",
        "title": "Inside & outside",
        "text": "Rooms, facades and boundary walls."
      },
      {
        "icon": "clock",
        "title": "Planned around you",
        "text": "Building hours and opening hours."
      },
      {
        "icon": "quote",
        "title": "Price agreed first",
        "text": "Confirmed before any work starts."
      }
    ],
    "included": {
      "photos": [
        {
          "photo": "painting",
          "alt": "Painter rolling orange paint onto the outside of a villa",
          "position": "90% center"
        },
        {
          "photo": "renovation",
          "alt": "Worker preparing a wall with plaster",
          "position": "78% center"
        }
      ],
      "heading": [
        "Good preparation,",
        "clean edges."
      ],
      "text": "Share the number of rooms, their rough sizes and the colours you have in mind. We’ll confirm how furniture and floors will be protected before work starts.",
      "points": [
        "Walls, ceilings, doors and trims prepared and masked.",
        "Cracks, holes and damaged gypsum board repaired first.",
        "Exterior-grade paint for villa walls and facades.",
        "Offices and shops painted around your opening hours.",
        "Clean-up when the painting is finished."
      ]
    },
    "items": [
      {
        "id": "interior",
        "name": "Interior painting",
        "icon": "roller",
        "text": "Walls, ceilings, doors and trims, with careful preparation, masking and clean-up."
      },
      {
        "id": "exterior",
        "name": "Exterior painting",
        "icon": "exterior",
        "text": "Villa walls, boundary walls and facades painted with exterior-grade paint."
      },
      {
        "id": "villa-apartment",
        "name": "Villa & apartment painting",
        "icon": "homes",
        "text": "Room by room or the whole home, planned around your building’s or community’s working hours."
      },
      {
        "id": "end-tenancy",
        "name": "End of tenancy painting",
        "icon": "key",
        "text": "Return an apartment or villa to its original colours before you hand back the keys."
      },
      {
        "id": "drywall-repair",
        "name": "Drywall repair",
        "icon": "crack",
        "text": "Cracks, holes and damaged gypsum board repaired and made ready for paint."
      },
      {
        "id": "wallpaper",
        "name": "Wallpaper",
        "icon": "wallpaper",
        "text": "Wallpaper installation and removal, including wall preparation."
      },
      {
        "id": "office",
        "name": "Office painting",
        "icon": "office",
        "text": "Offices and shops painted around your opening hours."
      },
      {
        "id": "kids-room",
        "name": "Kids room painting",
        "icon": "balloon",
        "text": "Bright colours and feature walls for children’s rooms. Ask about low-odour paint."
      }
    ],
    "cta": {
      "photo": "bookPainting",
      "alt": "Painter rolling fresh paint onto a hallway wall",
      "heading": [
        "Ready for a",
        "fresh coat?"
      ],
      "text": "Tell us how many rooms you want painted and their rough sizes. We’ll confirm the price before any work starts."
    },
    "faq": [
      {
        "q": "Do you supply the paint?",
        "a": "Tell us whether you already have paint or want us to supply it, plus the brand and colour if you know them. We’ll include it in the quote."
      },
      {
        "q": "Do I need to move my furniture?",
        "a": "Tell us what’s in each room when you request a quote. We’ll confirm how furniture and floors will be protected before work starts."
      },
      {
        "q": "How do I get an accurate quote?",
        "a": "Share the number of rooms and their rough sizes. You can attach photos to your message before you send it. We’ll let you know if a site visit is needed."
      },
      {
        "q": "How long does painting take?",
        "a": "It depends on the number of rooms, the state of the walls and how many coats they need. We’ll confirm the timing with your quote."
      }
    ]
  },
  {
    "slug": "carpentry",
    "name": "Carpentry",
    "icon": "saw",
    "key": "carpentry",
    "photo": {
      "src": "/assets/images/carpentry-banner.webp",
      "width": 1600,
      "height": 800,
      "position": "72% center"
    },
    "alt": "Carpenter at work on a timber piece",
    "short": "Furniture, doors, parquet, stairs and mouldings.",
    "meta": "Carpentry in Dubai: custom furniture, door repair, partitions, parquet flooring, wood stairs and wall panelling. Tell us the job and get a price first.",
    "title": "Carpentry in Dubai: Furniture, Doors & Partitions — Fixura",
    "hero": {
      "title": "Woodwork,",
      "accent": "made to measure.",
      "text": "Custom furniture, doors, parquet floors, stairs, partitions and mouldings, built new or repaired."
    },
    "quoteWord": "a carpentry",
    "heading": [
      "Carpentry jobs",
      "we craft."
    ],
    "highlights": [
      {
        "icon": "saw",
        "title": "Made to measure",
        "text": "Furniture built for your space."
      },
      {
        "icon": "door",
        "title": "Repairs too",
        "text": "Doors, stairs and wooden floors."
      },
      {
        "icon": "quote",
        "title": "Price agreed first",
        "text": "Confirmed before any work starts."
      }
    ],
    "included": {
      "photos": [
        {
          "photo": "carpentry",
          "alt": "Carpenter assembling a desk in an office",
          "position": "66% center"
        },
        {
          "photo": "joinery",
          "alt": "Fitting the hinge of a cabinet door",
          "position": "center 45%"
        }
      ],
      "heading": [
        "Built to fit,",
        "or brought back."
      ],
      "text": "Share a sketch or measurements and the finish you want. We’ll suggest materials and confirm what’s possible before quoting.",
      "points": [
        "Custom furniture made to measure.",
        "Sticking, sagging or broken doors, hinges and locks fixed.",
        "Parquet and laminate floors installed, sanded or repaired.",
        "Partitions and wall panelling for homes, offices and shops.",
        "Skirting, cornices and architraves fitted."
      ]
    },
    "items": [
      {
        "id": "furniture",
        "name": "Furniture",
        "icon": "chair",
        "text": "Custom furniture made to measure, plus repairs to the pieces you already own."
      },
      {
        "id": "door-repair",
        "name": "Door repair",
        "icon": "door",
        "text": "Sticking, sagging or broken doors, hinges, handles and locks fixed."
      },
      {
        "id": "parquet-flooring",
        "name": "Parquet flooring",
        "icon": "parquet",
        "text": "Parquet and laminate floors installed, sanded, polished or repaired."
      },
      {
        "id": "wood-stairs",
        "name": "Wood stairs",
        "icon": "stairs",
        "text": "Wooden staircases, treads and handrails built or restored."
      },
      {
        "id": "partition-making",
        "name": "Partition making",
        "icon": "partition",
        "text": "Timber partitions to divide rooms, offices and shops."
      },
      {
        "id": "installing-walls",
        "name": "Wall installation",
        "icon": "panel",
        "text": "Timber-framed walls and decorative wall panelling."
      },
      {
        "id": "moulding",
        "name": "Moulding",
        "icon": "moulding",
        "text": "Skirting, cornices, architraves and decorative mouldings fitted."
      }
    ],
    "cta": {
      "photo": "bookCarpentry",
      "alt": "Carpenter fitting a walnut cabinet door with a drill",
      "heading": [
        "Something to",
        "build or fix?"
      ],
      "text": "Send us a photo, a sketch or the measurements. We’ll confirm the price before any work starts."
    },
    "faq": [
      {
        "q": "Can you make furniture to my design?",
        "a": "Share a sketch or measurements, and attach a photo to your message if you have one. We’ll suggest materials and confirm what’s possible before quoting."
      },
      {
        "q": "Do you repair as well as build?",
        "a": "Yes. Doors, cabinets, stairs and wooden floors can often be repaired instead of replaced."
      },
      {
        "q": "How do I get a quote?",
        "a": "Send the measurements and the finish you want. Photos of the space help, so attach them to your message before you send it."
      },
      {
        "q": "How long does custom joinery take?",
        "a": "It depends on the design, the materials and the finish. We’ll confirm the timing with your quote, before work starts."
      }
    ]
  },
  {
    "slug": "renovation",
    "name": "Renovation",
    "icon": "house",
    "key": "renovation",
    "photo": {
      "src": "/assets/images/renovation-banner.webp",
      "width": 1600,
      "height": 800,
      "position": "63% center"
    },
    "alt": "Plasterer smoothing a new wall during a renovation",
    "short": "Villas, kitchens, bathrooms, ceilings and office fit-outs.",
    "meta": "Renovation in Dubai: villas, kitchens, bathrooms, ceilings, tiling, roofing, garages and office fit-outs. Send your plans and we confirm scope and price.",
    "title": "Renovation in Dubai: Villas, Kitchens & Bathrooms — Fixura",
    "hero": {
      "title": "New life for",
      "accent": "your space.",
      "text": "Villas, kitchens, bathrooms, ceilings, tiling and office fit-outs across Dubai."
    },
    "quoteWord": "a renovation",
    "heading": [
      "Renovation work",
      "we build."
    ],
    "second": "projects",
    "highlights": [
      {
        "icon": "house",
        "title": "Homes & offices",
        "text": "One room or the whole space."
      },
      {
        "icon": "calendar",
        "title": "Planned in stages",
        "text": "Room by room where possible."
      },
      {
        "icon": "quote",
        "title": "Scope in writing",
        "text": "With materials and timeline."
      }
    ],
    "included": {
      "photos": [
        {
          "photo": "renovation",
          "alt": "Worker plastering a wall during a renovation",
          "position": "78% center"
        },
        {
          "photo": "villa",
          "alt": "Modern villa beside a pool at dusk",
          "position": "80% center"
        }
      ],
      "heading": [
        "One plan,",
        "start to finish."
      ],
      "text": "After a site visit we confirm the scope, materials and timeline in writing. You decide whether to go ahead.",
      "points": [
        "Layouts, finishes and lighting planned with you.",
        "Plumbing and electrical work coordinated with the build.",
        "Help preparing building or community approvals.",
        "Room-by-room work, so you can often stay at home.",
        "Cabinets, tiling, ceilings and waterproofing."
      ]
    },
    "items": [
      {
        "id": "villa",
        "name": "Villa renovation",
        "icon": "house",
        "text": "Refresh a villa room by room or plan a complete refurbishment, inside and out."
      },
      {
        "id": "kitchen",
        "name": "Kitchen renovation",
        "icon": "kitchen",
        "text": "Cabinets, worktops, splashbacks and appliances fitted to a new layout."
      },
      {
        "id": "bathroom",
        "name": "Bathroom renovation",
        "icon": "shower",
        "text": "New layouts, tiling, fixtures and waterproofing."
      },
      {
        "id": "office-fit-out",
        "name": "Office fit-out",
        "icon": "layout",
        "text": "From bare shell to a working office: partitions, ceilings, power and finishes."
      },
      {
        "id": "office",
        "name": "Office renovation",
        "icon": "office",
        "text": "Refresh an existing office with new finishes, lighting and layout."
      },
      {
        "id": "ceiling",
        "name": "Ceiling works",
        "icon": "ceiling",
        "text": "Gypsum false ceilings, cove lighting and ceiling repairs."
      },
      {
        "id": "tile-fixing",
        "name": "Tile fixing",
        "icon": "tiles",
        "text": "Floor and wall tiles laid, replaced or regrouted."
      },
      {
        "id": "roofing",
        "name": "Roofing",
        "icon": "roof",
        "text": "Roof repairs, waterproofing and insulation."
      },
      {
        "id": "garage",
        "name": "Garage",
        "icon": "garage",
        "text": "Turn a garage into storage, a gym or a workshop, or refresh its floor and lighting."
      }
    ],
    "cta": {
      "photo": "bookVilla",
      "alt": "Modern villa with a pool and palm trees at sunset",
      "heading": [
        "Planning",
        "a new look?"
      ],
      "text": "Tell us about the space and what you want to change. We’ll confirm the scope, materials and timeline in writing."
    },
    "faq": [
      {
        "q": "How do renovation and fit-out differ?",
        "a": "Renovation changes an existing space, such as replacing kitchen cabinets or updating a bathroom. Fit-out turns a bare or partly finished space into a usable home, office or shop."
      },
      {
        "q": "Do I need building or community approval?",
        "a": "Many Dubai buildings and communities require approval before renovation work. Tell us your building or community and we’ll help you prepare what’s needed."
      },
      {
        "q": "Can I live in my home during the renovation?",
        "a": "Often, yes. We can plan the work room by room so you keep a working kitchen or bathroom where possible."
      },
      {
        "q": "How is the price worked out?",
        "a": "After a site visit we confirm the scope, materials and timeline in writing. You decide whether to go ahead."
      },
      {
        "q": "How long does a renovation take?",
        "a": "It depends on the size of the project, the materials and any approvals your building needs. We’ll put the timeline in writing before work starts."
      }
    ]
  },
  {
    "slug": "cleaning",
    "name": "Cleaning",
    "icon": "sparkle",
    "key": "cleaning",
    "photo": {
      "src": "/assets/images/cleaning-banner.webp",
      "width": 1600,
      "height": 800,
      "position": "76% center"
    },
    "alt": "Cleaner washing large windows in a bright home",
    "short": "Home, office, deep, move-in/out and sofa cleaning.",
    "meta": "Cleaning in Dubai: house, office, deep, move-in/out, window, floor, party, sofa and carpet cleaning. Tell us the size and book online or on WhatsApp.",
    "title": "Cleaning Services in Dubai: Home, Deep & Move-out — Fixura",
    "hero": {
      "title": "A spotless home,",
      "accent": "without the effort.",
      "text": "House, office, deep and move-in/out cleaning, plus sofa, carpet and window cleaning across Dubai."
    },
    "quoteWord": "a cleaning",
    "heading": [
      "Cleaning jobs",
      "we do."
    ],
    "highlights": [
      {
        "icon": "sparkle",
        "title": "One-off or regular",
        "text": "Weekly, or when you need it."
      },
      {
        "icon": "homes",
        "title": "Homes & offices",
        "text": "Apartments, villas and shops."
      },
      {
        "icon": "quote",
        "title": "Price agreed first",
        "text": "Confirmed before any work starts."
      }
    ],
    "included": {
      "photos": [
        {
          "photo": "cleaning",
          "alt": "Cleaner washing tall windows in a living room",
          "position": "82% center"
        },
        {
          "photo": "kitchen",
          "alt": "Clean kitchen with a marble island",
          "position": "55% center"
        }
      ],
      "heading": [
        "Clean rooms,",
        "clear plan."
      ],
      "text": "Tell us the rooms, the date and any surfaces that need special care. We confirm what’s included before the team arrives.",
      "points": [
        "What’s included, the time and the price confirmed first.",
        "Products and equipment brought if you ask for them.",
        "Care for surfaces such as marble and wood.",
        "Window glass, frames and tracks cleaned inside and out.",
        "A walk-through with the team at the end."
      ]
    },
    "items": [
      {
        "id": "house",
        "name": "House cleaning",
        "icon": "house",
        "text": "Regular or one-off cleaning for apartments and villas."
      },
      {
        "id": "deep",
        "name": "Deep cleaning",
        "icon": "sparkle",
        "text": "Top-to-bottom cleaning of kitchens, bathrooms and hard-to-reach areas."
      },
      {
        "id": "move-in-out",
        "name": "Move-in / move-out cleaning",
        "icon": "key",
        "text": "A thorough clean of an empty home before you move in or hand it back."
      },
      {
        "id": "office",
        "name": "Office cleaning",
        "icon": "office",
        "text": "Daily, weekly or one-off cleaning for offices and shops."
      },
      {
        "id": "sofa-carpet",
        "name": "Sofa & carpet cleaning",
        "icon": "sofa",
        "text": "Shampoo and stain treatment for sofas, rugs and carpets."
      },
      {
        "id": "window",
        "name": "Window cleaning",
        "icon": "window",
        "text": "Glass, frames and tracks cleaned inside and out."
      },
      {
        "id": "floor",
        "name": "Floor cleaning",
        "icon": "floor",
        "text": "Deep cleaning for tile, marble, wood and vinyl floors."
      },
      {
        "id": "party",
        "name": "Before / after party cleaning",
        "icon": "party",
        "text": "Get your home ready for guests and back in order afterwards."
      }
    ],
    "process": {
      "heading": [
        "From booking",
        "to clean."
      ],
      "steps": [
        {
          "icon": "quote",
          "title": "Tell us what to clean",
          "text": "Choose the type of clean and tell us your area, property type, the number of rooms and bathrooms, and the date you’d like."
        },
        {
          "icon": "calendar",
          "title": "Confirm the details",
          "text": "We confirm what’s included, who brings the products and equipment, the time and the price."
        },
        {
          "icon": "done",
          "title": "Check the result",
          "text": "When the clean is finished, walk through with the team and point out anything that needs another look."
        }
      ]
    },
    "cta": {
      "photo": "bookCleaning",
      "alt": "Two cleaners vacuuming a rug and wiping tall windows",
      "heading": [
        "Need it",
        "spotless?"
      ],
      "text": "Tell us the size of your home or office and the date you need. We’ll confirm the price before any work starts."
    },
    "faq": [
      {
        "q": "Do I need to provide cleaning products?",
        "a": "Tell us in your request whether you’d like us to bring products and equipment. Mention any surfaces that need special care, such as marble or wood."
      },
      {
        "q": "Can I book a regular clean?",
        "a": "Yes. Say how often you’d like a clean, for example weekly, and which days suit you."
      },
      {
        "q": "What should I include in a cleaning request?",
        "a": "Your area, property type, the number of rooms and bathrooms, and the date you need. For deep and move-out cleaning, attach a few photos to your message."
      },
      {
        "q": "How much does cleaning cost?",
        "a": "It depends on the size of the property, the type of clean and how often you need it. We’ll confirm the price before the visit."
      }
    ]
  },
  {
    "slug": "moving",
    "name": "Moving",
    "icon": "truck",
    "key": "moving",
    "photo": {
      "src": "/assets/images/moving-banner.webp",
      "width": 1774,
      "height": 887,
      "position": "68% center"
    },
    "alt": "Two movers carrying an armchair into a home",
    "short": "Packing, moving, furniture assembly and disposal.",
    "meta": "Movers in Dubai: home and office moving, relocation, packing, loading, furniture disassembly and disposal. Tell us the job and we confirm the price.",
    "title": "Moving Services in Dubai: Home & Office Relocation — Fixura",
    "hero": {
      "title": "Moving home,",
      "accent": "made easy.",
      "text": "Packing, loading, moving and unpacking for homes and offices, plus furniture assembly and disposal."
    },
    "quoteWord": "a moving",
    "heading": [
      "Moving jobs",
      "we handle."
    ],
    "highlights": [
      {
        "icon": "boxopen",
        "title": "Packing & unpacking",
        "text": "Boxes packed, labelled and emptied."
      },
      {
        "icon": "truck",
        "title": "Homes & offices",
        "text": "From studios to large family homes."
      },
      {
        "icon": "quote",
        "title": "Price before the day",
        "text": "Time and price agreed first."
      }
    ],
    "included": {
      "photos": [
        {
          "photo": "moving",
          "alt": "Movers carrying a wrapped armchair out of a villa",
          "position": "66% center"
        },
        {
          "photo": "shell",
          "alt": "Empty office space ready to move into",
          "position": "20% center"
        }
      ],
      "heading": [
        "Packed, moved",
        "and put back."
      ],
      "text": "Share where you’re moving from and to, your date and any large or fragile items. We plan the move around them.",
      "points": [
        "Fragile items and boxes packed and labelled.",
        "Beds, wardrobes and tables taken apart and put back together.",
        "Office moves planned around your business hours.",
        "Boxes unpacked and packing waste removed.",
        "Unwanted furniture taken away if you ask."
      ]
    },
    "items": [
      {
        "id": "residential",
        "name": "Residential moving",
        "icon": "house",
        "text": "Apartment and villa moves and relocations, from studios to large family homes."
      },
      {
        "id": "commercial",
        "name": "Commercial moving",
        "icon": "office",
        "text": "Office and shop moves and relocations, planned around your business hours."
      },
      {
        "id": "packing",
        "name": "Packing",
        "icon": "cube",
        "text": "Furniture, fragile items and boxes packed and labelled."
      },
      {
        "id": "unpacking",
        "name": "Unpacking",
        "icon": "boxopen",
        "text": "Boxes unpacked, items put away and packing waste removed."
      },
      {
        "id": "furniture-disassembly",
        "name": "Furniture disassembly",
        "icon": "tool",
        "text": "Beds, wardrobes and tables taken apart and put back together at your new place."
      },
      {
        "id": "loading",
        "name": "Loading & unloading",
        "icon": "dolly",
        "text": "Trucks and storage units loaded and unloaded."
      },
      {
        "id": "disposal",
        "name": "Disposal",
        "icon": "trash",
        "text": "Unwanted furniture and household items taken away."
      }
    ],
    "process": {
      "heading": [
        "From planning",
        "to moving day."
      ],
      "steps": [
        {
          "icon": "quote",
          "title": "Tell us about the move",
          "text": "Share where you’re moving from and to, the date, the number of rooms and any large or fragile items."
        },
        {
          "icon": "calendar",
          "title": "Plan the move",
          "text": "We confirm what we’ll pack, move and assemble, plus the time and the price, before moving day."
        },
        {
          "icon": "done",
          "title": "Moving day",
          "text": "We pack, load, move and unload, then put furniture back together if you asked us to."
        }
      ]
    },
    "cta": {
      "photo": "bookMoving",
      "alt": "Two movers carrying a wrapped sofa to a truck",
      "heading": [
        "Got a",
        "moving date?"
      ],
      "text": "Send us the date, both areas and the number of rooms. We’ll agree on the time and price before the day."
    },
    "faq": [
      {
        "q": "How far ahead should I book?",
        "a": "As early as you can, especially for the end of the month when many leases end. Include your moving date in the request."
      },
      {
        "q": "Can you pack everything for me?",
        "a": "Yes. Choose packing in your request and tell us roughly how many rooms you’re moving."
      },
      {
        "q": "Do you take away old furniture?",
        "a": "Yes. Ask for disposal and list the items you no longer need."
      },
      {
        "q": "How much does moving cost?",
        "a": "It depends on how much you’re moving, the distance, and access such as lifts and parking at both ends. We’ll agree on the price with you before the day."
      },
      {
        "q": "Do I need a permit from my building?",
        "a": "Many Dubai buildings and communities ask for a move permit or a lift booking. Check with the building management early, then tell us the time slot they give you."
      }
    ]
  },
  {
    "slug": "cctv",
    "name": "CCTV & security",
    "icon": "camera",
    "key": "security",
    "photo": {
      "src": "/assets/images/cctv-banner.webp",
      "width": 1672,
      "height": 941,
      "fit": "below-nav"
    },
    "alt": "Two technicians fitting CCTV cameras on a building",
    "short": "Camera installation, upgrades and maintenance.",
    "meta": "CCTV installation in Dubai: cameras, upgrades, maintenance and mobile viewing for villas, apartments, shops and offices. Plan your cameras online.",
    "title": "CCTV Installation in Dubai: Cameras & Viewing — Fixura",
    "hero": {
      "title": "A clear view",
      "accent": "of home.",
      "text": "CCTV installation for villas, apartments, shops and offices in Dubai. We can also upgrade, maintain or connect your existing system to your phone."
    },
    "quoteWord": "a CCTV",
    "heading": [
      "CCTV jobs",
      "we install."
    ],
    "second": "call",
    "highlights": [
      {
        "icon": "camera",
        "title": "Indoor & outdoor",
        "text": "Cameras for homes and businesses."
      },
      {
        "icon": "moon",
        "title": "Night vision options",
        "text": "With outdoor-rated cameras."
      },
      {
        "icon": "mobile",
        "title": "Live view on your phone",
        "text": "Set up before we leave."
      }
    ],
    "included": {
      "photos": [
        {
          "photo": "cctv",
          "alt": "Technician fitting a CCTV camera to an outside wall",
          "position": "92% center"
        },
        {
          "photo": "security",
          "alt": "Dome camera fitted under the timber roof of a villa",
          "position": "46% center"
        }
      ],
      "heading": [
        "More than",
        "a camera on a wall."
      ],
      "text": "A useful system starts with the right positions and ends with you knowing how to find a recording.",
      "points": [
        "Camera positions planned with you, including blind spots and privacy.",
        "Cable routes agreed first and kept as discreet as the building allows.",
        "Equipment you already own checked for compatibility.",
        "Live video and playback set up on your phone before we leave.",
        "Lenses, recording and storage checked during maintenance."
      ]
    },
    "items": [
      {
        "id": "new-installation",
        "name": "New installation",
        "icon": "camera",
        "text": "Site visit, camera selection, mounting and tidy cabling."
      },
      {
        "id": "upgrades",
        "name": "System upgrades",
        "icon": "upgrade",
        "text": "New cameras or recorders, checked for compatibility with what you already have."
      },
      {
        "id": "maintenance",
        "name": "CCTV maintenance",
        "icon": "tool",
        "text": "Lens cleaning, recording and storage checks, and settings updates."
      },
      {
        "id": "mobile-viewing",
        "name": "Mobile viewing",
        "icon": "mobile",
        "text": "Watch live video and playback on your phone."
      }
    ],
    "process": {
      "heading": [
        "From site visit",
        "to live view."
      ],
      "steps": [
        {
          "icon": "place",
          "title": "Check the site",
          "text": "We look at entrances, lighting, cable routes and any equipment you want to keep."
        },
        {
          "icon": "quote",
          "title": "Agree on the plan",
          "text": "We confirm camera positions, recording, permissions and the price with you."
        },
        {
          "icon": "mobile",
          "title": "Install and test",
          "text": "We mount and connect the cameras, then check live video and playback with you."
        }
      ]
    },
    "cta": {
      "photo": "bookCctv",
      "alt": "Technician fitting a dome camera under a villa roof",
      "heading": [
        "Ready to plan",
        "your cameras?"
      ],
      "text": "Tell us the type of property and the areas you want to cover. We’ll confirm the price before any work starts."
    },
    "faq": [
      {
        "q": "Do I need permission to install CCTV?",
        "a": "It depends on the property. Apartment buildings often need management approval, and many businesses in Dubai must meet the rules of the Security Industry Regulatory Agency (SIRA). Tell us your property type and we’ll discuss what applies before installation."
      },
      {
        "q": "How long are recordings kept?",
        "a": "That depends on the number of cameras, the video quality and the size of the storage. Tell us how many days you need so we can plan the recorder around it."
      },
      {
        "q": "Do the cameras need the internet?",
        "a": "A system with its own recorder can keep recording without the internet. You need a connection to watch from your phone when you’re away."
      },
      {
        "q": "Can you install CCTV in an existing property?",
        "a": "Yes. We can assess an existing setup or plan a new installation. Include your property type and any equipment you want to keep so we can check compatibility."
      },
      {
        "q": "Can I watch the cameras on my phone?",
        "a": "Yes. We set up mobile viewing and show you how to check live video and playback before we leave."
      },
      {
        "q": "Can you fix or upgrade my current system?",
        "a": "Often, yes. Tell us the recorder and camera brands if you know them. We’ll check what can be reused and what needs replacing."
      },
      {
        "q": "Do you offer maintenance?",
        "a": "Yes. We clean lenses, check recording, storage and connections, and update settings so the system keeps working."
      },
      {
        "q": "How much does CCTV installation cost?",
        "a": "It depends on the number and type of cameras, the recorder and the cabling. [Plan your cameras](/cctv#planner) and send us the list to start a quote."
      }
    ]
  }
];

/** Quote-form choices that aren't a category page. */
export const EXTRA_OPTIONS = [
  { value: 'repairs', name: 'Handyman repairs' },
  { value: 'other', name: 'Other / several jobs' },
];

export const MENU_LIMIT = 5;

export const categoryBySlug = (slug: string) => CATEGORIES.find((c) => c.slug === slug);
