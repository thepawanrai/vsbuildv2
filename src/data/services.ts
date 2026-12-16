export interface ServiceFAQ {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  path: string;
  shortTitle: string;
  title: string;
  cardDescription: string;
  ctaLabel: string;
  enquiryDefaultValue: string;
  whatsappMessage: string;
  image: string;
  imageAlt: string;
  heroHeading: string;
  heroSubheading: string;
  overviewParagraphs: string[];
  deliverablesTitle: string;
  deliverables: ServiceDeliverable[];
  processSteps: ServiceProcessStep[];
  faqs: ServiceFAQ[];
  seoTitle: string;
  seoDescription: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'architecture',
    number: '01',
    slug: 'architecture',
    path: '/services/architecture',
    shortTitle: 'Architecture',
    title: 'Architecture & Architectural Planning',
    cardDescription:
      'Turn your vision into thoughtful architectural designs. We help conceptualize functional, aesthetically appealing spaces through architectural planning, layouts, and design solutions.',
    ctaLabel: 'Explore Architecture',
    enquiryDefaultValue: 'Architecture',
    whatsappMessage:
      'Hello VS Buildscape, I am interested in Architecture & Architectural Planning services in Lucknow. I would like to discuss my project requirements.',
    image: '/src/assets/images/service_architecture_studio_1797317967997.jpg',
    imageAlt:
      'Architectural floor plan blueprints, scale house model, and material palette samples on an architect drafting table',
    heroHeading: 'Architecture & Thoughtful Space Planning in Lucknow',
    heroSubheading:
      'From plot orientation and functional floor plans to contemporary facade concepts, we shape residential spaces built around how you live.',
    overviewParagraphs: [
      'Every durable and inspiring residence starts with disciplined architectural planning. At VS Buildscape, we translate your plot dimensions, family lifestyle, natural light preferences, and budget parameters into clear architectural concepts and practical layouts.',
      'Whether you are planning an independent home, a multi-generational villa, or reconfiguring an existing residential structure in Lucknow, our planning approach aligns spatial beauty with buildable practicality.',
    ],
    deliverablesTitle: 'Core Architectural Capabilities',
    deliverables: [
      {
        title: 'Architectural Planning & Concept Design',
        detail:
          'Site-responsive conceptual designs that balance proportions, circulation, ventilation, and contemporary Indian residential aesthetics.',
      },
      {
        title: 'Functional Space & Floor Planning',
        detail:
          'Practical room zoning, furniture placement logic, natural daylight optimization, and efficient circulation across floors.',
      },
      {
        title: 'Elevation & Facade Design Approach',
        detail:
          'Clean modern exterior elevations combining stone, concrete, timber accents, and glazing suited to Lucknow climate conditions.',
      },
      {
        title: 'Seamless Construction Alignment',
        detail:
          'Because VS Buildscape integrates architecture with construction and interiors, drawings are planned for real-world site execution.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Site & Requirement Discovery',
        description:
          'Reviewing plot dimensions, orientation, family requirements, and overall project scope.',
      },
      {
        step: '02',
        title: 'Layout & Zoning Exploration',
        description:
          'Preparing functional floor plan options focused on light, airflow, privacy, and spatial flow.',
      },
      {
        step: '03',
        title: 'Facade & Design Refinement',
        description:
          'Developing exterior architectural styling, material palettes, and coordinated design details.',
      },
      {
        step: '04',
        title: 'Execution-Ready Handover',
        description:
          'Aligning finalized architectural plans with structural and residential construction planning.',
      },
    ],
    faqs: [
      {
        question: 'Does VS Buildscape provide standalone architectural planning in Lucknow?',
        answer:
          'Yes. You can engage VS Buildscape specifically for architectural planning and layout design, or combine architecture with our residential construction and interior design services.',
      },
      {
        question: 'How does architectural design connect with your construction team?',
        answer:
          'Having architecture, construction, and interior planning under one roof allows smoother coordination between layout decisions, site execution, and material planning.',
      },
      {
        question: 'How are architectural planning fees determined?',
        answer:
          'Project fees depend on plot area, total built-up area, scope of architectural drawings required, and overall design complexity. Contact us for a tailored consultation.',
      },
    ],
    seoTitle: 'Architecture & Architectural Planning in Lucknow | VS Buildscape',
    seoDescription:
      'Architectural planning, floor plans, space planning, and modern residential facade design services in Lucknow by VS Buildscape.',
  },
  {
    id: 'residential-construction',
    number: '02',
    slug: 'residential-construction',
    path: '/services/residential-construction',
    shortTitle: 'Residential Construction',
    title: 'Residential Construction',
    cardDescription:
      'Build your dream home with residential construction exclusively with material, available in Standard (₹1,299/sq. ft. structure), Premium (₹1,999/sq. ft. fully finished), and Luxury (₹2,599/sq. ft. luxury furnishing & finishing).',
    ctaLabel: 'Build Your Dream Home',
    enquiryDefaultValue: 'Residential Construction',
    whatsappMessage:
      'Hello VS Buildscape, I am interested in residential construction with material (Standard ₹1,299 / Premium ₹1,999 / Luxury ₹2,599 per sq. ft.). I would like to discuss my project requirements.',
    image:
      '/src/assets/images/service_residential_construction_1797317969218.jpg',
    imageAlt:
      'Newly constructed contemporary two-story Indian residential house featuring clean stone cladding and modern elevation',
    heroHeading: 'Residential Construction & Turnkey Home Building in Lucknow',
    heroSubheading:
      'Complete house construction strictly with material across Standard (₹1,299/sq. ft.), Premium (₹1,999/sq. ft.), and Luxury (₹2,599/sq. ft.) standards.',
    overviewParagraphs: [
      'Building a home is one of the most meaningful investments a family makes. VS Buildscape delivers end-to-end residential construction in Lucknow exclusively with material so homeowners do not have to juggle procurement or multiple vendors.',
      'Choose from three transparent standards: Standard at ₹1,299/sq. ft. (structure only), Premium at ₹1,999/sq. ft. (fully finished), or Luxury at ₹2,599/sq. ft. (luxury furnishing and finishing), all backed by dedicated project management and customer relationship coordination.',
    ],
    deliverablesTitle: 'Residential Construction Scope',
    deliverables: [
      {
        title: 'Construction Exclusively With Material',
        detail:
          'We undertake residential builds strictly with material across three clear tiers: Standard (₹1,299/sq. ft.), Premium (₹1,999/sq. ft.), and Luxury (₹2,599/sq. ft.).',
      },
      {
        title: 'Structured Planning & Coordination',
        detail:
          'Dedicated oversight across civil structure, masonry, waterproofing, plumbing, electrical rough-ins, and finishing schedules.',
      },
      {
        title: 'Quality Workmanship Focus',
        detail:
          'Careful supervision at key construction milestones to maintain structural integrity, clean surface finishes, and practical durability.',
      },
      {
        title: 'Single-Point Customer Communication',
        detail:
          'Direct updates through our Project Management and Customer Relationship teams throughout the residential build.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Requirement & Scope Discussion',
        description:
          'Understanding plot location, built-up requirements, architectural plans, and preferred pricing standard.',
      },
      {
        step: '02',
        title: 'Specification & Execution Plan',
        description:
          'Detailing construction methodology, material scope, milestones, and project coordination structure.',
      },
      {
        step: '03',
        title: 'Civil & Finishing Execution',
        description:
          'Coordinated site execution from substructure and framing through plastering, services, and finishing.',
      },
      {
        step: '04',
        title: 'Walkthrough & Handover',
        description:
          'Reviewing finished construction against agreed requirements and preparing the space for move-in or interiors.',
      },
    ],
    faqs: [
      {
        question: 'Does VS Buildscape provide residential construction with material only?',
        answer:
          'Yes. VS Buildscape undertakes residential construction exclusively with material, ensuring unified material sourcing, supervision, and workmanship accountability.',
      },
      {
        question: 'What are VS Buildscape’s residential construction rates per sq. ft.?',
        answer:
          'We offer three clear per-square-foot standards with material (minimum 800 sq. ft. built-up area): Standard at ₹1,299/sq. ft. (structure only), Premium at ₹1,999/sq. ft. (fully finished), and Luxury at ₹2,599/sq. ft. (luxury furnishing and finishing).',
      },
      {
        question: 'Can VS Buildscape handle both architectural design and construction?',
        answer:
          'Yes. We provide integrated architecture, residential construction, and interior design services under one roof for seamless coordination.',
      },
    ],
    seoTitle: 'Residential Construction With Material in Lucknow | VS Buildscape',
    seoDescription:
      'Trusted house construction company in Lucknow offering residential construction with material at ₹1,299 (Standard), ₹1,999 (Premium), and ₹2,599 (Luxury) per sq. ft.',
  },
  {
    id: 'renovation-remodeling',
    number: '03',
    slug: 'renovation-remodeling',
    path: '/services/renovation-remodeling',
    shortTitle: 'Renovation & Remodeling',
    title: 'Renovation & Remodeling',
    cardDescription:
      'Give your existing property a fresh identity. Our renovation and remodeling services help transform spaces through functional improvements, modern upgrades, and thoughtful design.',
    ctaLabel: 'Transform Your Space',
    enquiryDefaultValue: 'Renovation & Remodeling',
    whatsappMessage:
      'Hello VS Buildscape, I am interested in home renovation and remodeling services in Lucknow. I would like to discuss my property.',
    image: '/src/assets/images/service_home_renovation_1797317968684.jpg',
    imageAlt:
      'Remodeled modern living room opening onto a sunlit balcony with timber ceiling accents and clean sliding glass doors',
    heroHeading: 'Home Renovation & Modern Remodeling Services',
    heroSubheading:
      'Reimagine existing residences with functional layout upgrades, contemporary finishes, and coordinated execution that respects your home.',
    overviewParagraphs: [
      'An older residence often has great location value and solid bones, yet feels dated in layout, lighting, or finishes. VS Buildscape helps homeowners in Lucknow transform existing houses and apartments into refreshed, functional living spaces.',
      'From reconfiguring internal partitions and upgrading kitchens and bathrooms to modernizing facades and terrace living areas, we coordinate civil remodeling and interior upgrades together.',
    ],
    deliverablesTitle: 'Renovation & Remodeling Solutions',
    deliverables: [
      {
        title: 'Complete Home Transformation',
        detail:
          'Comprehensive remodeling of living areas, bedrooms, kitchens, and common spaces to reflect contemporary living needs.',
      },
      {
        title: 'Functional Space Improvement',
        detail:
          'Thoughtful layout adjustments to improve natural light, ventilation, storage efficiency, and everyday family movement.',
      },
      {
        title: 'Structural & Surface Upgrades',
        detail:
          'Flooring replacement, wall treatments, ceiling design, electrical and plumbing modernization, and facade refreshes.',
      },
      {
        title: 'Integrated Interior Finishing',
        detail:
          'Seamless transition from civil renovation works into bespoke interior finishes, cabinetry, and lighting.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Property Inspection & Goals',
        description:
          'Evaluating existing site conditions, structural layout, and your priorities for improvement.',
      },
      {
        step: '02',
        title: 'Remodeling Strategy',
        description:
          'Mapping out civil changes, material upgrades, and coordinated renovation sequencing.',
      },
      {
        step: '03',
        title: 'Coordinated Execution',
        description:
          'Managing demolition, civil modifications, MEP updates, and fresh surface installations.',
      },
      {
        step: '04',
        title: 'Refreshed Handover',
        description:
          'Final inspection and finishing touches to bring your revitalized property to life.',
      },
    ],
    faqs: [
      {
        question: 'Can VS Buildscape renovate an existing independent house or flat in Lucknow?',
        answer:
          'Yes. We undertake residential renovation and remodeling projects ranging from targeted room/kitchen upgrades to complete home transformations.',
      },
      {
        question: 'Do you handle both civil modifications and interior upgrades?',
        answer:
          'Yes. Our integrated structure allows us to coordinate civil remodeling, flooring, electrical/plumbing updates, and interior design seamlessly.',
      },
      {
        question: 'What determines the cost and timeline of a home renovation?',
        answer:
          'Renovation budgets and timelines depend on the condition of the existing structure, extent of civil alterations, area covered, and selected materials.',
      },
    ],
    seoTitle: 'Home Renovation & Remodeling Services in Lucknow | VS Buildscape',
    seoDescription:
      'Modern home renovation, space remodeling, and residential interior upgrades in Lucknow by VS Buildscape.',
  },
  {
    id: 'interior-design',
    number: '04',
    slug: 'interior-design',
    path: '/services/interior-design',
    shortTitle: 'Interior Design',
    title: 'Interior Design',
    cardDescription:
      'Transform ordinary spaces into beautiful and functional environments. We provide interior design solutions that bring together aesthetics, comfort, functionality, and thoughtful space planning.',
    ctaLabel: 'Explore Interior Design',
    enquiryDefaultValue: 'Interior Design',
    whatsappMessage:
      'Hello VS Buildscape, I am interested in residential interior design services in Lucknow. I would like to discuss my home interiors.',
    image: '/src/assets/images/service_interior_design_1797317968794.jpg',
    imageAlt:
      'Contemporary luxury Indian living room and open modular kitchen with travertine stone, warm wood paneling, and cove lighting',
    heroHeading: 'Residential Interior Design & Thoughtful Living Spaces',
    heroSubheading:
      'Harmonizing aesthetics, everyday comfort, and intelligent space planning across living rooms, kitchens, and private bedrooms.',
    overviewParagraphs: [
      'Great interiors feel effortless because every proportion, surface texture, and lighting layer works together. At VS Buildscape, our interior design approach blends warm natural materials, refined color restraint, and practical storage for modern Indian homes.',
      'Whether designing interiors for a newly built house or upgrading an apartment in Lucknow, we focus on spaces that stay timeless, comfortable, and tailored to your daily routine.',
    ],
    deliverablesTitle: 'Interior Design Focus Areas',
    deliverables: [
      {
        title: 'Living Room & Dining Interiors',
        detail:
          'Welcoming social spaces with balanced furniture layouts, feature wall treatments, lighting layers, and curated material harmony.',
      },
      {
        title: 'Contemporary Kitchen Interiors',
        detail:
          'Ergonomic modular and custom kitchen layouts optimized for Indian cooking workflows, durable surfaces, and clean cabinetry.',
      },
      {
        title: 'Restful Bedroom Design',
        detail:
          'Calm, organized private suites featuring integrated wardrobes, warm lighting, and comfortable spatial proportions.',
      },
      {
        title: 'Space Planning & Material Selection',
        detail:
          'Cohesive selection of flooring, veneers, laminates, stone, fixtures, and color palettes aligned with your budget.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Lifestyle & Aesthetic Brief',
        description:
          'Understanding your family routines, storage needs, design preferences, and target budget.',
      },
      {
        step: '02',
        title: 'Space Plan & Material Palette',
        description:
          'Defining furniture layouts, lighting concepts, color themes, and surface finishes.',
      },
      {
        step: '03',
        title: 'Detailing & Execution',
        description:
          'Coordinating carpentry, ceiling work, painting, lighting installation, and finishing.',
      },
      {
        step: '04',
        title: 'Styled Completion',
        description:
          'Final walkthrough ensuring every room balances visual warmth and everyday utility.',
      },
    ],
    faqs: [
      {
        question: 'Does VS Buildscape design complete home interiors as well as individual spaces?',
        answer:
          'Yes. We provide complete residential interior design covering living rooms, kitchens, bedrooms, and space planning tailored to your property.',
      },
      {
        question: 'Can you design interiors for a home you are also constructing for us?',
        answer:
          'Yes. Designing interiors alongside architecture and construction avoids costly rework and ensures electrical, ceiling, and spatial details match from day one.',
      },
      {
        question: 'How is interior design pricing estimated?',
        answer:
          'Interior budgets vary based on home size, cabinetry scope, hardware, surface materials, and customization level. Book a free consultation to discuss options.',
      },
    ],
    seoTitle: 'Interior Designers in Lucknow for Modern Homes | VS Buildscape',
    seoDescription:
      'Contemporary residential interior design in Lucknow covering living rooms, modular kitchens, bedrooms, and space planning by VS Buildscape.',
  },
  {
    id: 'real-estate',
    number: '05',
    slug: 'real-estate',
    path: '/services/real-estate',
    shortTitle: 'Real Estate Services',
    title: 'Real Estate Mandate, Sale & Purchase',
    cardDescription:
      'VS Buildscape executes real estate sales mandates for projects along three prominent corridors in Lucknow: Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road, alongside property sale and purchase advisory.',
    ctaLabel: 'Explore Real Estate',
    enquiryDefaultValue: 'Real Estate Mandate',
    whatsappMessage:
      'Hello VS Buildscape, I am interested in your Real Estate Sales Mandate services across Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road. I would like to connect with your team.',
    image: '/src/assets/images/service_real_estate_1797317969802.jpg',
    imageAlt:
      'Tree-lined upscale residential avenue featuring contemporary independent houses in warm afternoon light',
    heroHeading: 'Real Estate Sales Mandates Across Prominent Lucknow Roads',
    heroSubheading:
      'Executing project sales mandates along Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road, backed by 10 years of founder industry experience and 5+ years of VS Buildtech operations.',
    overviewParagraphs: [
      'Navigating property transactions requires local corridor expertise, structured coordination, and transparent buyer communication. VS Buildscape handles real estate sales mandates for projects across three of Lucknow’s most prominent growth roads: Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road.',
      'In addition to project sales mandates for developers and landowners, we assist families and investors with property sales and purchases, pairing on-ground Lucknow corridor knowledge with practical architectural and construction insight.',
    ],
    deliverablesTitle: 'Real Estate Verticals',
    deliverables: [
      {
        title: 'Project Sales Mandates on 3 Key Roads',
        detail:
          'Dedicated real estate sales mandates for residential and plotted projects along Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road.',
      },
      {
        title: 'Property Sale Assistance',
        detail:
          'Supporting property owners with buyer coordination, property presentation, and structured transaction discussions.',
      },
      {
        title: 'Property Purchase Guidance',
        detail:
          'Helping prospective buyers explore suitable residential plots and homes across key Lucknow corridors aligned with their goals.',
      },
      {
        title: 'Feasibility & Build-Out Perspective',
        detail:
          'Unique insight into construction potential, renovation possibilities, and architectural suitability before you commit.',
      },
    ],
    processSteps: [
      {
        step: '01',
        title: 'Project & Corridor Brief',
        description:
          'Reviewing your project inventory, landowner mandate goals, or buyer search across Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road.',
      },
      {
        step: '02',
        title: 'Corridor Positioning',
        description:
          'Structuring buyer targeting, project positioning, and pricing alignment around local corridor demand in Lucknow.',
      },
      {
        step: '03',
        title: 'Mandate Sales & Site Visits',
        description:
          'Managing qualified buyer enquiries, structured project walkthroughs, and transparent buyer-developer discussions.',
      },
      {
        step: '04',
        title: 'Closure & Post-Sale Build Support',
        description:
          'Supporting smooth transaction closure and onward architectural or residential construction guidance when required.',
      },
    ],
    faqs: [
      {
        question:
          'Which roads in Lucknow does VS Buildscape cover for real estate sales mandates?',
        answer:
          'VS Buildscape actively executes real estate sales mandates for projects along three prominent roads in Lucknow: Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road.',
      },
      {
        question: 'What does Real Estate Mandate mean?',
        answer:
          'Under a real estate sales mandate, VS Buildscape partners with developers and property owners to run structured project marketing, qualify buyer enquiries, organize site visits, and drive sales closures.',
      },
      {
        question: 'Can VS Buildscape also build or renovate a property we purchase through you?',
        answer:
          'Yes. Many clients connect with us first for property acquisition along these Lucknow corridors and then transition seamlessly to our architecture, construction, or renovation teams.',
      },
    ],
    seoTitle:
      'Real Estate Sales Mandate in Lucknow (Kanpur, Raebareli & Sultanpur Road) | VS Buildscape',
    seoDescription:
      'VS Buildscape executes real estate sales mandates on Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road, plus property sale and purchase advisory.',
  },
];

export interface RealEstateMandateCorridor {
  id: string;
  number: string;
  roadName: string;
  corridorTag: string;
  focusLabel: string;
  summary: string;
  mandateScope: string[];
  whatsappMessage: string;
}

export const REAL_ESTATE_MANDATE_CORRIDORS: RealEstateMandateCorridor[] = [
  {
    id: 'lucknow-kanpur-road',
    number: '01',
    roadName: 'Lucknow-Kanpur Road',
    corridorTag: 'Highway Growth & Residential Belt',
    focusLabel: 'Project Sales Mandate',
    summary:
      'Executing dedicated real estate sales mandates for residential townships, plotted developments, and housing projects along the prominent Lucknow-Kanpur Road corridor.',
    mandateScope: [
      'End-to-end project sales mandate management',
      'Qualified buyer enquiry handling & site visits',
      'Direct coordination with homebuyers and investors',
    ],
    whatsappMessage:
      'Hello VS Buildscape, I would like to discuss a Real Estate Sales Mandate or property enquiry on Lucknow-Kanpur Road.',
  },
  {
    id: 'lucknow-raebareli-road',
    number: '02',
    roadName: 'Lucknow-Raebareli Road',
    corridorTag: 'Expanding Residential & Institutional Corridor',
    focusLabel: 'Project Sales Mandate',
    summary:
      'Structured real estate sales mandate execution on Lucknow-Raebareli Road, connecting developers and landowners with serious residential buyers and long-term investors.',
    mandateScope: [
      'Structured mandate marketing & lead qualification',
      'Guided project tours & inventory presentation',
      'Plot and residential home transaction support',
    ],
    whatsappMessage:
      'Hello VS Buildscape, I would like to discuss a Real Estate Sales Mandate or property enquiry on Lucknow-Raebareli Road.',
  },
  {
    id: 'lucknow-sultanpur-road',
    number: '03',
    roadName: 'Lucknow-Sultanpur Road',
    corridorTag: 'High-Demand Township & Infrastructure Corridor',
    focusLabel: 'Project Sales Mandate',
    summary:
      'Leading real estate sales mandates across Lucknow-Sultanpur Road for residential projects and plotted communities seeking focused outreach and dependable closures.',
    mandateScope: [
      'Dedicated developer & landowner sales mandate',
      'On-ground buyer advisory & visit scheduling',
      'Integrated post-purchase construction guidance',
    ],
    whatsappMessage:
      'Hello VS Buildscape, I would like to discuss a Real Estate Sales Mandate or property enquiry on Lucknow-Sultanpur Road.',
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
