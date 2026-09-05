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
  tag: string;
  category: string;
  filterCategories: string[];
  oneLine: string;
  summary: string;
  liveUrl: string;
  imageUrl: string;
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
  prevSlug: string;
  nextSlug: string;
}

export const projectsData: ProjectData[] = [
  {
    slug: 'cravio-food-delivery-platform',
    client: 'Cravio',
    title: 'Cravio — Multi-City Food Delivery Platform & Operations Console',
    tag: 'Web Development · Admin Dashboard',
    category: 'Admin Dashboards',
    filterCategories: ['Web Development', 'Admin Dashboards'],
    oneLine: 'A complete three-sided food delivery platform featuring an internal multi-city operations management console.',
    summary: 'A complete food delivery platform — customer-facing frontend architecture plus a full internal operations console for multi-city dispatch, merchant management, and financial settlements.',
    liveUrl: 'https://cravio-admin.vercel.app/',
    imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20225231.png',
    industry: 'Food Tech & On-Demand Logistics',
    scope: 'Full-Stack Web App, Operations Dashboard, City-Scoped RBAC',
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Role-Based Access Control (RBAC)'],
    year: '2025 – 2026',
    overview: [
      'Cravio operates in the competitive on-demand food delivery space across multiple Indian metropolitan zones. Delivering food on demand requires coordinating three distinct stakeholders in real time: hungry customers ordering meals, restaurant kitchens preparing dishes, and delivery partners navigating traffic.',
      'The company required a centralized, role-protected operational console capable of managing orders, monitoring driver availability, auditing restaurant menus, tracking refunds, and settling payments across various operating regions without operational lag.',
      'Digistellar engineered the full administrative console for Cravio, establishing role-scoped and city-scoped staff access so dispatchers, city heads, and accounting personnel operate with precision across Pune, Mumbai, Delhi NCR, and Chennai.'
    ],
    challenge: 'Managing high-velocity food delivery requires immediate operational visibility. When an order encounters payment failures or delivery delays, support teams cannot afford to search through disorganized databases. The platform needed instant data filtering, city-specific partitioning, keyboard-first navigation for power users, and transparent settlement pipelines.',
    whatWeBuilt: {
      frontend: [
        'High-density, responsive operational dashboard with live status indicators and dark-mode optimization for dispatch operators',
        'Global search bar supporting hotkeys (CMD+K / CTRL+K) to rapidly lookup orders, customer profiles, and restaurant partners',
        'Interactive 14-day revenue charting displaying net figures factoring in cancellations and refund adjustments',
        'City-level performance comparison tables ranking net volume, cancellations, and driver turnaround across active zones'
      ],
      backend: [
        'Role-Based Access Control (RBAC) scoping operations personnel to their assigned city and functional permission level',
        'Needs Attention triage queue surfacing stuck payments, unassigned deliveries, and delayed restaurant acceptance',
        'Menu & catalog management module allowing direct updates to restaurant availability, pricing, and operating hours',
        'Driver allocation status monitor displaying online/offline counts, active delivery assignments, and shift activity'
      ],
      modules: [
        { name: 'Dashboard', desc: 'Real-time order throughput, active orders, revenue today, average delivery turnaround, cancellation tracking, and active driver counts.' },
        { name: 'Operations', desc: 'Comprehensive management views for Orders, Customers, Restaurants, Food Catalog, and Delivery Partners.' },
        { name: 'Growth', desc: 'Marketing campaign controls, performance analytics, and customer review & rating moderation.' },
        { name: 'Finance & Settlements', desc: 'Payment status auditing, merchant settlement reconciliations, and payout management.' },
        { name: 'Multi-City Reporting', desc: 'City-specific breakdowns evaluating Pune, Mumbai, Delhi NCR, and Chennai performance metrics.' }
      ]
    },
    technicalApproach: 'Built on Next.js and React for rapid state hydration and server-rendered data structures. The UI utilizes strict component modularity, ensuring that data-heavy tables and analytical charts render smoothly without blocking main thread responsiveness. City filters and role permissions are enforced at the layout boundary to prevent unauthorized data exposure across regional teams.',
    screenshots: [
      {
        title: 'Operations Overview Dashboard',
        caption: 'Live metrics overview featuring order counts, revenue today, cancellation rates, active drivers, and the automated Needs Attention queue.',
        imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20225231.png',
        type: 'admin'
      }
    ],
    outcome: 'Cravio operations teams can now monitor live order lifecycles across multiple cities, immediately resolve stuck tickets in the Needs Attention queue, and reconcile restaurant merchant settlements without manual spreadsheet workflows.',
    prevSlug: 'rapid-care-pharma',
    nextSlug: 'reymedic'
  },
  {
    slug: 'reymedic',
    client: 'Reymedic Healthcare',
    title: 'Reymedic — Corporate Pharmaceutical Platform & Medical Supplies Catalog',
    tag: 'Web Development · Pharma & Healthcare',
    category: 'Pharma & Healthcare',
    filterCategories: ['Web Development', 'Pharma & Healthcare'],
    oneLine: 'A server-rendered corporate pharmaceutical platform featuring structured catalog discovery and full search engine optimization.',
    summary: 'A fully server-rendered corporate website built for a pharmaceutical and medical supplies provider, engineered with complete meta architectures for search engine discovery.',
    liveUrl: 'https://www.reymedic.com/',
    imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20230047.png',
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
        imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20230047.png',
        type: 'corporate'
      }
    ],
    outcome: 'Institutional buyers and regional hospital procurement officers can now inspect verified pharmaceutical product catalogs and initiate bulk supply inquiries with complete trust in Reymedic’s regulatory standards.',
    prevSlug: 'cravio-food-delivery-platform',
    nextSlug: 'websynix'
  },
  {
    slug: 'websynix',
    client: 'Webscynix Technologies',
    title: 'Websynix — Digital Marketing & Technology Agency Web Platform',
    tag: 'Web Development · Agency',
    category: 'Agency',
    filterCategories: ['Web Development'],
    oneLine: 'A high-performance server-rendered agency platform built to the demanding standards of a contemporary digital consultancy.',
    summary: 'A high-performance agency website engineered for a digital consultancy, showcasing premium service offerings, case studies, and client success stories.',
    liveUrl: 'https://www.webscynix.com/',
    imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20230125.png',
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
        imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20230125.png',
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
    title: 'Satyanarayan Group — Multi-Campus Higher Education Portal & CMS',
    tag: 'Web Development · Education',
    category: 'Education',
    filterCategories: ['Web Development', 'Education'],
    oneLine: 'A multi-campus institutional website featuring a custom admin panel for autonomous publishing of notices, programmes, and admissions.',
    summary: 'A multi-campus higher education web portal built for institutions across Odisha, equipped with a custom admin panel enabling non-technical staff to publish circulars, exam dates, and updates independently.',
    liveUrl: 'https://www.satyanarayancollege.in/',
    imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20225721.png',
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
        imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20225721.png',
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
    title: 'Rapid Care Pharma — Corporate Pharmaceutical Website & Product Discovery',
    tag: 'Web Development · Pharma & Healthcare',
    category: 'Pharma & Healthcare',
    filterCategories: ['Web Development', 'Pharma & Healthcare'],
    oneLine: 'A clean corporate pharmaceutical website built around therapeutic product discovery, formulation details, and direct distribution inquiries.',
    summary: 'A clean corporate website for a pharmaceutical manufacturer, featuring therapeutic product discovery, formulation specifications, and direct B2B buyer inquiry routing.',
    liveUrl: 'https://rapidcarepharma.com/',
    imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20225845.png',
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
        imageUrl: 'https://ik.imagekit.io/sravanth/Screenshot%202026-09-05%20225845.png',
        type: 'corporate'
      }
    ],
    outcome: 'Stockists, pharmacists, and medical distributors can now review Rapid Care Pharma’s therapeutic scope online and initiate direct commercial orders with dedicated sales representatives.',
    prevSlug: 'satyanarayan-group-of-institutions',
    nextSlug: 'cravio-food-delivery-platform'
  }
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projectsData.find(p => p.slug === slug);
}
