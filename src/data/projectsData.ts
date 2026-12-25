export interface ProjectScreenshot {
  title: string;
  caption: string;
  imageUrl?: string;
  type: 'admin' | 'corporate' | 'portal' | 'catalog';
}

export interface ProjectData {
  slug: string;
  client: string;
  title: string;
  metaTitle?: string;
  metaDescription?: string;
  h1?: string;
  tag: string;
  category: string;
  filterCategories: string[];
  oneLine: string;
  summary: string;
  /** Empty when there is no public site to open. */
  liveUrl: string;
  imageUrl: string;
  /** Colour of the project's card and case study header. */
  tone: 'sun' | 'sky' | 'lilac' | 'coral' | 'blue';
  industry: string;
  scope: string;
  stack: string[];
  year: string;
  overview: string[];
  challenge: string;
  whatWeBuilt: {
    frontend: string[];
    backend: string[];
    modules?: { name: string; desc: string }[];
  };
  technicalApproach: string;
  screenshots: ProjectScreenshot[];
  outcome: string;
  whatThisDemonstrates?: string;
  relatedServices?: { name: string; path: string }[];
  relatedProjects?: { name: string; slug: string; desc: string }[];
  prevSlug: string;
  nextSlug: string;
}

export const projectsData: ProjectData[] = [
  {
    slug: 'cravio-food-delivery-platform',
    client: 'Quick Bite',
    title: 'Quick Bite — Food Delivery Platform Case Study | Digistellar',
    metaTitle: 'Quick Bite — Food Delivery Platform Case Study | Digistellar',
    metaDescription: 'How we built Quick Bite: food delivery apps for customers, restaurants and riders, with a web console for live orders, payments and city reports.',
    h1: 'Quick Bite',
    tag: 'Web Development · Operations Console · SaaS',
    category: 'Admin Dashboards',
    filterCategories: ['Web Development', 'Admin Dashboards'],
    oneLine: 'How we built Quick Bite: a multi-city food delivery platform with a full operations console — live order tracking, per-city reporting, payments and settlements.',
    summary: 'How we built Quick Bite: a multi-city food delivery platform with a full operations console — live order tracking, per-city reporting, payments and settlements.',
    liveUrl: '',
    imageUrl: '/images/home/quick-bite-cover.webp',
    tone: 'sun',
    industry: 'Food Tech, On-Demand Logistics & Marketplace Platforms',
    scope: 'Full-Stack Architecture, Customer Frontend, Multi-City Operations Console, RBAC & Financial Settlements',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Server-Side Rendering (SSR)', 'Role-Based Access Control (RBAC)', 'REST APIs'],
    year: '2025 – 2026',
    overview: [
      'Quick Bite is a food delivery platform operating across four cities. Unlike a single-audience website, it is a three-sided marketplace: customers ordering food, restaurants receiving and fulfilling those orders, and delivery partners moving between them. Each side needs a different interface, and all three need to stay in sync in real time.',
      'We built the customer-facing frontend, the backend services underneath it, and the internal operations console the team uses to run the business day to day.',
      'In high-velocity urban logistics, managing on-demand meal delivery is not merely about presenting digital menus. It requires orchestrating time-sensitive dispatches, monitoring rider availability across zones, resolving payment authorization hiccups, and keeping accounting ledgers synchronized. Digistellar engineered the centralized architecture that makes multi-city operations sustainable.'
    ],
    challenge: 'A food delivery business does not fail because the ordering screen looks wrong. It fails in the operational gaps — an order stuck between kitchen and driver, a payment that silently failed, a city quietly running a cancellation rate nobody noticed until the month closed. The requirement was an internal console that surfaces problems while they are still fixable, not a dashboard that reports them afterwards.',
    whatWeBuilt: {
      frontend: [
        'Live operations dashboard: Real-time orders currently in flight, orders today, revenue today, average delivery time, cancellation rate and drivers online — each accompanied by historical trend context so a number can be immediately assessed as healthy or abnormal at a glance.',
        'A "needs attention" queue: The dashboard\'s most critical element. Rather than forcing staff to hunt through disparate logs and reports, it actively aggregates and bubbles up what is currently wrong — failed payments, delayed kitchen confirmations, and stalled orders — as an actionable, high-priority triage list.',
        'Operations modules: Deep administrative tooling for Orders, Customers, Restaurants, Food Catalog, and Delivery Partners, each equipped with instant keyword search, contextual filtering, and detailed status timelines.',
        'Global search bar: Omnipresent keyboard-driven search (CMD+K / CTRL+K) spanning orders, customers, and restaurants, allowing support and dispatch agents to access records in under two seconds.'
      ],
      backend: [
        'Finance & Settlements: Automated reconciliation pipelines for restaurant payouts, refund debits, and failed-payment recovery. Platform revenue is reported net of customer refunds, because gross revenue on a delivery platform with cancellations is a dangerously misleading metric to steer operations with.',
        'Per-city reporting: Granular performance segmentation breaking down orders, net revenue, cancellation percentages, and average turnaround times across Pune, Mumbai, Delhi NCR, and Chennai — giving leadership immediate clarity on which territory is thriving and which requires dispatch intervention.',
        'Role and city scoped access (RBAC): Hardened authentication where staff sign in and access strictly what their operational role and assigned metropolitan geography permit. A regional city manager in Pune cannot view or alter Chennai\'s financial payouts. Scoping is enforced at the data layer rather than just cosmetically hidden in the UI.',
        'Growth & moderation tools: Integrated modules for Marketing campaigns, operational analytics, and customer Reviews & Ratings moderation to safeguard platform trust.'
      ],
      modules: [
        { name: 'Live Operations Dashboard', desc: 'Active orders in flight, daily volume, net revenue, delivery turnaround benchmarks, real-time driver availability, and system trend indicators.' },
        { name: 'Needs Attention Queue', desc: 'Automated triage prioritizing stalled orders, unconfirmed kitchen tickets, and payment gateway drops before they escalate to customer complaints.' },
        { name: 'Operations Modules', desc: 'Unified management for Orders, Customers, Restaurants, Food Catalog, and Delivery Partners with deep inspection views.' },
        { name: 'Finance & Merchant Settlements', desc: 'Restaurant partner payouts, commission accounting, net revenue auditing after refund subtractions, and failed transaction tracking.' },
        { name: 'Per-City Regional Reporting', desc: 'Isolated telemetry evaluating Pune, Mumbai, Delhi NCR, and Chennai order volume, turnaround speed, and regional profitability.' },
        { name: 'Role-Based Access Control (RBAC)', desc: 'City-scoped data boundaries and role permissions implemented securely at the service layer.' },
        { name: 'Growth & Moderation Tools', desc: 'Promotional discount campaigns, review verification, driver ratings, and customer retention metrics.' },
        { name: 'Global Command Bar', desc: 'Instant hotkey search (CMD+K) accelerating dispatcher workflows across hundreds of daily operational records.' }
      ]
    },
    technicalApproach: 'Built on Next.js and React with server-side rendering, so the console loads fast even on the slower cellular and hotspot connections field staff often work from. Twelve distinct modules share one design system, so a new section looks and behaves like every existing one and staff do not have to relearn the interface. Authentication is role-based with city-level scoping applied at the data layer rather than hidden in the UI — the correct place for it, since hiding a menu item is not access control.',
    screenshots: [
      {
        title: 'Quick Bite Customer, Restaurant and Rider Apps',
        caption: 'Ordering and payment in the customer app, order handling in the restaurant app, and earnings in the rider app. Shown with sample restaurants and orders.',
        imageUrl: '/images/home/quick-bite-cover.webp',
        type: 'admin'
      }
    ],
    outcome: 'Quick Bite\'s team runs a multi-city operation from one interface — tracking live orders, catching failed payments the day they happen, settling restaurant payouts, and comparing city performance without exporting anything to a spreadsheet.',
    whatThisDemonstrates: 'Most agency portfolios contain brochure websites. This is an operational platform with real financial flows, live data, multi-tenant access control and reporting a business makes decisions on. If you need something closer to software than to a website, this is the relevant reference.',
    relatedServices: [
      { name: 'Mobile App Development in Hyderabad', path: '/mobile-app-development-company-in-hyderabad' },
      { name: 'Website Design & Custom Web Development', path: '/website-design-and-development' },
      { name: 'Transparent Web Development & Application Pricing', path: '/pricing' }
    ],
    relatedProjects: [
      { name: 'Reymedic Healthcare', slug: 'reymedic', desc: 'Server-rendered corporate healthcare and medical supplies catalog.' },
      { name: 'Rapid Care Pharma', slug: 'rapid-care-pharma', desc: 'Corporate pharmaceutical formulations and commercial inquiry portal.' }
    ],
    prevSlug: 'rapid-care-pharma',
    nextSlug: 'reymedic'
  },
  {
    slug: 'reymedic',
    client: 'Reymedic Healthcare',
    metaTitle: 'Reymedic Healthcare Website Case Study | Digistellar',
    metaDescription: 'How we built the Reymedic Healthcare website: a pharmaceutical catalogue that Google can read and buyers can search.',
    title: 'Reymedic — Corporate Pharmaceutical Platform & Medical Supplies Catalog',
    tag: 'Web Development · Pharma & Healthcare',
    category: 'Pharma & Healthcare',
    filterCategories: ['Web Development', 'Pharma & Healthcare'],
    oneLine: 'A server-rendered corporate pharmaceutical platform featuring structured catalog discovery and full search engine optimization.',
    summary: 'A fully server-rendered corporate website built for a pharmaceutical and medical supplies provider, engineered with complete meta architectures for search engine discovery.',
    liveUrl: 'https://www.reymedic.com/',
    imageUrl: '/images/work/reymedic.webp',
    tone: 'sky',
    industry: 'Pharmaceuticals & Medical Equipment',
    scope: 'Server-Rendered Corporate Website, Medical Catalog Architecture, SEO Infrastructure',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Server-Side Rendering (SSR)', 'Semantic Schema Markup'],
    year: '2025',
    overview: [
      'Reymedic Healthcare is an established provider of high-grade pharmaceutical formulations, medical consumables, and hospital supplies servicing healthcare institutions, corporate distributors, and pharmacies.',
      'In the healthcare sector, institutional buyers require verifiable product specifications, regulatory compliance notices, and clear trust credentials before placing high-volume inquiries.',
      'Digistellar architected and developed a fast, server-rendered digital presence that organizes Reymedic’s extensive medical product range, communicates corporate credibility, and enables commercial distributors to submit structured procurement inquiries.'
    ],
    challenge: 'Many healthcare websites rely on generic CMS templates or client-only SPAs that fail to render full HTML payloads on initial crawl. This results in empty shells, missing Open Graph previews on messaging channels, and sluggish search indexing. Reymedic needed instantaneous page loads, complete server-side HTML generation, and clear product categorization.',
    whatWeBuilt: {
      frontend: [
        'Fully responsive corporate layout featuring institutional trust cues, medical accreditation badges, and clean typography',
        'Structured product catalog categorized by therapeutic segments, hospital supplies, and consumable grades',
        'Dedicated Why Choose REYMEDIC validation block detailing quality assurance, cold-chain handling, and delivery reliability',
        'Streamlined multi-step RFQ (Request for Quote) inquiry forms tailored for institutional procurement managers'
      ],
      backend: [
        'Server-Side Rendering (SSR) via Next.js delivering complete 57 KB raw HTML responses on first byte for immediate search indexing',
        'Complete Open Graph, Twitter Cards, and canonical meta tag implementations on every page route',
        'Schema.org MedicalBusiness and Product structured data markup for Google rich snippets',
        'Direct inquiry email routing with input sanitization and spam filtering'
      ]
    },
    technicalApproach: 'We chose Next.js server-side rendering to ensure every product specification, therapeutic tag, and corporate credential is fully pre-rendered in the initial HTML payload. This maximizes discoverability on Google search while providing instant page transitions for distributors browsing on mobile devices over cellular networks.',
    screenshots: [
      {
        title: 'Reymedic Corporate Experience',
        caption: 'Modern healthcare interface highlighting pharmaceutical distribution capabilities, safety accreditations, and core product lines.',
        imageUrl: '/images/work/reymedic.webp',
        type: 'corporate'
      }
    ],
    outcome: 'Institutional buyers and regional hospital procurement officers can now inspect verified pharmaceutical product catalogs and initiate bulk supply inquiries with complete trust in Reymedic’s regulatory standards.',
    whatThisDemonstrates: 'A high-credibility, server-rendered pharmaceutical catalog that combines instantaneous mobile loading speed with structured schema markup for search engines and direct RFQ procurement conversion.',
    relatedServices: [
      { name: 'Website Design & Custom Web Development', path: '/website-design-and-development' },
      { name: 'Website Cost in India', path: '/website-design-cost' },
      { name: 'Transparent Web Design Pricing', path: '/pricing' }
    ],
    relatedProjects: [
      { name: 'Rapid Care Pharma', slug: 'rapid-care-pharma', desc: 'Corporate pharmaceutical formulations and commercial distributor inquiry portal.' },
      { name: 'Quick Bite Operations Console', slug: 'cravio-food-delivery-platform', desc: 'Multi-city on-demand food delivery platform & administrative console.' }
    ],
    prevSlug: 'cravio-food-delivery-platform',
    nextSlug: 'websynix'
  },
  {
    slug: 'websynix',
    client: 'Webscynix Technologies',
    metaTitle: 'Webscynix Technologies Website Case Study | Digistellar',
    metaDescription: 'How we built the Webscynix Technologies website: a fast site for a technology consultancy.',
    title: 'Websynix — Digital Marketing & Technology Agency Web Platform',
    tag: 'Web Development · Agency',
    category: 'Agency',
    filterCategories: ['Web Development'],
    oneLine: 'A high-performance server-rendered agency platform built to the demanding standards of a contemporary digital consultancy.',
    summary: 'A high-performance agency website engineered for a digital consultancy, showcasing premium service offerings, case studies, and client success stories.',
    liveUrl: 'https://www.webscynix.com/',
    imageUrl: '/images/work/websynix.webp',
    tone: 'lilac',
    industry: 'Digital Marketing & Technology Services',
    scope: 'Agency Website Development, Services Showcase, Content & Portfolio Architecture',
    stack: ['Next.js', 'React', 'Tailwind CSS', 'Server-Side Rendering (SSR)', 'Framer Motion'],
    year: '2025',
    overview: [
      'Webscynix Technologies is a full-service technology and digital marketing consultancy delivering software development, performance advertising, and design solutions for commercial clients.',
      'When an agency seeks a web development partner to build its own flagship website, the quality bar is exceptionally high. The site itself serves as proof of capability — requiring clean code, sharp aesthetic execution, robust responsiveness, and rapid server response times.',
      'Digistellar was selected to design and develop Webscynix’s complete digital footprint, turning their agency capabilities, case studies, and service offerings into an authoritative, conversion-focused client destination.'
    ],
    challenge: 'Agency websites frequently suffer from excessive client-side animations and massive asset payloads that harm Core Web Vitals and produce blank preview cards when shared with prospective clients. Webscynix required an elegant balance: compelling modern design paired with clean, server-rendered HTML payloads.',
    whatWeBuilt: {
      frontend: [
        'Dark-themed modern interface featuring responsive card layouts, subtle micro-interactions, and high-contrast typography',
        'Modular Service hubs clearly outlining deliverable scopes for web development, paid search, SEO, and branding',
        'Interactive project showcase highlighting previous client deliverables with categorized filtering',
        'Client testimonials and success stories block reinforcing technical execution credibility'
      ],
      backend: [
        'Next.js server-rendered application yielding a rich 72 KB initial HTML payload with zero client-side hydration delay',
        'Complete Open Graph and social preview metadata ensuring clean link previews on WhatsApp, LinkedIn, and Slack',
        'Optimized static asset pipeline serving modern WebP/SVG assets with strict caching headers',
        'Direct commercial lead routing form with client requirement qualification fields'
      ]
    },
    technicalApproach: 'Engineered on Next.js with semantic HTML5 architecture. We utilized Tailwind CSS for a lean CSS bundle footprint, avoiding heavy third-party UI suites. By delivering full server-rendered markup, prospects evaluating the agency experience immediate visual stability, fast time-to-interactive, and accurate metadata across all touchpoints.',
    screenshots: [
      {
        title: 'Webscynix Agency Homepage',
        caption: 'High-contrast agency landing page presenting core technical disciplines, client trust badges, and direct consultation CTA.',
        imageUrl: '/images/work/websynix.webp',
        type: 'corporate'
      }
    ],
    outcome: 'Webscynix now presents prospective enterprise and startup clients with an authoritative digital portfolio that proves their technical standards before a sales conversation begins.',
    prevSlug: 'reymedic',
    nextSlug: 'satyanarayan-group-of-institutions'
  },
  {
    slug: 'satyanarayan-group-of-institutions',
    client: 'Satyanarayan Group of Institutions',
    metaTitle: 'Satyanarayan Group College Website Case Study | Digistellar',
    metaDescription: 'How we built the Satyanarayan Group website: a multi-campus college site where staff publish notices themselves.',
    title: 'Satyanarayan Group — Multi-Campus Higher Education Portal & CMS',
    tag: 'Web Development · Education',
    category: 'Education',
    filterCategories: ['Web Development', 'Education'],
    oneLine: 'A multi-campus institutional website featuring a custom admin panel for autonomous publishing of notices, programmes, and admissions.',
    summary: 'A multi-campus higher education web portal built for institutions across Odisha, equipped with a custom admin panel enabling non-technical staff to publish circulars, exam dates, and updates independently.',
    liveUrl: 'https://www.satyanarayancollege.in/',
    imageUrl: '/images/work/satyanarayan.webp',
    tone: 'coral',
    industry: 'Higher Education & Vocational Training',
    scope: 'Multi-Campus Portal, Custom Admin CMS, Notice Board, Admissions Funnel',
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Custom Staff Admin CMS'],
    year: '2025',
    overview: [
      'Satyanarayan Group of Institutions operates multiple educational campuses throughout southern Odisha — including Koraput, Jeypore, Rayagada, and Malkangiri. The group provides residential college curricula, higher secondary education, and specialized vocational diploma programs.',
      'Educational institutions have diverse audiences: prospective students seeking course details and admission requirements, current students checking examination schedules and circulars, and alumni looking for institutional updates.',
      'Digistellar built a comprehensive web portal uniting all campuses, combined with an easy-to-use custom admin panel so administrative staff can publish urgent circulars and notices without requiring software engineers.'
    ],
    challenge: 'Previously, publishing time-sensitive exam notices, admission dates, and holiday circulars created a bottleneck, requiring external developers for minor text edits. The group needed a centralized, multi-campus website with a lightweight internal management panel that non-technical office staff could operate from any computer.',
    whatWeBuilt: {
      frontend: [
        'Multi-campus portfolio presenting dedicated institution profiles, founding histories, and faculty details for Koraput, Jeypore, Rayagada, and Malkangiri',
        'Interactive tabbed Notices / Events / Programmes system with keyword search, timestamp badges, and download links for official circular PDFs',
        'Academic course explorer categorizing Science, Commerce, Arts, and Vocational curriculum tracks',
        'Prominent Admissions and Apply Now conversion path with an urgent notices ticker at the top of the viewport'
      ],
      backend: [
        'Custom lightweight administrative panel allowing authorized staff to create, edit, categorize, and archive notices in real time',
        'Document and PDF attachment handling for official government affiliation circulars and examination time tables',
        'Fast client-side indexing and filtering allowing students on low-bandwidth mobile connections to find notices instantly',
        'Structured lead capture pipeline for student admission inquiries routed directly to campus admissions officers'
      ]
    },
    technicalApproach: 'Built with React and Vite for rapid, lightweight execution on mobile devices common among students in semi-urban and rural areas. Notice feeds are stored in structured JSON state with an intuitive admin interface, enabling instantaneous publishing without complex database maintenance.',
    screenshots: [
      {
        title: 'Institutional Campus Portal',
        caption: 'Multi-campus educational landing page featuring campus selector, academic offerings, and the active announcements ticker.',
        imageUrl: '/images/work/satyanarayan.webp',
        type: 'portal'
      }
    ],
    outcome: 'Campus administrative staff now publish examination circulars, holiday notices, and admissions announcements directly from their browser in under two minutes, with zero developer dependency.',
    prevSlug: 'websynix',
    nextSlug: 'rapid-care-pharma'
  },
  {
    slug: 'rapid-care-pharma',
    client: 'Rapid Care Pharma',
    metaTitle: 'Rapid Care Pharma Website Case Study | Digistellar',
    metaDescription: 'How we built the Rapid Care Pharma website: a company site made for finding products and sending enquiries.',
    title: 'Rapid Care Pharma — Corporate Pharmaceutical Website & Product Discovery',
    tag: 'Web Development · Pharma & Healthcare',
    category: 'Pharma & Healthcare',
    filterCategories: ['Web Development', 'Pharma & Healthcare'],
    oneLine: 'A clean corporate pharmaceutical website built around therapeutic product discovery, formulation details, and direct distribution inquiries.',
    summary: 'A clean corporate website for a pharmaceutical manufacturer, featuring therapeutic product discovery, formulation specifications, and direct B2B buyer inquiry routing.',
    liveUrl: 'https://rapidcarepharma.com/',
    imageUrl: '/images/work/rapid-care.webp',
    tone: 'blue',
    industry: 'Pharmaceutical Manufacturing & Distribution',
    scope: 'Corporate Brand Website, Product Catalog, Commercial Inquiry Routing',
    stack: ['React', 'Vite', 'TypeScript', 'Tailwind CSS', 'Component Architecture'],
    year: '2025',
    overview: [
      'Rapid Care Pharma is a healthcare and pharmaceutical formulations company focused on accessible, high-quality generic medications, OTC formulations, and commercial medical distribution.',
      'Pharmaceutical businesses require a digital presence that establishes immediate regulatory authority, presents formulations transparently, and provides corporate distributors with frictionless communication paths.',
      'Digistellar created an uncluttered corporate website for Rapid Care Pharma, establishing clear brand positioning, therapeutic product exploration pathways, and direct inquiry routing for retail partners and medical distributors.'
    ],
    challenge: 'Pharmaceutical buyers, pharmacies, and stockists need quick access to product dosages, composition details, and direct contact options. Bulky, confusing corporate portals lead to high bounce rates. The site required clear visual hierarchy, fast mobile performance, and unambiguous commercial inquiry routing.',
    whatWeBuilt: {
      frontend: [
        'Clean, full-bleed hero layout with a Precision Healthcare positioning tag and quick-action navigation',
        'Structured pharmaceutical product exploration sections detailing product lines and therapeutic categories',
        'Company background and manufacturing quality standards overview building buyer trust',
        'Direct inquiry contact channels connecting buyers with regional distribution representatives'
      ],
      backend: [
        'Modular, component-based React architecture allowing effortless expansion of new pharmaceutical product lines',
        'Fast static distribution ensuring instant asset rendering across desktop and mobile devices',
        'Direct inquiry form validation and routing for commercial trade requests'
      ]
    },
    technicalApproach: 'Developed using React and modern component architecture with Tailwind CSS. The design prioritizes visual clarity, clean margins, and medical-grade aesthetics, ensuring that pharmacy owners and healthcare stockists find formulation details without friction.',
    screenshots: [
      {
        title: 'Rapid Care Pharma Corporate Experience',
        caption: 'Full-bleed homepage presenting the company’s mission, therapeutic scope, and quick inquiry routing.',
        imageUrl: '/images/work/rapid-care.webp',
        type: 'corporate'
      }
    ],
    outcome: 'Stockists, pharmacists, and medical distributors can now review Rapid Care Pharma’s therapeutic scope online and initiate direct commercial orders with dedicated sales representatives.',
    whatThisDemonstrates: 'A focused, mobile-first corporate showcase that establishes immediate pharmaceutical credibility, clean dosage composition browsing, and friction-free commercial trade inquiries.',
    relatedServices: [
      { name: 'Website Design & Development Services', path: '/website-design-and-development' },
      { name: 'Website Cost in India', path: '/website-design-cost' },
      { name: 'Pricing Overview', path: '/pricing' }
    ],
    relatedProjects: [
      { name: 'Reymedic Healthcare', slug: 'reymedic', desc: 'Server-rendered corporate healthcare and medical supplies catalog.' },
      { name: 'Quick Bite Operations Console', slug: 'cravio-food-delivery-platform', desc: 'Multi-city on-demand food delivery platform & administrative console.' }
    ],
    prevSlug: 'satyanarayan-group-of-institutions',
    nextSlug: 'cravio-food-delivery-platform'
  }
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projectsData.find(p => p.slug === slug);
}
