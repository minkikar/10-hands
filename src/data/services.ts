export interface Service {
  /** Sheet code used across the site and in enquiries. */
  code: string;
  slug: string;
  name: string;
  /** Short name for tight spaces (bubbles, selects). */
  short: string;
  /** One line, shown in the register. */
  line: string;
  /** Opening paragraph on the service sheet. */
  intro: string;
  jobs: string[];
  /** Materials 10 HANDS can bring to site for this trade. */
  materials: string[];
  /** What to tell us so a quote can be prepared. */
  tellUs: string[];
  /** Phase 1 launch services (booking actively from day one). */
  launch: boolean;
  /** Alt text for the service photograph. */
  alt: string;
}

export const services: Service[] = [
  {
    code: 'S-01',
    slug: 'painting',
    name: 'Painting',
    short: 'Painting',
    line: 'Interior and exterior repaints, putty, texture and waterproof coats.',
    intro:
      'Repainting a 2BHK before a tenant moves in, refreshing one feature wall, or waterproofing a terrace before the monsoon. A painting crew inspects the walls, measures the area and quotes before any work starts. Paint, putty and rollers come to the site with the crew.',
    jobs: [
      'Full home repainting: interior and exterior',
      'Wall putty, primer and crack filling',
      'Texture and feature walls',
      'Wood and metal enamel for doors, grills and gates',
      'Terrace and exterior waterproof coatings',
      'Touch-ups after plumbing or electrical work',
    ],
    materials: ['Emulsion and enamel paints', 'Wall putty and primer', 'Rollers, brushes, trays', 'Masking tape and sheets', 'Sandpaper and scrapers', 'Waterproofing compounds'],
    tellUs: ['Rooms or area to paint', 'Fresh coat or repaint over old paint', 'Any dampness or cracks', 'Preferred shade or brand, if any'],
    launch: true,
    alt: 'Painter rolling a fresh coat of warm white paint onto a living-room wall in a Hyderabad apartment',
  },
  {
    code: 'S-02',
    slug: 'cctv',
    name: 'CCTV Installation',
    short: 'CCTV',
    line: 'Camera installation, DVR/NVR setup, mobile viewing and maintenance.',
    intro:
      'Cameras for a gated villa, a ground-floor shop or the staircase of an apartment block. The technician surveys camera positions, plans the cable runs and sets up live viewing on your phone before leaving the site.',
    jobs: [
      'New CCTV installation: homes, shops, offices',
      'IP and HD analog camera setup',
      'DVR / NVR configuration and storage sizing',
      'Mobile app live view setup',
      'Shifting, repairing and re-cabling old systems',
      'Video door phones and intercoms',
    ],
    materials: ['Dome and bullet cameras', 'DVR / NVR units and hard disks', 'Coaxial and Cat6 cable', 'BNC / RJ45 connectors', 'SMPS power supplies', 'Casing, clamps and junction boxes'],
    tellUs: ['Number of camera points', 'Indoor, outdoor or both', 'Existing system to replace or new', 'Recording days needed'],
    launch: true,
    alt: 'Technician mounting a white dome CCTV camera on an exterior wall of a modern Indian home',
  },
  {
    code: 'S-03',
    slug: 'plumbing',
    name: 'Plumbing',
    short: 'Plumbing',
    line: 'Leaks, blockages, bathroom fittings, motors and new pipelines.',
    intro:
      'A leaking kitchen tap, a blocked floor trap, or a full bathroom refit. A plumber diagnoses on site, and when a part is missing it is ordered to the site instead of the job stopping for the day.',
    jobs: [
      'Tap, mixer and shower leaks',
      'Blocked drains, floor traps and sinks',
      'Bathroom and kitchen fittings',
      'Geyser, motor and pressure pump installation',
      'Concealed and external CPVC / PVC lines',
      'Overhead tank and sump connections',
    ],
    materials: ['CPVC, UPVC and PVC pipes', 'Elbows, tees, unions and valves', 'Taps, mixers and health faucets', 'Solvent cement and Teflon tape', 'Flexible connection pipes', 'Floor traps and waste couplings'],
    tellUs: ['What is leaking or blocked', 'Bathroom, kitchen or outdoor', 'Concealed or open pipeline', 'Photos, if you can share them on WhatsApp'],
    launch: true,
    alt: 'Plumber fitting a chrome mixer tap under a kitchen sink in a bright Indian apartment kitchen',
  },
  {
    code: 'S-04',
    slug: 'electrical',
    name: 'Electrical',
    short: 'Electrical',
    line: 'Wiring, switches, lights, fans, MCBs and DB upgrades.',
    intro:
      'From a dead switchboard to rewiring a 30-year-old flat. The electrician traces the fault, explains the fix and the cost before starting, and works to safe wiring practice.',
    jobs: [
      'Switch, socket and switchboard repair',
      'Light, fan and chandelier installation',
      'New wiring and full rewiring',
      'MCB, RCCB and distribution board upgrades',
      'Inverter and UPS connections',
      'Earthing checks and fault finding',
    ],
    materials: ['FR / FRLS copper wire', 'Modular switches and sockets', 'MCBs, RCCBs and DB boxes', 'PVC conduit and accessories', 'LED panels and fittings', 'Ceiling fans and regulators'],
    tellUs: ['What has stopped working', 'New points needed, and how many', 'Age of the existing wiring, if known', 'Any burning smell or tripping (tell us urgently)'],
    launch: true,
    alt: 'Electrician fitting modular switches into a wall switchboard in a newly finished Indian home',
  },
  {
    code: 'S-05',
    slug: 'ac-services',
    name: 'AC Services',
    short: 'AC',
    line: 'Installation, servicing, gas top-up, repair and uninstallation.',
    intro:
      'Before summer arrives in Hyderabad, an AC that only blows air is an emergency. Technicians handle split and window units across major brands: deep cleaning, gas charging, PCB faults and fresh installations with copper piping.',
    jobs: [
      'Split and window AC installation',
      'Wet servicing and deep cleaning',
      'Gas leak detection and refilling',
      'Cooling, noise and water-leak repairs',
      'Uninstallation and re-installation when shifting',
      'Stabiliser and dedicated power point setup',
    ],
    materials: ['Copper piping and insulation', 'Outdoor unit stands', 'Drain pipes', 'Refrigerant gas', 'Capacitors and spares', 'Stabilisers'],
    tellUs: ['Split or window, and tonnage', 'Brand and age', 'The problem, or install / service', 'Floor and outdoor unit location'],
    launch: true,
    alt: 'AC technician servicing an indoor split air-conditioner unit mounted high on a bedroom wall',
  },
  {
    code: 'S-06',
    slug: 'railing-works',
    name: 'Railing Works',
    short: 'Railings',
    line: 'Steel, MS and glass railings for balconies, staircases and terraces.',
    intro:
      'Stainless-steel balcony railings, MS staircase grills, glass-and-steel terrace edges. Fabricators measure on site, share the design and finish, fabricate, then install and finish cleanly.',
    jobs: [
      'Balcony and terrace railings',
      'Staircase handrails and balustrades',
      'SS 304 and MS fabrication',
      'Glass railings with steel fittings',
      'Window and door safety grills',
      'Gates and repair welding',
    ],
    materials: ['SS 304 / 202 pipes and sections', 'MS sections and flats', 'Toughened glass and clamps', 'Anchor fasteners', 'Welding consumables', 'Primer and enamel finish'],
    tellUs: ['Location and running length', 'Steel, MS or glass', 'Design preference or reference photo', 'Floor level and access'],
    launch: false,
    alt: 'Fabricator installing a brushed stainless-steel balcony railing on an apartment balcony',
  },
  {
    code: 'S-07',
    slug: 'interior-designing',
    name: 'Interior Designing',
    short: 'Interiors',
    line: 'Planning, modular kitchens, wardrobes, furnishing and execution.',
    intro:
      'For a new flat handover or a full makeover. A designer plans the space with you, then the same platform runs carpentry, electrical, false ceiling, painting and materials, so one team is accountable from drawing to handover.',
    jobs: [
      'Space planning and 2D / 3D design',
      'Modular kitchens and wardrobes',
      'TV units, study and storage',
      'Furnishing, curtains and soft decor',
      'Turnkey execution with all trades',
      'Single-room and full-home makeovers',
    ],
    materials: ['Plywood, MDF and laminates', 'Hardware: hinges, channels, handles', 'Edge banding and adhesives', 'Lighting and profiles', 'Curtains and blinds', 'Decor fittings'],
    tellUs: ['Property type and size (e.g. 3BHK, 1,650 sq ft)', 'Rooms in scope', 'Possession date or timeline', 'Rough budget range'],
    launch: false,
    alt: 'Interior designer reviewing laminate samples in a finished modern Indian living room with natural light',
  },
  {
    code: 'S-08',
    slug: 'tiles-flooring',
    name: 'Tiles & Flooring',
    short: 'Tiles',
    line: 'Floor and wall tiling, bathroom tiling, regrouting and replacement.',
    intro:
      'Vitrified floors, anti-skid bathroom tiles, kitchen dados and broken-tile replacement. Tile masons check levels and wastage before work starts, so tile, adhesive and grout are ordered once, in the right quantity.',
    jobs: [
      'Vitrified and ceramic floor tiling',
      'Bathroom wall and floor tiling',
      'Kitchen dado and backsplash',
      'Broken tile replacement',
      'Regrouting and epoxy grouting',
      'Granite and marble fixing',
    ],
    materials: ['Floor and wall tiles', 'Tile adhesive', 'Cement and sand', 'Grout and epoxy grout', 'Spacers and levelling clips', 'Tile edge trims'],
    tellUs: ['Area in sq ft', 'Floor, wall or bathroom', 'New, or replacing old tiles', 'Tile already bought, or needed'],
    launch: false,
    alt: 'Tile mason laying a large grey vitrified floor tile with spacers in an Indian apartment',
  },
  {
    code: 'S-09',
    slug: 'gypsum-false-ceiling',
    name: 'Gypsum & False Ceilings',
    short: 'Gypsum',
    line: 'False ceilings, cove lighting, partitions and decorative gypsum.',
    intro:
      'A gypsum false ceiling with cove lights in the living room, a partition for a home office, or a damaged panel to replace. Installers mark the ceiling plan with you, frame it with GI channels, and finish ready for paint.',
    jobs: [
      'Gypsum board false ceilings',
      'Cove and profile lighting ceilings',
      'POP and grid ceilings',
      'Gypsum partitions and wall panelling',
      'Damaged panel and crack repairs',
      'Ceiling light cut-outs and access panels',
    ],
    materials: ['Gypsum boards', 'GI channels and ceiling sections', 'Screws and fasteners', 'Jointing compound and tape', 'Cornice and trims', 'Light cut-out tools'],
    tellUs: ['Room and ceiling area', 'Design: plain, cove or layered', 'Lighting points planned', 'Ceiling height'],
    launch: false,
    alt: 'Installer fixing a gypsum board to a metal false-ceiling frame in a bright living room',
  },
  {
    code: 'S-10',
    slug: 'home-materials',
    name: 'Home Materials',
    short: 'Materials',
    line: 'Hardware, electrical, plumbing and building materials to your site.',
    intro:
      'Order the materials on their own, for your own worker or for a job already running. 10 HANDS routes the order to a nearby partner store and a delivery partner brings it to the site, targeting one hour within the service area.',
    jobs: [
      'Electrical and plumbing materials',
      'Paint and painting tools',
      'Hardware, fasteners and tools',
      'Tiles, adhesive and grout',
      'Gypsum boards and channels',
      'Small building materials',
    ],
    materials: ['Wires, switches, MCBs', 'Pipes, fittings, taps', 'Paint, putty, rollers', 'Cable, connectors, cameras', 'Gypsum boards, screws, channels', 'Hand tools and consumables'],
    tellUs: ['Item list (a photo of a handwritten list is fine)', 'Brand, if specific', 'Site address and landmark', 'Who receives it at site'],
    launch: true,
    alt: 'Delivery partner unloading boxes of electrical and plumbing materials at an apartment entrance',
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/** Options for "join" enquiries in the category select. */
export const partnerCategories = [
  'Register as a service professional',
  'Register as a material vendor',
  'Register as a delivery partner',
];
