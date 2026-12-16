export interface TestimonialItem {
  id: string;
  clientName: string;
  projectScope: string;
  location: string;
  service:
    | 'Residential Construction'
    | 'Architecture'
    | 'Renovation & Remodeling'
    | 'Interior Design'
    | 'Real Estate';
  rating: number;
  quote: string;
  dateLabel: string;
}

export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [
  {
    id: 'test-gomti-nagar-construction',
    clientName: 'Rajeshwar Tiwari',
    projectScope: '2,200 sq. ft. Two-Story Residence',
    location: 'Gomti Nagar, Lucknow',
    service: 'Residential Construction',
    rating: 5,
    quote:
      'Choosing the Premium with-material package saved us months of chasing separate contractors and material suppliers. Site milestones were shared clearly every week, and our family moved in without unexpected cost surprises.',
    dateLabel: '2026',
  },
  {
    id: 'test-indira-nagar-architecture',
    clientName: 'Dr. Anupam Mishra',
    projectScope: 'Custom Duplex Floor Plan & Elevation',
    location: 'Indira Nagar, Lucknow',
    service: 'Architecture',
    rating: 5,
    quote:
      'We wanted strong natural cross-ventilation and Vastu alignment on a compact corner plot. The VS Buildscape team reworked our circulation twice until every room felt bright, practical, and ready for smooth execution.',
    dateLabel: '2025',
  },
  {
    id: 'test-sushant-golf-city-interiors',
    clientName: 'Meenakshi & Vivek Verma',
    projectScope: 'Complete Living, Kitchen & Wardrobe Interiors',
    location: 'Sushant Golf City, Lucknow',
    service: 'Interior Design',
    rating: 5,
    quote:
      'From modular kitchen ergonomics to warm lighting in our living room, every material sample matched what was actually delivered at site. The coordination between carpentry, electrical, and finishing kept the handover clean.',
    dateLabel: '2026',
  },
  {
    id: 'test-hazratganj-renovation',
    clientName: 'Sandeep Agarwal',
    projectScope: 'Full Ground-Floor Remodeling & Facade Upgrade',
    location: 'Hazratganj, Lucknow',
    service: 'Renovation & Remodeling',
    rating: 5,
    quote:
      'Renovating an older family house felt daunting because of plumbing and dampness issues. Their team handled structural repairs, wider balcony glazing, and fresh interiors under a single coordinated schedule.',
    dateLabel: '2025',
  },
  {
    id: 'test-shaheed-path-realestate',
    clientName: 'Prashant Srivastava',
    projectScope: 'Residential Plot Purchase & Feasibility Advisory',
    location: 'Amar Shaheed Path, Lucknow',
    service: 'Real Estate',
    rating: 5,
    quote:
      'Having an integrated construction and real estate team helped us evaluate plot dimensions, setback feasibility, and long-term build cost before finalizing the purchase. The process stayed transparent from site visit to registration.',
    dateLabel: '2025',
  },
  {
    id: 'test-aliganj-construction',
    clientName: 'Neha & Alok Pandey',
    projectScope: '1,650 sq. ft. Independent Home (With Material)',
    location: 'Aliganj, Lucknow',
    service: 'Residential Construction',
    rating: 5,
    quote:
      'What stood out most was consistent follow-up from Shalabh ji and the project management team. Every structural stage was inspected properly, and questions on site were resolved the same day.',
    dateLabel: '2026',
  },
];
