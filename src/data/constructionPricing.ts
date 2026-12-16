export type ConstructionTierId = 'standard' | 'premium' | 'luxury';

export interface ConstructionTier {
  id: ConstructionTierId;
  number: string;
  name: string;
  ratePerSqFt: number;
  scopeTitle: string;
  summary: string;
  featured?: boolean;
  highlights: string[];
}

export const CONSTRUCTION_PRICING_TIERS: ConstructionTier[] = [
  {
    id: 'standard',
    number: '01',
    name: 'Standard',
    ratePerSqFt: 1299,
    scopeTitle: 'Structure Only (With Material)',
    summary:
      'Residential construction with material covering complete structural execution from foundation through RCC framing and masonry.',
    highlights: [
      'Complete structural RCC framework & civil construction with material',
      'Foundation, columns, beams, brickwork & roof slab execution',
      'Dedicated site supervision & milestone coordination',
      'Ideal for homeowners managing interior finishing separately',
    ],
  },
  {
    id: 'premium',
    number: '02',
    name: 'Premium',
    ratePerSqFt: 1999,
    scopeTitle: 'Fully Finished (With Material)',
    summary:
      'Complete turnkey residential construction with material from structural shell through full interior & exterior finishing.',
    featured: true,
    highlights: [
      'Complete civil structure + end-to-end residential finishing',
      'Flooring, plastering, painting, plumbing & electrical execution',
      'Doors, windows & functional fittings included with material',
      'Single-point project coordination until final handover',
    ],
  },
  {
    id: 'luxury',
    number: '03',
    name: 'Luxury',
    ratePerSqFt: 2599,
    scopeTitle: 'Luxury Furnishing & Finishing (With Material)',
    summary:
      'Top-tier turnkey residential construction with material featuring luxury-category finishing and custom furnishing across your residence.',
    highlights: [
      'Complete civil & structural build with material execution',
      'Luxury-category architectural & interior surface finishes',
      'Integrated furnishing & finishing in the luxury category',
      'Coordinated design, project management & CRM support',
    ],
  },
];

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatInrShort(amount: number): string {
  if (amount >= 10_000_000) {
    return `₹${(amount / 10_000_000).toFixed(2)} Cr`;
  }
  if (amount >= 100_000) {
    return `₹${(amount / 100_000).toFixed(2)} Lakhs`;
  }
  return formatInr(amount);
}
