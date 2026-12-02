export type ServiceCategory = 'all' | 'residential' | 'commercial' | 'exterior';

export type ServiceId =
  | 'residential-windows'
  | 'commercial-storefronts'
  | 'gutter-clearing'
  | 'solar-panels'
  | 'fixtures-hard-water';

export interface ServiceItem {
  id: ServiceId;
  number: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  summary: string;
  deliverables: string[];
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  baseRate: number;
  unitLabel: string;
}

export interface ServiceAreaInfo {
  id: string;
  name: string;
  regionLabel: string;
  scheduleCadence: string;
  neighborhoods: string[];
  description: string;
}

export interface CustomerTestimonial {
  quote: string;
  author: string;
  roleOrProperty: string;
  location: string;
  outcome: string;
}

export const BUSINESS_CONTACT = {
  brandName: "Eric's Squeegee Clean",
  owner: 'Eric Rodgers & Family',
  phoneDisplay: '(940) 456-4920',
  phoneHref: 'tel:+19404564920',
  email: 'ericrodgers156@gmail.com',
  emailHref: 'mailto:ericrodgers156@gmail.com',
  baseCity: 'Graham, Texas',
  website: 'ericswindowcleaningtx.com',
};

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_lakefront_glass_1796202983787.jpg',
  alt: 'Modern limestone lakefront home overlooking Possum Kingdom Lake with spotless floor-to-ceiling windows',
};

export const PURE_WATER_MEDIA = {
  src: '/src/assets/images/method_pure_water_pole_1796202986862.jpg',
  alt: 'Technician using a carbon-fiber water-fed pole to rinse second-story Texas home windows from ground level',
};

export const HERO_SPECS = [
  {
    value: '8+ Years',
    label: 'Hands-on window care craft',
  },
  {
    value: 'Up to 4 Stories',
    label: 'Ground-fed carbon pole reach',
  },
  {
    value: '100% RO/DI',
    label: 'Chemical-free pure water rinse',
  },
  {
    value: 'Graham & PK Lake',
    label: 'Family-owned North Texas crew',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'residential-windows',
    number: '01',
    title: 'Residential & Lakefront Windows',
    category: 'residential',
    categoryLabel: 'Residential · Interior & Exterior',
    summary:
      'Complete inside-and-out glass detailing for single-story ranch homes and multi-level Possum Kingdom Lake estates, including screens, tracks, and sill wipe-downs.',
    deliverables: [
      'Interior hand-squeegee finish with shoe covers and drop cloths',
      'Exterior pure-water rinse up to 4 stories without heavy ladders',
      'Screen washing, track vacuuming, and frame detailing',
    ],
    featured: true,
    image: '/src/assets/images/service_residential_squeegee_1796202985029.jpg',
    imageAlt: 'Professional stainless steel squeegee gliding cleanly across a sunlit residential window',
    baseRate: 195,
    unitLabel: 'Typical 15–25 pane home from $195',
  },
  {
    id: 'commercial-storefronts',
    number: '02',
    title: 'Commercial & Storefront Glass',
    category: 'commercial',
    categoryLabel: 'Commercial · Recurring Plans',
    summary:
      'Scheduled early-morning glass care for downtown Graham squares, medical offices, banks, restaurants, and retail entrances that rely on spotless curb appeal.',
    deliverables: [
      'Weekly, bi-weekly, or monthly maintenance routes',
      'Fingerprint, sticker residue, and door glass sanitization',
      'Consistent arrival before opening hours with zero disruption',
    ],
    image: '/src/assets/images/service_commercial_storefront_1796202985562.jpg',
    imageAlt: 'Brick downtown storefront with freshly cleaned gleaming floor-to-ceiling display windows',
    baseRate: 75,
    unitLabel: 'Storefront route plans from $75/visit',
  },
  {
    id: 'gutter-clearing',
    number: '03',
    title: 'Gutter Clearing & Downspout Flush',
    category: 'exterior',
    categoryLabel: 'Exterior Maintenance · Seasonal',
    summary:
      'Thorough hand removal of oak leaves, twigs, and roof grit paired with downspout flushing so Texas downpours drain cleanly away from your foundation.',
    deliverables: [
      'Full debris bagging and clean patio/walkway sweep-up',
      'Downspout flow verification and elbow clearing',
      'Visual check for loose hangers or fascia wear',
    ],
    image: '/src/assets/images/service_solar_gutter_1796202987492.jpg',
    imageAlt: 'Spotless rooftop solar panels and clean seamless rain gutters on a sunlit Texas residence',
    baseRate: 145,
    unitLabel: 'Standard perimeter clearing from $145',
  },
  {
    id: 'solar-panels',
    number: '04',
    title: 'Solar Panel Washing',
    category: 'exterior',
    categoryLabel: 'Exterior Maintenance · Pure DI Water',
    summary:
      'Soft-bristle pure deionized water washing clears North Texas dust, pollen, and bird droppings without harsh soaps that void panel manufacturer warranties.',
    deliverables: [
      'Zero-mineral RO/DI rinse leaves no chalky residue',
      'Soft nylon brush agitation safe for tempered glass coatings',
      'Restores light transmission for peak daytime kWh output',
    ],
    baseRate: 160,
    unitLabel: 'Residential arrays from $160',
  },
  {
    id: 'fixtures-hard-water',
    number: '05',
    title: 'Exterior Fixtures & Mineral Spot Care',
    category: 'residential',
    categoryLabel: 'Specialty Glass · Add-On Detail',
    summary:
      'Precision detailing for outdoor coach lanterns, high transom glass, skylights, and sprinkler hard-water deposits that standard sprays leave behind.',
    deliverables: [
      'Coach lights, entry lanterns, and glass patio railings',
      'Skylight and sunroom overhead panel washing',
      'Targeted mineral haze treatment on lower-level glass',
    ],
    baseRate: 65,
    unitLabel: 'Bundled add-on starting at $65',
  },
];

export const CLEANING_METHODS = [
  {
    step: 'Method 01',
    title: 'Pure-Water RO/DI System',
    subtitle: 'Safe 4-story reach from solid ground',
    description:
      'Multi-stage reverse osmosis and deionization strips tap water down to 000 PPM dissolved solids. Fed through lightweight carbon-fiber poles, pure water agitates dirt off glass, frames, and sills and evaporates completely clear without soap film.',
    highlights: [
      'Zero harsh chemicals around landscaping, lake water, or pets',
      'Reaches second, third, and fourth-story lakefront glass safely',
      'Dries crystal-clear in direct Texas sunlight with zero streaks',
    ],
  },
  {
    step: 'Method 02',
    title: 'Traditional Hand-Squeegee Craft',
    subtitle: 'Precision interior & storefront detailing',
    description:
      'Inside your home or at street-level storefronts, we scrub panes with eco-friendly, pet- and plant-safe Maykker EcoKrush solution, pull every edge crisp with professional rubber blades, and towel-detail every sill.',
    highlights: [
      'Plant-safe, biodegradable solution safe for indoor woodwork',
      'Surgical microfiber detailing along window corners and tracks',
      'Protective floor runners and shoe covers worn on every interior job',
    ],
  },
];

export const SERVICE_AREAS: ServiceAreaInfo[] = [
  {
    id: 'graham',
    name: 'Graham, TX',
    regionLabel: 'Home Base · Young County',
    scheduleCadence: 'Daily residential & downtown routes',
    neighborhoods: [
      'Downtown Graham Square',
      'South & East Graham',
      'Oakwood & Country Club Estates',
      'Highway 16 & 380 Commercial Corridor',
    ],
    description:
      'Our home base for same-week residential cleanings, seasonal gutter clearing, and recurring storefront routes around the historic square.',
  },
  {
    id: 'possum-kingdom',
    name: 'Possum Kingdom Lake',
    regionLabel: 'Lakefront Estates · Multi-Story Specialists',
    scheduleCadence: 'Dedicated lakefront crews Mon–Sat',
    neighborhoods: [
      'The Cliffs Resort',
      "Sportsman's World",
      'Gaines Bend',
      'The Peninsula & Hell’s Gate overlooks',
    ],
    description:
      'Specialized pure-water pole service for multi-story cliffside glass, lakeside patio railings, and vacation properties before weekend arrivals.',
  },
  {
    id: 'graford',
    name: 'Graford, TX',
    regionLabel: 'Palo Pinto County · Highway 254',
    scheduleCadence: 'Weekly residential & ranch routes',
    neighborhoods: [
      'Downtown Graford',
      'PK East Side Communities',
      'Highway 16 & 254 Ranch Properties',
    ],
    description:
      'Full interior/exterior window packages, solar panel rinses, and dust clearing for rural homesteads and lake-area residences.',
  },
  {
    id: 'olney',
    name: 'Olney & Surrounding Towns',
    regionLabel: 'Young & Archer County Border',
    scheduleCadence: 'Scheduled route days each week',
    neighborhoods: [
      'Olney Main Street Storefronts',
      'Residential Neighborhoods',
      'Newcastle & Loving Rural Routes',
    ],
    description:
      'Dependable storefront maintenance and spring/fall residential window & gutter packages with transparent upfront pricing.',
  },
];

export const TESTIMONIALS: CustomerTestimonial[] = [
  {
    quote:
      'Our lakeside wall of windows faces west and builds up dust fast. Eric and his crew cleaned three stories of glass from the stone patio without dragging heavy ladders over our landscaping.',
    author: 'Greg & Marsha Holloway',
    roleOrProperty: 'Three-Story Lakefront Homeowner',
    location: "Sportsman's World, Possum Kingdom Lake",
    outcome: 'Full interior/exterior glass + railings cleared in one morning',
  },
  {
    quote:
      'Having clean front glass before customers walk in matters on the square. They show up on schedule every two weeks, wipe down the entry door frames, and leave zero drips on the brick.',
    author: 'Carolyn Whitaker',
    roleOrProperty: 'Owner, Brazos Thread & Goods',
    location: 'Downtown Graham, TX',
    outcome: 'Bi-weekly commercial storefront plan · 18+ months continuous service',
  },
  {
    quote:
      'We booked window washing and gutter clearing together before fall storms. Every downspout was flushed clean and they even wiped down our porch coach lanterns before leaving.',
    author: 'Derrick Tanner',
    roleOrProperty: 'Homeowner & Solar Array Owner',
    location: 'The Cliffs, Graford, TX',
    outcome: '28 windows + 18 solar panels + full perimeter gutters',
  },
];
