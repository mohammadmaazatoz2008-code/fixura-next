// The service catalogue. Every service page, the Services menu, the footer, the home page
// "All services" strip, the quote form and the sitemap are built from this list.
// The quote-form value of a whole category is its `key`; for one service it is `key/id`.
// The first 5 items of each category show in the Services menu, then "View all".
// In FAQ answers, [text](/page) becomes a link.
import type { IconName } from '@/components/Icon';

export type ServiceItem = { id: string; name: string; icon: IconName; text: string; urgent?: boolean };
export type Step = { icon: IconName; title: string; text: string };
export type Faq = { q: string; a: string };
export type Photo = { src: string; width: number; height: number; position?: string; fit?: 'below-nav' };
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
  second?: 'projects' | 'planner';
  items: ServiceItem[];
  process?: { heading: [string, string]; steps: Step[] };
  faq: Faq[];
};

export const CATEGORIES: Category[] = [
  {
    "slug": "ac-services",
    "name": "AC services",
    "icon": "ac",
    "key": "cooling",
    "photo": {
      "src": "/assets/images/care.webp",
      "width": 1672,
      "height": 941,
      "position": "82% center"
    },
    "alt": "Technician checking the filter of a wall-mounted split AC unit",
    "short": "Servicing, repairs, cooling faults, leaks and duct cleaning.",
    "meta": "AC services in Dubai: split and ducted AC servicing, AC repair, cooling faults, water leaks and air duct cleaning for homes and offices.",
    "title": "AC Services & Repair in Dubai — Fixura",
    "hero": {
      "title": "AC not cooling?",
      "accent": "Let’s find out why.",
      "text": "Split and ducted AC servicing, repairs, cooling faults, water leaks and duct cleaning for homes and offices in Dubai."
    },
    "quoteWord": "an AC",
    "listLabel": "All AC services",
    "heading": [
      "What we",
      "service."
    ],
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
        "q": "What should I include in my request?",
        "a": "The number of units, which rooms they cool and what you’ve noticed, such as warm air, noise or water. A photo of the unit’s label helps."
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
    "meta": "Plumbing in Dubai: emergency repairs, water leaks, clogged drains, water heaters, pumps, tanks, bath tubs and sanitary fittings.",
    "hero": {
      "title": "Plumbing,",
      "accent": "sorted.",
      "text": "Leaks, blocked drains, water heaters, pumps and tanks. We trace the fault and check the water flow after the repair."
    },
    "quoteWord": "a plumbing",
    "heading": [
      "What we",
      "fix."
    ],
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
    "faq": [
      {
        "q": "What counts as an emergency?",
        "a": "Burst pipes, major leaks, no water, or an overflowing toilet or drain. Tick “This is urgent” in the quote form so we see it first."
      },
      {
        "q": "Can you find a hidden leak?",
        "a": "Tell us where you see water, stains or damp. We trace the source before repairing, so we fix the cause and not just the symptom."
      },
      {
        "q": "Can you fit a fixture I’ve already bought?",
        "a": "Usually, yes. Tell us the model, or attach a photo to your message, so we can confirm the fittings needed."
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
    "meta": "Electrical services in Dubai: short circuits, sockets and switches, lighting, ceiling fans, chandeliers and rewiring for homes and offices.",
    "hero": {
      "title": "Power and light,",
      "accent": "safely sorted.",
      "text": "Short circuits, sockets, lighting, chandeliers and rewiring for homes and offices in Dubai."
    },
    "quoteWord": "an electrical",
    "heading": [
      "What we",
      "wire."
    ],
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
      }
    ]
  },
  {
    "slug": "appliance-repair",
    "name": "Appliance repair",
    "icon": "washer",
    "key": "appliance",
    "photo": {
      "src": "/assets/images/kitchen.webp",
      "width": 1672,
      "height": 941,
      "position": "60% center"
    },
    "alt": "Modern kitchen with built-in appliances",
    "short": "Washing machine and fridge repairs.",
    "meta": "Appliance repair in Dubai: washing machines that won’t spin, drain or start, and fridges or freezers that aren’t cooling.",
    "title": "Washing Machine & Fridge Repair in Dubai — Fixura",
    "hero": {
      "title": "Appliance down?",
      "accent": "Let’s get it working.",
      "text": "Washing machine and fridge repairs for homes in Dubai. Tell us the brand, the model and what’s wrong."
    },
    "quoteWord": "an appliance",
    "listLabel": "All appliance repairs",
    "heading": [
      "What we",
      "repair."
    ],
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
        "q": "Do you bring the parts?",
        "a": "If a part needs replacing, we’ll confirm the part and the price with you before ordering it."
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
    "meta": "Interior and exterior painting, wallpaper, end of tenancy and drywall repair for villas, apartments and offices in Dubai.",
    "hero": {
      "title": "Fresh paint,",
      "accent": "clean finish.",
      "text": "Interior and exterior painting, wallpaper and drywall repair for villas, apartments and offices across Dubai."
    },
    "quoteWord": "a painting",
    "heading": [
      "What we",
      "paint."
    ],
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
    "meta": "Carpentry in Dubai: custom furniture, door repair, partitions, parquet flooring, wood stairs, wall panelling and mouldings.",
    "hero": {
      "title": "Woodwork,",
      "accent": "made to measure.",
      "text": "Custom furniture, doors, parquet floors, stairs, partitions and mouldings, built new or repaired."
    },
    "quoteWord": "a carpentry",
    "heading": [
      "What we",
      "craft."
    ],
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
    "meta": "Renovation in Dubai: villas, kitchens, bathrooms, ceilings, tiling, roofing, garages and office fit-outs.",
    "hero": {
      "title": "New life for",
      "accent": "your space.",
      "text": "Villas, kitchens, bathrooms, ceilings, tiling and office fit-outs across Dubai."
    },
    "quoteWord": "a renovation",
    "heading": [
      "What we",
      "build."
    ],
    "second": "projects",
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
    "meta": "Cleaning in Dubai: house, office, deep, move-in/out, window, floor, party, and sofa and carpet cleaning.",
    "hero": {
      "title": "A spotless home,",
      "accent": "without the effort.",
      "text": "House, office, deep and move-in/out cleaning, plus sofa, carpet and window cleaning across Dubai."
    },
    "quoteWord": "a cleaning",
    "heading": [
      "What we",
      "clean."
    ],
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
        "q": "What should I include in my request?",
        "a": "Your area, property type, the number of rooms and bathrooms, and the date you need. For deep and move-out cleaning, attach a few photos to your message."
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
    "meta": "Movers in Dubai: residential and commercial moving and relocation, packing, unpacking, loading, furniture disassembly and disposal.",
    "hero": {
      "title": "Moving home,",
      "accent": "made easy.",
      "text": "Packing, loading, moving and unpacking for homes and offices, plus furniture assembly and disposal."
    },
    "quoteWord": "a moving",
    "heading": [
      "What we",
      "move."
    ],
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
    "meta": "CCTV installation, upgrades, maintenance and mobile viewing for villas, apartments, shops and offices in Dubai.",
    "title": "CCTV Installation & Security in Dubai — Fixura",
    "hero": {
      "title": "A clear view",
      "accent": "of home.",
      "text": "CCTV installation for villas, apartments, shops and offices in Dubai. We can also upgrade, maintain or connect your existing system to your phone."
    },
    "quoteWord": "a CCTV",
    "heading": [
      "What we",
      "install."
    ],
    "second": "planner",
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
