/**
 * Seed of the SaaS platform page, copied verbatim from design/templates/saas.html.
 * Review notes of the design ("sample copy", "Result to confirm with the team") are left out:
 * an empty result is not shown on the site.
 */
export const SAAS_PLATFORM = {
  order: 1,
  navLabel: 'SaaS & web apps',
  menuTitle: 'SaaS web apps',
  menuImage: { asset: 'menu-saas.webp', alt: 'SaaS web apps' },
  title: 'SaaS UI/UX design agency',
  description:
    'SaaS UI/UX design for web apps, dashboards and B2B software. Partner-led design, design systems your developers can build from.',
  pillLabel: 'Saas',
  homeTitle: 'SaaS web apps',
  homeText:
    'Business needs & industry specifics driven design with strong information architecture & design system foundation that creates the best solution for your users and easy big deals for your sales team.',
  homeItems: [
    'Web Application UX design',
    'Software design',
    'User Flows optimization',
    'Design System UI design',
    'Dashboard & Analytics design',
    'User research & prototype testing',
  ],
  cardTitle: 'SaaS & web apps',
  cardText: 'SaaS UI/UX design for web apps, dashboards and B2B software',

  heroTitle: '*SaaS* UI/UX\ndesign agency',
  heroText:
    'SaaS UI/UX design for web apps, dashboards and B2B software. We lead the design of complex ERPs, CRMs and data-heavy platforms with multiple user roles and interconnected workflows, so your developers can build with confidence.',
  heroLines: 'growth',
  heroSecondary: 'Explore our work',

  casesTitle: 'SaaS UI/UX design case studies',
  casesText:
    'Good design comes down to making the right decisions. For each case: the product, the problem we solved, and the result.',
  cases: [
    {
      image: {
        asset: 'ed-case-vidsprint.webp',
        alt: 'VidSprint project dashboard for creative briefs',
      },
      tag: 'Order management & CRM for marketing agencies · SaaS · Web',
      name: 'VidSprint',
      did: 'A SaaS platform for creative production: briefs, projects, approvals and delivery status in one dashboard.',
      problem:
        'Agencies tracked briefs and revisions across email and chats, so status and follow-ups got lost.',
      result: 'In the client’s words, “the quality of the work is top-notch”.',
      caseSlug: '',
    },
    {
      image: {
        asset: 'ed-case-signal-sigma.webp',
        alt: 'Signal Sigma investment strategy platform on a laptop',
      },
      tag: 'Investment strategy platform · Fintech · Web',
      name: 'Signal Sigma',
      did: 'The frontend of an investment strategy platform: screeners, watchlists, charts and fundamentals, with detailed Figma layouts and documentation.',
      problem: 'Complex financial tools had to work for both novice and expert users.',
      result:
        '+40% average session duration, +25% onboarding completion, NPS 85, and 30% less frontend implementation time.',
      caseSlug: 'signal-sigma',
    },
    {
      image: {
        asset: 'ed-case-printbuy.webp',
        alt: 'PrintBuy dashboard with invoices and revenue chart',
      },
      tag: 'Service for the car wrapping business · SaaS · Web',
      name: 'PrintBuy',
      did: 'A SaaS web app for car wrapping businesses: dashboard, schedules, clients, estimates, invoices and payments.',
      problem:
        'Studios ran jobs, quotes and invoices in separate tools, with no clear view of cash flow.',
      result: '',
      caseSlug: 'printbuy',
    },
    {
      image: {
        asset: 'ed-case-hr-hub.webp',
        alt: 'HR Hub employee scheduling on a tablet and a phone',
      },
      tag: 'Employee management · SaaS · Web & mobile',
      name: 'HR Hub',
      did: 'A SaaS web and mobile app for employee management: schedules, shifts, timesheets and team profiles.',
      problem: 'Managers planned shifts in spreadsheets, so changes were slow to reach the team.',
      result: '',
      caseSlug: '',
    },
  ],

  problemsTitle: 'Typical problems of SaaS products',
  problems: [
    {
      title: 'Slow onboarding',
      text: 'New users do not reach the first value and leave during the trial.',
    },
    {
      title: 'Feature overload',
      text: 'Every release adds screens, and the core flows get harder to find.',
    },
    {
      title: 'Data without answers',
      text: 'Dashboards show numbers, but users cannot see what to do next.',
    },
    {
      title: 'Roles and permissions',
      text: 'One interface has to work for admins, managers and everyday users.',
    },
    {
      title: 'Inconsistent UI',
      text: 'Without a design system each new feature looks and behaves differently.',
    },
  ],

  expertiseTitle: 'Where our SaaS design expertise goes deep',
  expertise: [
    {
      title: 'Dashboard and data-heavy interface design',
      text: 'Analytics, reporting and operational dashboards that turn large amounts of data into clear decisions.',
    },
    {
      title: 'Enterprise software: ERP and CRM design',
      text: 'Complex B2B systems with many roles, permissions and workflows. Both founders led design for US ERP and CRM products.',
    },
    {
      title: 'Design systems your developers can use',
      text: 'Component libraries built on Tailwind, Material UI, shadcn and other tools your team already uses.',
    },
    {
      title: 'UX audit of existing SaaS products',
      text: 'Key flows reviewed against heuristics, analytics and user feedback. Issues ranked by UX impact and effort.',
    },
  ],

  specificsTitle: 'What is specific about SaaS design',
  specificsText:
    'Complex SaaS products are used every day and evolve with every release. We design with implementation and long-term growth in mind.',
  specifics: [
    {
      title: 'Data density',
      text: 'Tables, filters and charts stay readable when the data grows.',
    },
    {
      title: 'Many roles, one product',
      text: 'Each role sees its own tasks, without a separate interface for everyone.',
    },
    {
      title: 'Consistency & scale',
      text: 'Components match the library your developers use, so new features do not break the UI.',
    },
  ],

  servicesTitle: 'Services for SaaS products',
  services: [
    { title: 'Product redesign', text: 'Redesign of complex SaaS and B2B products' },
    { title: 'Pre-launch product design', text: 'From idea to a product ready for launch' },
    { title: 'UX audit', text: 'Issues ranked by UX impact and effort' },
    { title: 'Design systems', text: 'Components your developers can build from' },
    { title: 'Team extension', text: 'Senior designers inside your team' },
  ],

  processTitle: 'Our SaaS design process',
  processText:
    'Where we start depends on your product stage. What follows is the same for every project.',
  processQuestion: 'Where is your product now?',
  stages: [
    {
      name: 'New product',
      text: 'You are building a new SaaS product.',
      step1Title: 'Discovery',
      step1Text: 'Business goals, target audience, requirements and competitors.',
      step2Title: 'UX architecture',
      step2Text: 'Information architecture, key user flows and wireframes.',
    },
    {
      name: 'Redesign',
      text: 'Your product works, but users struggle with it.',
      step1Title: 'UX/UI audit',
      step1Text: 'Usability gaps, plus feedback from users and stakeholders.',
      step2Title: 'Prioritization',
      step2Text: 'Improvements ranked by UX impact, business goals and implementation effort.',
    },
    {
      name: 'New features',
      text: 'You add new features to a live product.',
      step1Title: 'Requirements',
      step1Text: 'Feature goals, technical constraints and existing product logic.',
      step2Title: 'UX exploration',
      step2Text: 'Alternative solutions that fit how your product already works.',
    },
  ],
  processDivider: 'Then, for every project',
  steps: [
    {
      title: 'AI UX prototyping',
      text: 'Clickable prototypes validate flows and compare solutions before UI work starts.',
    },
    {
      title: 'Handcrafted UI',
      text: 'Our designers create the look & feel and high-fidelity screens: a new visual language, a redesigned one, or new screens within your design system.',
    },
    {
      title: 'AI interactive prototyping',
      text: 'Close-to-life prototypes with transitions, scroll behavior and animations, so you see the product before development.',
    },
    {
      title: 'Iterations & handoff',
      text: 'Feedback, all states and edge cases, documented components, development-ready Figma files and prototype HTML files.',
    },
  ],

  industriesTitle: 'SaaS industries we have worked with',
  industries: [
    { icon: 'healthcare', label: 'Healthcare' },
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

  reviewsTitle: 'What SaaS teams say about working with us',
  reviews: [
    {
      quote:
        'The quality of the work is *top-notch*, while the communication and responses *were excellent*.',
      photo: { asset: 'ed-review-benn-eames.webp', alt: 'Benn Eames' },
      name: 'Benn Eames',
      role: 'CEO, VidSprint',
      caseName: 'VidSprint',
      caseImage: { asset: 'testi-case-vidsprint.jpg', alt: 'VidSprint project dashboard' },
      caseSlug: '',
    },
    {
      quote:
        'Our developers were provided a *great UI design* in Figma that was easy to implement. They have a fantastic *ability to listen* to our business problems.',
      photo: { asset: 'ed-review-mike-hapner.webp', alt: 'Mike Hapner' },
      name: 'Mike Hapner',
      role: 'CTO, Valorian Solutions',
      caseName: 'Valorian',
      caseSlug: '',
    },
    {
      quote:
        'From the very beginning, the team took the time to ensure they *fully understood* the problem we were solving. *This set the foundation* for the design process.',
      photo: { asset: 'ed-review-kwabena-osei-larbi.webp', alt: 'Kwabena Osei-Larbi' },
      name: 'Kwabena Osei-Larbi',
      role: 'Founder, 2step',
      caseName: '2step',
      caseSlug: '',
    },
  ],

  faqTitle: 'FAQ: SaaS UI/UX design',
  faq: [
    {
      question: 'What does a SaaS UI/UX design agency do?',
      answer:
        'We design the interface of your software product: user research, information architecture, user flows, wireframes, high-fidelity Figma designs, prototypes and a design system.',
    },
    {
      question: 'Can you redesign an existing SaaS product?',
      answer:
        'Yes. We often redesign SaaS products to improve UX, make the interface consistent, help it scale, reduce churn and increase NPS. We usually start with a UX audit to find what to fix first.',
    },
    {
      question: 'Do you design dashboards and data-heavy interfaces?',
      answer:
        'Yes. We have strong experience designing analytics, dashboards and information-dense platforms for fintech, healthcare, logistics and HR products.',
    },
    {
      question: 'How do you hand off designs to developers?',
      answer:
        'We deliver Figma files organized by flows, with inline documentation and a design system based on your developers’ libraries. Then we run handoff Q&A sessions and support the team during implementation.',
    },
  ],

  ctaTitle: 'Discuss your SaaS product directly with a partner',
  otherTitle: 'Other platforms',
} as const;
