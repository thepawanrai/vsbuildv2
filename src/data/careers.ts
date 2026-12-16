export interface CareerOpportunity {
  id: string;
  title: string;
  department: string;
  location: string;
  engagementType: string;
  summary: string;
  responsibilities: string[];
}

export const CAREER_OPPORTUNITIES: CareerOpportunity[] = [
  {
    id: 'site-project-coordinator',
    title: 'Site Engineer / Project Coordinator',
    department: 'Residential Construction & Execution',
    location: 'Lucknow, Uttar Pradesh',
    engagementType: 'Full-Time · On-Site',
    summary:
      'Support day-to-day site supervision, material tracking, contractor coordination, and quality checks across residential construction and renovation projects.',
    responsibilities: [
      'Monitor daily site progress against architectural and structural plans',
      'Coordinate material deliveries and workmanship milestones with the Project Manager',
      'Prepare clear site progress updates for internal review and client communication',
    ],
  },
  {
    id: 'architectural-designer',
    title: 'Architect / CAD & Space Planner',
    department: 'Architecture & Interior Planning',
    location: 'Lucknow, Uttar Pradesh',
    engagementType: 'Full-Time / Project Collaboration',
    summary:
      'Develop residential floor plans, elevation concepts, working drawings, and interior space layouts tailored to client briefs.',
    responsibilities: [
      'Translate plot parameters and client requirements into practical residential layouts',
      'Prepare elevation concepts and coordinated interior working drawings',
      'Collaborate closely with site execution teams for buildable detailing',
    ],
  },
  {
    id: 'business-development-executive',
    title: 'Business Development Executive',
    department: 'Business Development & Real Estate',
    location: 'Lucknow, Uttar Pradesh',
    engagementType: 'Full-Time',
    summary:
      'Engage prospective homeowners, property owners, and channel associates across Lucknow to connect enquiries with our five service verticals.',
    responsibilities: [
      'Follow up on residential construction, renovation, interior, and real estate enquiries',
      'Conduct initial requirement discussions and coordinate client meetings',
      'Build lasting local partnerships with property owners and associates',
    ],
  },
  {
    id: 'client-relationship-coordinator',
    title: 'Client Relationship Coordinator',
    department: 'Customer Relationships',
    location: 'Lucknow, Uttar Pradesh',
    engagementType: 'Full-Time',
    summary:
      'Assist customers from first enquiry through consultation scheduling and ongoing engagement updates.',
    responsibilities: [
      'Coordinate phone, WhatsApp, and website enquiry follow-ups promptly',
      'Maintain structured client communication throughout project lifecycles',
      'Support customer feedback collection and post-consultation coordination',
    ],
  },
];
