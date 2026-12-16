export interface TeamMember {
  id: string;
  name: string;
  role: string;
  experienceBadge?: string;
  image: string;
  imageAlt: string;
  description: string;
  focusAreas: string[];
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'shalabh-asanshu',
    name: 'Shalabh Asanshu',
    role: 'Founder & CEO',
    experienceBadge: '10 Years in Real Estate',
    image: '/images/team/shalabh-asanshu.png',
    imageAlt: 'Shalabh Asanshu, Founder and CEO of VS Buildscape',
    description:
      "With a decade of experience in the real estate industry, Shalabh Asanshu leads VS Buildscape's vision, strategic direction, and commitment to delivering integrated property solutions.",
    focusAreas: [
      'Strategic Leadership',
      'Real Estate Advisory',
      'Integrated Property Solutions',
    ],
  },
  {
    id: 'anita-singh',
    name: 'Anita Singh',
    role: 'Business Development Manager',
    image: '/images/team/anita-singh.png',
    imageAlt: 'Anita Singh, Business Development Manager at VS Buildscape',
    description:
      'Responsible for business development, client engagement, and identifying opportunities to build meaningful business relationships.',
    focusAreas: [
      'Client Engagement',
      'Business Partnerships',
      'Opportunity Development',
    ],
  },
  {
    id: 'shailendra-kumar',
    name: 'Shailendra Kumar',
    role: 'Project Manager',
    image: '/images/team/shailendra-kumar.png',
    imageAlt: 'Shailendra Kumar, Project Manager at VS Buildscape',
    description:
      'Responsible for project coordination, planning, execution oversight, and communication across project activities.',
    focusAreas: [
      'Project Coordination',
      'Execution Oversight',
      'Milestone Planning',
    ],
  },
  {
    id: 'manisha-kumari',
    name: 'Manisha Kumari',
    role: 'Customer Relationship Manager',
    image: '/images/team/manisha-kumari.png',
    imageAlt: 'Manisha Kumari, Customer Relationship Manager at VS Buildscape',
    description:
      'Responsible for customer communication, enquiry coordination, and maintaining positive customer relationships throughout the engagement.',
    focusAreas: [
      'Customer Communication',
      'Enquiry Coordination',
      'Client Experience',
    ],
  },
];
