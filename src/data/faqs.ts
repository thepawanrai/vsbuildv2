export interface FAQItem {
  question: string;
  answer: string;
}

export interface FAQCategoryGroup {
  id: string;
  title: string;
  items: FAQItem[];
}

export const HOME_FAQS: FAQItem[] = [
  {
    question: 'What services does VS Buildscape provide?',
    answer:
      'VS Buildscape provides integrated property solutions across five core verticals: Architecture & Architectural Planning, Residential Construction (including construction with material), Renovation & Remodeling, Interior Design, and Real Estate Mandate, Sale & Purchase services.',
  },
  {
    question: 'Does VS Buildscape provide residential construction with material?',
    answer:
      'Yes. VS Buildscape undertakes residential construction exclusively with material, offering three clear standards: Standard at ₹1,299/sq. ft. (structure only), Premium at ₹1,999/sq. ft. (fully finished), and Luxury at ₹2,599/sq. ft. (luxury furnishing and finishing).',
  },
  {
    question: 'Can I get my existing home renovated?',
    answer:
      'Yes. Our Renovation & Remodeling service covers functional space improvements, civil modifications, modern facade and flooring upgrades, and interior refreshes for existing homes and residential properties.',
  },
  {
    question: 'Does VS Buildscape provide interior design services?',
    answer:
      'Yes. We offer residential interior design covering living rooms, kitchens, bedrooms, space planning, and material coordination to balance aesthetics, comfort, and practical everyday usability.',
  },
  {
    question: 'Can VS Buildscape help me buy or sell property?',
    answer:
      'Yes. Through our Real Estate Services vertical, VS Buildscape executes real estate sales mandates for projects on Lucknow-Kanpur Road, Lucknow-Raebareli Road, and Lucknow-Sultanpur Road, while also assisting owners and buyers with property sales and purchases in Lucknow.',
  },
  {
    question: 'Does VS Buildscape provide architectural planning?',
    answer:
      'Yes. We provide architectural planning, functional floor layouts, space planning, and exterior elevation design concepts tailored to your plot and living requirements.',
  },
  {
    question: 'Where is VS Buildscape located?',
    answer:
      'VS Buildscape (VS Buildtech) has its office at LGF 96 Omaxe Avenue, Lucknow, Uttar Pradesh, India, serving clients across Lucknow and surrounding areas.',
  },
  {
    question: 'How can I estimate my residential construction cost?',
    answer:
      'Use our interactive Home Cost Calculator on the homepage or Residential Construction page (minimum built-up area: 800 sq. ft.) to multiply your total built-up square footage by our Standard (₹1,299/sq. ft.), Premium (₹1,999/sq. ft.), or Luxury (₹2,599/sq. ft.) rates. Final project quotations follow site review and formal written specifications.',
  },
  {
    question: 'How can I request a consultation?',
    answer:
      'You can request a free consultation by submitting the enquiry form on our Contact page or homepage, calling us directly at +91 9919833592, or messaging us on WhatsApp.',
  },
];

export const FAQ_CATEGORIES: FAQCategoryGroup[] = [
  {
    id: 'general',
    title: 'General & Company',
    items: [HOME_FAQS[0], HOME_FAQS[6], HOME_FAQS[8]],
  },
  {
    id: 'architecture-construction',
    title: 'Architecture & Residential Construction',
    items: [
      HOME_FAQS[1],
      HOME_FAQS[5],
      HOME_FAQS[7],
      {
        question: 'Can VS Buildscape handle both architectural design and construction together?',
        answer:
          'Yes. Working with VS Buildscape across architecture, construction, and interiors allows smoother coordination between floor plan decisions, site execution, and material planning.',
      },
    ],
  },
  {
    id: 'renovation-interiors',
    title: 'Renovation & Interior Design',
    items: [
      HOME_FAQS[2],
      HOME_FAQS[3],
      {
        question: 'What determines renovation or interior design project timelines?',
        answer:
          'Timelines depend on the current site condition, structural or civil alterations needed, built-up area, and customization scope. Our Project Management team discusses realistic schedules during consultation.',
      },
    ],
  },
  {
    id: 'real-estate-programs',
    title: 'Real Estate, Referrals & Partnerships',
    items: [
      HOME_FAQS[4],
      {
        question: 'How can I refer a friend or become a Channel Partner?',
        answer:
          'You can submit a referral on our Refer & Earn page or apply through our Become a Channel Partner page. Our Business Development team connects with you directly to explain collaboration terms.',
      },
    ],
  },
];
