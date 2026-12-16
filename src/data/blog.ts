export type BlogCategory =
  | 'Architecture'
  | 'Construction'
  | 'Renovation'
  | 'Interior Design'
  | 'Real Estate';

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  category: BlogCategory;
  readTime: string;
  author: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; paragraphs: string[] }[];
}

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Architecture',
  'Construction',
  'Renovation',
  'Interior Design',
  'Real Estate',
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'blog-1',
    slug: 'planning-residential-construction-with-material-lucknow',
    title:
      'Planning Residential Construction With Material in Lucknow: Key Factors Homeowners Should Evaluate',
    category: 'Construction',
    readTime: '5 min read',
    author: 'VS Buildscape Editorial Team',
    excerpt:
      'Understanding how turnkey construction with material works, what drives project budgets, and why coordinated supervision protects workmanship quality.',
    image:
      '/src/assets/images/service_residential_construction_1797317969218.jpg',
    imageAlt:
      'Contemporary two-story residential house elevation in daylight',
    sections: [
      {
        heading: 'Why Homeowners Choose Construction With Material',
        paragraphs: [
          'Building an independent house involves coordinating structural materials, masonry, waterproofing, plumbing, electrical conduits, and exterior finishing. Managing separate suppliers and daily labor teams can quickly overwhelm working families.',
          'Under a structured construction-with-material engagement, material procurement and site execution move together under clearly agreed specifications, helping reduce delays between stages.',
        ],
      },
      {
        heading: 'What Influences House Construction Budgets',
        paragraphs: [
          'Construction estimates are never one-size-fits-all. Total project cost depends on plot area, total built-up square footage, number of floors, soil and foundation requirements, architectural complexity, and chosen finishing grades for tiles, sanitaryware, doors, and fenestration.',
          'Before finalizing any quote, reviewing architectural floor plans alongside a transparent material schedule helps prevent unexpected mid-project changes.',
        ],
      },
      {
        heading: 'The Role of Dedicated Project Coordination',
        paragraphs: [
          'Consistent site supervision and structured milestone communication ensure that structural drawings, MEP rough-ins, and finishing details stay aligned from excavation through handover.',
        ],
      },
    ],
  },
  {
    id: 'blog-2',
    slug: 'architectural-space-planning-before-you-build',
    title:
      'Architectural Space Planning Before You Build: Designing for Light, Flow, and Future Needs',
    category: 'Architecture',
    readTime: '4 min read',
    author: 'VS Buildscape Editorial Team',
    excerpt:
      'Thoughtful architectural planning resolves circulation, cross-ventilation, and family privacy long before the first brick is laid.',
    image: '/src/assets/images/service_architecture_studio_1797317967997.jpg',
    imageAlt:
      'Architectural floor plan blueprints and residential scale model',
    sections: [
      {
        heading: 'Starting With Lifestyle Rather Than Just Square Footage',
        paragraphs: [
          'A well-designed home feels spacious not solely because of plot size, but because rooms are zoned logically around daily routines, separating welcoming guest areas from quiet private bedrooms.',
          'Accounting for multi-generational accessibility, home workspace needs, and practical storage early in the layout stage avoids awkward compromises later.',
        ],
      },
      {
        heading: 'Designing for Lucknow’s Climate',
        paragraphs: [
          'Orienting openings, shaded balconies, and ventilation shafts thoughtfully helps manage summer heat gain while bringing balanced natural daylight deep into living areas.',
        ],
      },
    ],
  },
  {
    id: 'blog-3',
    slug: 'home-renovation-structural-and-interior-upgrades',
    title:
      'Renovating an Existing Home: Coordinating Civil Upgrades With Modern Interior Design',
    category: 'Renovation',
    readTime: '4 min read',
    author: 'VS Buildscape Editorial Team',
    excerpt:
      'How combined renovation and interior planning refreshes older residential properties without disjointed contractor handoffs.',
    image: '/src/assets/images/service_home_renovation_1797317968684.jpg',
    imageAlt:
      'Renovated residential living room opening onto a sunlit balcony',
    sections: [
      {
        heading: 'Assessing What to Retain and What to Reimagine',
        paragraphs: [
          'Successful home remodeling begins with inspecting the existing structure, plumbing lines, electrical capacity, and damp-proofing before selecting surface finishes.',
          'Updating wall openings, modernizing kitchen workflows, and replacing dated glazing can dramatically improve comfort and natural brightness in an existing residence.',
        ],
      },
      {
        heading: 'Why Civil Work and Interiors Belong Together',
        paragraphs: [
          'When renovation and interior design are coordinated by one team, ceiling heights, concealed lighting, cabinetry niches, and electrical points align cleanly on site.',
        ],
      },
    ],
  },
  {
    id: 'blog-4',
    slug: 'understanding-real-estate-mandates-lucknow',
    title:
      'Understanding Real Estate Mandates, Property Sales, and Buyer Advisory in Lucknow',
    category: 'Real Estate',
    readTime: '4 min read',
    author: 'VS Buildscape Editorial Team',
    excerpt:
      'An overview of how mandate-based property marketing and informed buyer guidance support smoother residential transactions.',
    image: '/src/assets/images/service_real_estate_1797317969802.jpg',
    imageAlt:
      'Modern residential avenue with independent houses in warm afternoon sunlight',
    sections: [
      {
        heading: 'What Is Mandate-Based Property Marketing?',
        paragraphs: [
          'Through a real estate sales mandate, developers and landowners partner with a dedicated team to structure project positioning, coordinate buyer enquiries, and manage site visits professionally.',
          'In Lucknow, VS Buildscape executes real estate sales mandates across three prominent growth corridors: Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road, giving buyers consistent, accurate project information.',
        ],
      },
      {
        heading: 'Evaluating Build Potential Alongside Location',
        paragraphs: [
          'Working with an integrated team like VS Buildscape adds practical value when buying or selling plots and homes, helping evaluate architectural feasibility, renovation scope, or construction potential.',
        ],
      },
    ],
  },
];

export function getBlogBySlug(slug: string): BlogArticle | undefined {
  return BLOG_ARTICLES.find((article) => article.slug === slug);
}
