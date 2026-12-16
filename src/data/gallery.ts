import type { ProjectCategory } from './projects';

export interface GalleryItem {
  id: string;
  title: string;
  category: ProjectCategory;
  caption: string;
  image: string;
  alt: string;
  isIllustrative: boolean;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Contemporary Villa Facade Concept',
    category: 'Architecture',
    caption:
      'Illustrative showcase concept: Geometric stone and glass residential elevation at twilight.',
    image: '/src/assets/images/hero_luxury_residence_1797317966313.jpg',
    alt: 'Contemporary luxury residential villa facade with warm recessed lighting',
    isIllustrative: true,
  },
  {
    id: 'gal-2',
    title: 'Blueprint & Scale Model Studio',
    category: 'Architecture',
    caption:
      'Illustrative showcase concept: Floor plan drafting, material samples, and residential scale model.',
    image: '/src/assets/images/service_architecture_studio_1797317967997.jpg',
    alt: 'Architectural blueprints, scale ruler, and residential scale model on drafting table',
    isIllustrative: true,
  },
  {
    id: 'gal-3',
    title: 'Two-Story Residential Elevation',
    category: 'Construction',
    caption:
      'Illustrative showcase concept: Independent two-story residence featuring stone cladding and glass terrace.',
    image:
      '/src/assets/images/service_residential_construction_1797317969218.jpg',
    alt: 'Contemporary two-story Indian residential house exterior',
    isIllustrative: true,
  },
  {
    id: 'gal-4',
    title: 'Sunlit Balcony Living Remodel',
    category: 'Renovation',
    caption:
      'Illustrative showcase concept: Indoor-outdoor living transformation with oak ceiling and wide glazing.',
    image: '/src/assets/images/service_home_renovation_1797317968684.jpg',
    alt: 'Renovated modern living space opening onto sunlit balcony',
    isIllustrative: true,
  },
  {
    id: 'gal-5',
    title: 'Open Living & Modular Kitchen',
    category: 'Interior Design',
    caption:
      'Illustrative showcase concept: Travertine stone, charcoal cabinetry, and warm teak paneling.',
    image: '/src/assets/images/service_interior_design_1797317968794.jpg',
    alt: 'Contemporary living room and open modular kitchen interior',
    isIllustrative: true,
  },
  {
    id: 'gal-6',
    title: 'Modern Residential Neighbourhood',
    category: 'Real Estate',
    caption:
      'Illustrative showcase concept: Upscale tree-lined residential avenue for property advisory & mandates.',
    image: '/src/assets/images/service_real_estate_1797317969802.jpg',
    alt: 'Tree-lined upscale residential street with contemporary homes',
    isIllustrative: true,
  },
];
