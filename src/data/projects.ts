export type ProjectCategory =
  | 'Architecture'
  | 'Construction'
  | 'Renovation'
  | 'Interior Design'
  | 'Real Estate';

export interface ProjectItem {
  id: string;
  slug: string;
  name: string;
  category: ProjectCategory;
  location: string;
  isSampleConcept: boolean;
  sampleNotice: string;
  shortDescription: string;
  fullDescription: string[];
  scopeHighlights: string[];
  featuredImage: string;
  featuredImageAlt: string;
  gallery: { src: string; alt: string; caption: string }[];
}

export const ALL_PROJECT_CATEGORIES: ProjectCategory[] = [
  'Architecture',
  'Construction',
  'Renovation',
  'Interior Design',
  'Real Estate',
];

/**
 * Portfolio Infrastructure:
 * Actual completed VS Buildscape project photos have not yet been supplied.
 * Items below are clearly labeled as illustrative sample concepts to demonstrate
 * portfolio filtering and detail layout without misrepresenting them as completed company builds.
 * Replace entries here as verified project photos become available.
 */
export const PROJECTS: ProjectItem[] = [
  {
    id: 'sample-architecture-01',
    slug: 'indira-nagar-architectural-blueprint-concept',
    name: 'Contemporary Residence Planning Concept',
    category: 'Architecture',
    location: 'Lucknow Region (Illustrative Concept)',
    isSampleConcept: true,
    sampleNotice:
      'Illustrative Showcase Concept: Representative design visual while verified client project photography is being curated.',
    shortDescription:
      'Spatial zoning, natural daylight planning, and modern residential massing study designed for contemporary family living.',
    fullDescription: [
      'This illustrative architectural planning concept demonstrates how VS Buildscape approaches residential plot utilization, natural ventilation, and clean geometric massing.',
      'The planning study balances private upper-floor bedrooms with open ground-floor social areas, transitional courtyards, and practical structural grids ready for construction execution.',
    ],
    scopeHighlights: [
      'Functional floor plan & circulation zoning',
      'Daylight and cross-ventilation orientation',
      'Material & elevation palette planning',
      'Scale spatial modeling',
    ],
    featuredImage:
      '/src/assets/images/service_architecture_studio_1797317967997.jpg',
    featuredImageAlt:
      'Illustrative architectural floor plan blueprints and residential scale model',
    gallery: [
      {
        src: '/src/assets/images/service_architecture_studio_1797317967997.jpg',
        alt: 'Architectural planning table with scale model and residential blueprints',
        caption: 'Illustrative floor plan layout and scale massing study',
      },
      {
        src: '/src/assets/images/hero_luxury_residence_1797317966313.jpg',
        alt: 'Contemporary villa facade architectural study',
        caption: 'Illustrative contemporary residential elevation visual',
      },
    ],
  },
  {
    id: 'sample-construction-01',
    slug: 'gomti-nagar-modern-villa-concept',
    name: 'Two-Story Independent Home Construction Concept',
    category: 'Construction',
    location: 'Lucknow Region (Illustrative Concept)',
    isSampleConcept: true,
    sampleNotice:
      'Illustrative Showcase Concept: Representative residential construction visual while verified client project photography is being curated.',
    shortDescription:
      'End-to-end residential construction with material concept featuring clean stone cladding, RCC framing, and modern terrace glazing.',
    fullDescription: [
      'This illustrative construction showcase represents the level of exterior finish, clean structural execution, and practical residential elevation our construction team coordinates.',
      'From substructure excavation and reinforcement through exterior stone cladding, waterproofing, and boundary detailing, every stage is structured around single-point project management.',
    ],
    scopeHighlights: [
      'Turnkey construction with material coordination',
      'Clean contemporary stone and plaster elevation',
      'Dedicated site supervision and milestone tracking',
      'Integrated driveway and boundary finishing',
    ],
    featuredImage:
      '/src/assets/images/service_residential_construction_1797317969218.jpg',
    featuredImageAlt:
      'Illustrative contemporary two-story Indian residential house construction',
    gallery: [
      {
        src: '/src/assets/images/service_residential_construction_1797317969218.jpg',
        alt: 'Completed two-story contemporary residence elevation',
        caption: 'Illustrative exterior elevation with stone cladding and glass terrace',
      },
      {
        src: '/src/assets/images/hero_luxury_residence_1797317966313.jpg',
        alt: 'Evening lighting on modern residential facade',
        caption: 'Illustrative architectural lighting and landscape integration',
      },
    ],
  },
  {
    id: 'sample-renovation-01',
    slug: 'hazratganj-heritage-remodel-concept',
    name: 'Open-Terrace Living Renovation Concept',
    category: 'Renovation',
    location: 'Lucknow Region (Illustrative Concept)',
    isSampleConcept: true,
    sampleNotice:
      'Illustrative Showcase Concept: Representative remodeling visual while verified client project photography is being curated.',
    shortDescription:
      'Transforming an enclosed residential living zone into a sunlit indoor-outdoor space with timber ceiling detailing and wide glass sliders.',
    fullDescription: [
      'This illustrative renovation concept shows how structural opening adjustments, modern aluminum glazing, and warm ceiling finishes can revitalize an existing home.',
      'By replacing heavy dividing walls with expansive sliding glass and refreshing flooring surfaces, older residential layouts gain openness and contemporary comfort.',
    ],
    scopeHighlights: [
      'Indoor-outdoor living room expansion',
      'Linear recessed ceiling lighting & timber cladding',
      'Modern sliding fenestration and balcony upgrade',
      'Coordinated civil and interior finishing',
    ],
    featuredImage:
      '/src/assets/images/service_home_renovation_1797317968684.jpg',
    featuredImageAlt:
      'Illustrative remodeled living area opening onto sunlit residential balcony',
    gallery: [
      {
        src: '/src/assets/images/service_home_renovation_1797317968684.jpg',
        alt: 'Renovated living area with oak ceiling and terrazzo flooring',
        caption: 'Illustrative indoor-outdoor living upgrade',
      },
      {
        src: '/src/assets/images/service_interior_design_1797317968794.jpg',
        alt: 'Refreshed open living and kitchen finish concept',
        caption: 'Illustrative interior finishing transition',
      },
    ],
  },
  {
    id: 'sample-interior-01',
    slug: 'sushant-golf-city-interiors-concept',
    name: 'Warm Minimalist Living & Kitchen Concept',
    category: 'Interior Design',
    location: 'Lucknow Region (Illustrative Concept)',
    isSampleConcept: true,
    sampleNotice:
      'Illustrative Showcase Concept: Representative interior design visual while verified client project photography is being curated.',
    shortDescription:
      'Open-plan living and modular kitchen design pairing neutral travertine stone, charcoal cabinetry, teak accents, and layered cove lighting.',
    fullDescription: [
      'This illustrative interior design showcase highlights a calm, cohesive material language combining natural stone textures, warm wood paneling, and clean dark cabinetry.',
      'Thoughtful furniture proportions and concealed architectural lighting keep the shared living and kitchen zone spacious, functional, and inviting.',
    ],
    scopeHighlights: [
      'Open-concept living and modular kitchen layout',
      'Custom teak TV unit with indirect warm lighting',
      'Neutral stone surfaces paired with charcoal cabinetry',
      'Ergonomic space planning for daily family living',
    ],
    featuredImage:
      '/src/assets/images/service_interior_design_1797317968794.jpg',
    featuredImageAlt:
      'Illustrative contemporary living room and open modular kitchen interior',
    gallery: [
      {
        src: '/src/assets/images/service_interior_design_1797317968794.jpg',
        alt: 'Open modular kitchen and living space with travertine stone',
        caption: 'Illustrative living and kitchen material composition',
      },
      {
        src: '/src/assets/images/service_home_renovation_1797317968684.jpg',
        alt: 'Adjacent sunlit lounge seating concept',
        caption: 'Illustrative natural light lounge arrangement',
      },
    ],
  },
  {
    id: 'sample-realestate-01',
    slug: 'amar-shaheed-path-residence-mandate-concept',
    name: 'Residential Avenue & Property Mandate Concept',
    category: 'Real Estate',
    location: 'Lucknow-Kanpur, Raebareli & Sultanpur Roads',
    isSampleConcept: true,
    sampleNotice:
      'Illustrative Showcase Concept: Representative real estate visual while verified client project photography is being curated.',
    shortDescription:
      'Mandate-based project sales and buyer advisory across Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road.',
    fullDescription: [
      'This illustrative real estate concept represents VS Buildscape’s structured approach to project sales mandates across three prominent corridors in Lucknow: Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road.',
      'Whether representing residential developments under a sales mandate or assisting prospective homebuyers in Lucknow, we bridge property transactions with genuine construction and design insight.',
    ],
    scopeHighlights: [
      'Sales mandates on Lucknow-Kanpur, Raebareli & Sultanpur Roads',
      'Structured buyer enquiry & site visit coordination',
      'Property sale & purchase advisory in Lucknow',
      'Integrated post-purchase construction or renovation support',
    ],
    featuredImage: '/src/assets/images/service_real_estate_1797317969802.jpg',
    featuredImageAlt:
      'Illustrative modern residential neighborhood with independent homes',
    gallery: [
      {
        src: '/src/assets/images/service_real_estate_1797317969802.jpg',
        alt: 'Tree-lined upscale residential street with contemporary homes',
        caption: 'Illustrative residential neighborhood setting',
      },
      {
        src: '/src/assets/images/service_residential_construction_1797317969218.jpg',
        alt: 'Independent residence curb appeal showcase',
        caption: 'Illustrative independent property facade',
      },
    ],
  },
];

export function getActiveProjectCategories(): ProjectCategory[] {
  return ALL_PROJECT_CATEGORIES.filter((category) =>
    PROJECTS.some((project) => project.category === category),
  );
}

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
