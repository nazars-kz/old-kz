/**
 * Seed of the Healthcare industry page, copied verbatim from design/templates/healthcare.html.
 * The review note of the design (“Case details below are sample copy for review”) is left out:
 * the case texts are to be confirmed by the team and edited in the admin.
 */
export const HEALTHCARE_INDUSTRY = {
  order: 1,
  navLabel: 'Healthcare',
  icon: 'healthcare',
  title: 'Healthcare UI/UX design',
  description:
    'Healthcare UI/UX design for web apps, dashboards and mobile apps for doctors, clinic managers and patients. Partner-led design for complex products.',
  cardTitle: 'Healthcare',
  cardText: 'Web apps, dashboards and mobile apps for doctors, clinic managers and patients',

  heroTitle: 'Healthcare UI/UX design\nfor *complex* products',
  heroText:
    'K&Z Design is a UI/UX design agency that leads the design of healthcare web apps, dashboards and mobile apps for doctors, clinic managers and patients. Multiple user roles, sensitive data and interconnected workflows become one coherent experience.',
  heroLines: 'pulse',
  heroSecondary: 'Explore healthcare work',

  casesTitle: 'Healthcare UI/UX design case studies',
  casesText:
    'Good design comes down to making the right decisions. For each case: what we designed, which problem it solved, and what changed.',
  cases: [
    {
      image: {
        asset: 'ed-case-mynqs.webp',
        alt: 'MyNQS injury registry platform dashboard on a laptop',
      },
      tag: 'Injury registry platform · Web',
      name: 'MyNQS',
      did: 'UX and UI for a web registry platform: worklists, record search, submissions and reporting, plus the workflow logic behind them.',
      problem:
        'Teams entered and checked injury records across scattered screens, so data entry was slow and easy to get wrong.',
      result:
        'One clear flow from intake to submission, delivered on time, with a design system for the development team.',
      caseSlug: '',
    },
    {
      image: {
        asset: 'ed-case-signature-pharmacy.webp',
        alt: 'Signature Pharmacy dashboard on a laptop and delivery app on a phone',
      },
      tag: 'Order management and delivery · Web & mobile',
      name: 'Signature Pharmacy',
      did: 'A SaaS web dashboard for pharmacy managers and a mobile app for delivery drivers, built on one design system.',
      problem:
        'Orders, refunds and deliveries lived in different places, so managers had no single view of revenue and order status.',
      result:
        'In the client’s words, the system “looked better and completed the job more efficiently”.',
      caseSlug: '',
    },
    {
      image: {
        asset: 'ed-case-persuasion-systems.webp',
        alt: 'Persuasion Systems healthcare CRM dashboard on a laptop',
      },
      tag: 'CRM for healthcare · Web',
      name: 'Persuasion Systems',
      did: 'A web platform for healthcare sales teams: patient lists, scheduling, patient analysis and location reporting.',
      problem:
        'Sales reps had to qualify and follow up patients quickly, with data spread across imports and spreadsheets.',
      result:
        'An interface the client called intuitive and visually appealing, which exceeded their expectations.',
      caseSlug: '',
    },
    {
      image: {
        asset: 'ed-case-listen-upp.webp',
        alt: 'Listen Upp mental health app screens on two phones',
      },
      tag: 'Mental health app · Mobile',
      name: 'Listen Upp',
      did: 'A mobile app where people talk to trained listeners: matching, profiles, calls and chat.',
      problem:
        'People looking for support needed a safe and simple way to find a listener and start talking.',
      result: 'A calm, friendly product ready for launch on iOS and Android.',
      caseSlug: '',
    },
  ],

  problemsTitle: 'Where healthcare products get complex',
  problems: [
    {
      title: 'No time to learn',
      text: 'Staff use the product between patients. Every extra step costs minutes.',
    },
    { title: 'Messy data', text: 'Notes, scans and records come in different formats.' },
    { title: 'Security friction', text: 'Roles and consent get added on top of the interface.' },
    {
      title: 'Web vs mobile',
      text: 'The same task works differently at the desk and on the phone.',
    },
    { title: 'Legacy screens', text: 'New features land on old layouts with every release.' },
  ],

  specificsTitle: 'What we take into account in healthcare',
  specificsText:
    'We design with implementation and long-term growth in mind. Regulations, user roles and workflows shape every decision.',
  specifics: [
    {
      title: 'Regulations',
      text: 'Data security and compliance are part of the design from the first wireframe. Exact requirements are agreed at the discovery stage.',
    },
    {
      title: 'User roles',
      text: 'Each role gets its own flows and permissions.',
      tags: ['Doctors', 'Nurses', 'Clinic managers', 'Pharmacists', 'Patients', 'Admins'].join(
        '\n',
      ),
    },
    {
      title: 'Typical features',
      text: '',
      tags: [
        'Patient records',
        'Registries',
        'Reporting dashboards',
        'Order management',
        'Delivery',
        'Scheduling',
        'CRM',
        'AI assistance',
      ].join('\n'),
    },
  ],

  reviewsTitle: 'What healthcare teams say about working with us',
  reviews: [
    {
      quote:
        'They understood our vision and helped bring it to life through *exceptional UI/UX design*.',
      photo: { asset: 'testi-mark-feinberg.webp', alt: 'Mark Feinberg' },
      name: 'Mark Feinberg',
      role: 'CEO, National Quality Systems',
      caseName: 'MyNQS',
      caseImage: { asset: 'testi-case-mynqs.webp', alt: 'MyNQS project' },
      caseSlug: '',
    },
    {
      quote:
        'System design looked better and completed the job more efficiently. They delivered items on time and they were *very responsive* to details and feedback.',
      photo: { asset: 'testi-reece-samani.jpg', alt: 'Reece Samani' },
      name: 'Reece Samani',
      role: 'Founder & Director, Signature Pharmacy',
      caseName: 'Signature Pharmacy',
      caseImage: {
        asset: 'testi-case-signature-pharmacy.jpg',
        alt: 'Signature Pharmacy project',
      },
      caseSlug: '',
    },
    {
      quote:
        'From the start, they demonstrated a *strong understanding of our needs* and provided valuable insights that improved our initial concept.',
      photo: { asset: 'testi-joe.webp', alt: 'Joe' },
      name: 'Joe',
      role: 'COO, Persuasion Systems',
      caseName: 'Persuasion Systems',
      caseImage: {
        asset: 'testi-case-persuasion-systems.webp',
        alt: 'Persuasion Systems project',
      },
      caseSlug: '',
    },
  ],

  typesTitle: 'Healthcare products we design',
  types: [
    {
      title: 'Registry and data platforms',
      text: 'Data-heavy web platforms where medical data is collected, reviewed and reported.',
    },
    {
      title: 'Pharmacy and delivery software',
      text: 'Order management and delivery on web and mobile.',
    },
    { title: 'Healthcare CRM', text: 'CRM platforms for healthcare sales teams.' },
    { title: 'Mental health apps', text: 'Mobile apps for support and community.' },
  ],

  faqTitle: 'FAQ: healthcare UI/UX design',
  faq: [
    {
      question: 'What healthcare products do you design?',
      answer:
        'Web interfaces and mobile applications for doctors, clinic managers and patients: registry and data platforms, pharmacy order management and delivery software, healthcare CRM, and mental health apps.',
    },
    {
      question: 'Do you design both web and mobile healthcare apps?',
      answer:
        'Yes. We often design a product as a web app plus a mobile app with one design system for both, like Signature Pharmacy.',
    },
    {
      question: 'How do you handle data security and compliance?',
      answer:
        'Roles, permissions and sensitive data are planned in the UX from the first wireframe, and the exact regulatory requirements are agreed with your team at the discovery stage.',
    },
    {
      question: 'Can you redesign a legacy healthcare system?',
      answer:
        'Yes. We start with a UX/UI audit of the existing product and feedback from users and stakeholders, then prioritize improvements by UX impact, business goals and implementation effort.',
    },
  ],

  ctaTitle: 'Discuss your healthcare product directly with a partner',

  exploreTitle: 'Services, platforms and other industries',
  exploreServicesLabel: 'Services for healthcare',
  exploreServices: [
    {
      title: 'Product redesign',
      text: 'UI/UX redesign of complex healthcare products',
    },
    {
      title: 'Pre-launch product design',
      text: 'From idea to a product ready for launch',
    },
    { title: 'UX audit', text: 'UX audit of existing healthcare products' },
    { title: 'Design systems', text: 'Components your developers can build from' },
    { title: 'Team extension', text: 'Senior designers inside your team' },
  ],
  exploreIndustries: [
    { icon: 'logistics', label: 'Logistics Software' },
    { icon: 'fintech', label: 'Fintech' },
    { icon: 'hr', label: 'HR' },
    { icon: 'ai', label: 'AI' },
    { icon: 'energy', label: 'Energy' },
    { icon: 'sales', label: 'Sales' },
    { icon: 'proptech', label: 'Proptech' },
    { icon: 'social', label: 'Social media & Networking' },
    { icon: 'marketing', label: 'Marketing' },
    { icon: 'retail', label: 'Retail & Omnichannel' },
    { icon: 'web3', label: 'Web3' },
  ],
} as const;
