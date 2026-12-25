import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, MessageCircle, ChevronDown, ChevronUp, Target, BarChart2, ShieldAlert, MousePointer } from 'lucide-react';
import SEO from '../components/SEO.tsx';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

const faqs = [
  {
    q: 'How much does Google Ads management cost in Hyderabad?',
    a: 'Our agency management fee typically ranges between ₹15,000 and ₹40,000 per month for small to mid-sized businesses, or 15% to 20% of ad spend for accounts scaling above ₹2,00,000 per month in media spend. Your advertising budget is billed directly by Google to your own credit card, ensuring 100% transparency. Our management fee covers daily bid adjustments, negative keyword mining, landing page conversion rate optimization, ad copywriting, A/B variant testing, and weekly performance reporting.'
  },
  {
    q: 'What is the minimum recommended ad budget for Hyderabad?',
    a: 'For local service businesses and regional enterprises in Hyderabad, we generally recommend a minimum ad spend of ₹15,000 to ₹30,000 per month (approximately ₹500 to ₹1,000 per day) paid directly to Google. This budget provides enough statistical click volume to test keyword intent, train Google’s machine-learning bidding algorithms, and generate consistent daily enquiry volume. In highly competitive sectors like real estate, corporate legal, or specialized surgical clinics, higher budgets may be required to compete for prime ad positions.'
  },
  {
    q: 'How quickly can Google Ads start generating leads?',
    a: 'Google Ads can begin generating qualified leads within 24 to 48 hours of campaign launch. Unlike SEO, which requires months of compounding authority, Search ads immediately place your business at the very top of Google for buyers who are actively typing high-intent queries right now. As soon as tracking is verified and campaigns are approved by Google, traffic flows directly into your conversion funnel.'
  },
  {
    q: 'Who pays Google for the ads — me or you?',
    a: 'You pay Google directly using your own corporate credit card or bank account. We strictly operate in your own Google Ads account (granting you permanent master ownership) and manage it via our Google Agency Manager. This guarantees full financial transparency: you can see exactly where every single rupee is spent, retain your historical campaign data forever, and never have to worry about an agency withholding your account.'
  },
  {
    q: 'What is the difference between Google Ads and SEO?',
    a: 'Google Ads is a pay-per-click (PPC) model: you pay Google each time someone clicks your advertisement, giving you immediate top-of-page visibility and immediate lead flow. Search Engine Optimization (SEO) is organic: it requires technical work and content building to rank your website naturally without paying for clicks. The most resilient Hyderabad businesses utilize both: Google Ads generates immediate commercial revenue today, while SEO builds compounding, zero-marginal-cost organic assets for the future.'
  }
];

const otherServices = [
  { title: 'Digital Marketing Services in Hyderabad', path: '/digital-marketing-services-in-hyderabad', desc: 'Holistic full-funnel digital marketing combining SEO, paid ads, and brand growth.' },
  { title: 'SEO Services in Hyderabad', path: '/seo-services-in-hyderabad', desc: 'Technical SEO, keyword authority, local search, and link building.' },
  { title: 'Website Design Company in Hyderabad', path: '/website-design-company-in-hyderabad', desc: 'Modern, ultra-fast web development pre-engineered for Google ranking and conversions.' },
  { title: 'Social Media Marketing Hyderabad', path: '/social-media-marketing-hyderabad', desc: 'Community management, creative graphics, and targeted social growth.' },
  { title: 'Logo Design & Branding Hyderabad', path: '/logo-design-and-branding-hyderabad', desc: 'Distinctive visual identities, logo marks, and corporate brand guidelines.' }
];

export default function GoogleAdsHyderabadPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  const pageSchema = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": "https://digistellar.in/google-ads-management-hyderabad#service",
      "name": "Google Ads Management Services in Hyderabad",
      "url": "https://digistellar.in/google-ads-management-hyderabad",
      "description": "Google Ads management in Hyderabad. Search, display and remarketing campaigns built to lower cost per lead and produce measurable enquiries.",
      "provider": {
        "@type": "ProfessionalService",
        "@id": "https://digistellar.in/#organization",
        "name": "Digistellar Digital Marketing",
        "telephone": "+91-99511-12341",
        "email": "hello@digistellar.in"
      },
      "areaServed": [
        { "@type": "City", "name": "Hyderabad" },
        { "@type": "State", "name": "Telangana" }
      ],
      "serviceType": "Google Ads Management & PPC Advertising"
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://digistellar.in/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Services",
          "item": "https://digistellar.in/services"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Google Ads Management Services in Hyderabad",
          "item": "https://digistellar.in/google-ads-management-hyderabad"
        }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(item => ({
        "@type": "Question",
        "name": item.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": item.a
        }
      }))
    }
  ];

  return (
    <div className="pg pg-coral">
      <SEO 
        title="Google Ads Management Services in Hyderabad | Digistellar"
        description="Google Ads management in Hyderabad. Search, display and remarketing campaigns built to lower cost per lead and produce measurable enquiries."
        canonical="https://digistellar.in/google-ads-management-hyderabad"
        schema={pageSchema}
      />

      {/* Breadcrumb Navigation */}
      <nav aria-label="Breadcrumb" className="pg-crumb">
        <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
        <span>/</span>
        <Link to="/services" className="hover:text-white-soft transition-colors">Services</Link>
        <span>/</span>
        <span className="text-accent font-medium">Google Ads Management Services in Hyderabad</span>
      </nav>

      {/* Hero Header */}
      <header className="pg-hero">
        <h1 className="pg-title">
          Google Ads Management Services in Hyderabad
        </h1>
        <p className="text-muted text-lg md:text-xl leading-[1.7] max-w-3xl mb-8">
          Stop burning ad spend on irrelevant clicks. We build high-intent Search, Display, Remarketing, and Performance Max campaigns engineered to lower your cost-per-lead and generate measurable commercial revenue across Hyderabad.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="https://wa.me/917684865330"
            target="_blank"
            rel="noopener noreferrer"
            className="pg-btn pg-btn-solid"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <MessageCircle size={18} /> Request Account Audit on WhatsApp
          </a>
          <a
            href="tel:+919951112341"
            className="pg-btn pg-btn-line"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <Phone size={18} /> Call +91 99511 12341
          </a>
        </div>
      </header>

      {/* Main Narrative Article */}
      <main className="pg-body">

        {/* Section 1 */}
        <section className="pg-section">
          <h2 className="pg-h2">
            Why Most Google Ads Budgets in Hyderabad Are Wasted
          </h2>
          <p className="mb-4">
            Google Ads is the single fastest way to put your company in front of eager buyers. However, it is also the easiest platform on which to waste tens of thousands of rupees in a matter of days. Most self-managed campaigns or inexperienced agency accounts bleed cash due to three structural mistakes:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
            <div className="pg-card">
              <ShieldAlert className="text-accent mb-2" size={24} />
              <h3 className="pg-h3">Broad Match Sprawl</h3>
              <p className="text-muted text-base leading-relaxed">
                Allowing Google to show your ads for informational, irrelevant queries like "free courses" or "jobs in Hyderabad" instead of paying buyers.
              </p>
            </div>
            <div className="pg-card">
              <MousePointer className="text-accent mb-2" size={24} />
              <h3 className="pg-h3">Dumping Traffic on Homepages</h3>
              <p className="text-muted text-base leading-relaxed">
                Sending expensive ad clicks to a generic homepage with five navigation links instead of a dedicated, distraction-free landing page.
              </p>
            </div>
            <div className="pg-card">
              <BarChart2 className="text-accent mb-2" size={24} />
              <h3 className="pg-h3">Broken Conversion Tracking</h3>
              <p className="text-muted text-base leading-relaxed">
                Bidding without tracking actual phone calls, WhatsApp chats, or form submissions, leaving Google’s algorithm completely blind.
              </p>
            </div>
          </div>
          <p>
            At Digistellar, we eliminate financial leakage before spending a single rupee of media budget. We configure surgical keyword match types, establish aggressive negative keyword filters, build high-converting landing pages, and wire every conversion action into Google Tag Manager.
          </p>
        </section>

        {/* Section 2 */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            Types of Google Ads Campaigns We Manage
          </h2>
          <p className="mb-6">
            Different business models require distinct campaign architectures. We build and manage four primary Google advertising channels:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="pg-card">
              <h3 className="pg-h3">Google Search Campaigns</h3>
              <p className="text-muted text-base leading-relaxed">
                Text-based ads appearing right at the top of Google search results when prospective clients search for commercial keywords with immediate purchase intent.
              </p>
            </div>
            <div className="pg-card">
              <h3 className="pg-h3">Google Display & Discovery</h3>
              <p className="text-muted text-base leading-relaxed">
                High-impact visual banner placements across millions of premier news portals, YouTube, and mobile applications to maintain brand familiarity.
              </p>
            </div>
            <div className="pg-card">
              <h3 className="pg-h3">Remarketing Campaigns</h3>
              <p className="text-muted text-base leading-relaxed">
                Re-engaging visitors who previously inspected your website or landing page, keeping your brand top-of-mind until they are ready to finalize their enquiry.
              </p>
            </div>
            <div className="pg-card">
              <h3 className="pg-h3">Performance Max (PMax)</h3>
              <p className="text-muted text-base leading-relaxed">
                AI-driven cross-channel campaigns synthesizing Search, YouTube, Maps, and Display under unified machine-learning optimization for maximum lead scale.
              </p>
            </div>
          </div>
        </section>

        {/* Section 3 */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            Search Ads for High-Intent Inbound Enquiries
          </h2>
          <p className="mb-4">
            Search intent is the superpower of Google Ads. Unlike social media, where you interrupt someone scrolling through photos, Google Search ads reach prospects who have actively opened a browser and typed their exact need.
          </p>
          <p className="mb-4">
            Whether a corporate executive in Madhapur searches for "commercial office interior designers in Hitech City" or a patient in Jubilee Hills searches for "orthopedic specialist near me", we position your ad directly above the organic results. We write compelling, benefit-driven ad copy, configure rich sitelink extensions, callouts, and location assets to maximize click-through rates while screening out non-buyers.
          </p>
        </section>

        {/* Section 4 */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            Display & Remarketing Campaigns: Closing the Evaluation Loop
          </h2>
          <p className="mb-4">
            Up to 96% of first-time website visitors leave without filling out a form or calling your office. In high-consideration purchases—such as real estate in Gachibowli, corporate training in Ameerpet, or luxury renovations in Banjara Hills—buyers evaluate multiple vendors over days or weeks.
          </p>
          <p className="mb-4">
            Our remarketing campaigns ensure your business remains present throughout their decision cycle. When a past visitor browses news on economic portals or watches industry videos on YouTube, tastefully designed banner ads remind them of your unique value proposition, recent case studies, or a limited-time consultation offer.
          </p>
        </section>

        {/* Mid-Page CTA */}
        <div className="pg-cta pg-cta-ink pg-cta-row text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-accent text-base font-bold mb-2">Already Running Google Ads in Hyderabad?</p>
            <h3 className="pg-h3">Get a Confidential Google Ads Account Audit</h3>
            <p className="text-muted text-base mt-1 max-w-xl">We analyze your search terms, quality scores, negative keyword lists, and tracking setups to reveal wasted ad spend.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <a
              href="https://wa.me/917684865330"
              target="_blank"
              rel="noopener noreferrer"
              className="pg-btn pg-btn-solid"
            >
              <MessageCircle size={16} /> Audit on WhatsApp
            </a>
            <a
              href="tel:+919951112341"
              className="pg-btn pg-btn-line"
            >
              <Phone size={16} /> +91 99511 12341
            </a>
          </div>
        </div>

        {/* Section 5 */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            Performance Max & Shopping Ads
          </h2>
          <p className="mb-4">
            For retail merchants, e-commerce brands, and businesses with multi-touchpoint buyer journeys, Google’s Performance Max campaigns aggregate machine-learning bidding across Search, YouTube, Gmail, Maps, and Display networks.
          </p>
          <p className="mb-4">
            However, PMax campaigns require strict input control. Without curated audience signals, high-resolution lifestyle imagery, and negative keyword exclusion lists at the account level, PMax will waste budget on low-value mobile game placements. We rigorously supervise asset groups and audience signals to keep algorithms focused purely on high-margin conversions.
          </p>
        </section>

        {/* Section 6 */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            Campaign Setup & Structuring Methodology
          </h2>
          <p className="mb-4">
            A poorly organized Google Ads account makes optimization impossible. We structure accounts with granular Single-Theme Ad Groups (STAGs) and strict match-type segmentation:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
            <div className="pg-card">
              <h3 className="pg-h3">Intent Clustering</h3>
              <p className="text-muted text-base leading-relaxed">
                Grouping keywords by specific commercial user intent so that the ad copy speaks directly to the searcher's explicit query.
              </p>
            </div>
            <div className="pg-card">
              <h3 className="pg-h3">Quality Score Optimization</h3>
              <p className="text-muted text-base leading-relaxed">
                Maximizing ad relevance and landing page experience to secure top ad placements while paying lower cost-per-click fees than competitors.
              </p>
            </div>
          </div>
        </section>

        {/* Section 7 */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            Negative Keywords & Waste Reduction
          </h2>
          <p className="mb-4">
            What you choose NOT to bid on is just as important as what you bid on. If you sell luxury interior design in Jubilee Hills, you do not want your ads displaying for "cheap wallpaper ideas", "interior designer salary in Hyderabad", or "free interior design software download".
          </p>
          <p className="mb-4">
            We build and maintain extensive master negative keyword exclusion lists (often containing 500+ negative terms before launch) spanning job searches, free tools, academic queries, and low-budget modifiers. This prevents wasted clicks and ensures every rupee is spent exclusively on buying prospects.
          </p>
        </section>

        {/* Section 8 */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            Dedicated Landing Pages vs. Sending Traffic to Homepages
          </h2>
          <p className="mb-4">
            Sending paid ad traffic to your general homepage is the single most expensive mistake in digital advertising. A homepage is designed for general exploration; it contains top navigation menus, social links, about pages, and multiple competing distractions.
          </p>
          <p className="mb-4">
            For high-performance campaigns, we build dedicated, distraction-free landing pages. When an ad speaks to a specific service in Hyderabad, the landing page matches the headline exactly, displays relevant local testimonials, and presents a direct conversion mechanism: a one-click WhatsApp button or an easy form. This typically doubles or triples conversion rates compared to sending traffic to a homepage.
          </p>
        </section>

        {/* Section 9 */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            Conversion Tracking & Attribution (GA4, GTM)
          </h2>
          <p className="mb-4">
            Modern Google Ads relies heavily on Smart Bidding algorithms (Target CPA and Target ROAS). These algorithms require clean conversion data to function. If you do not feed accurate conversion signals back to Google, the algorithm cannot distinguish between a valuable lead and a bounced visitor.
          </p>
          <p className="mb-4">
            We implement comprehensive tracking pipelines using Google Tag Manager (GTM) and Google Analytics 4 (GA4):
          </p>
          <ul className="list-disc pl-6 space-y-2 text-muted text-base">
            <li>Form submission events with duplicate prevention.</li>
            <li>Dynamic click-to-call phone tracking across mobile and desktop.</li>
            <li>WhatsApp chat button click attribution.</li>
            <li>Enhanced conversions configured with privacy-compliant hashing.</li>
          </ul>
        </section>

        {/* Section 10 */}
        <section className="pg-section">
          <h2 className="pg-h2">
            Management Fees & How We Charge
          </h2>
          <p className="mb-4">
            We believe in complete financial separation between media ad spend and agency management retainers. You pay Google directly for your ad clicks, and you pay Digistellar a fixed, transparent management fee:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-6">
            <div className="pg-card">
              <h3 className="pg-h3">Starter Campaign</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹15,000 – ₹22,000 <span className="text-base text-muted font-normal">/ month</span></p>
              <p className="text-base text-muted mb-4">For local businesses and single-location practices with monthly ad spends up to ₹50,000.</p>
              <ul className="text-base space-y-2 text-white-soft">
                <li>• Search campaign setup & management</li>
                <li>• Negative keyword mining</li>
                <li>• Conversion tracking verification</li>
                <li>• Monthly reporting</li>
              </ul>
            </div>
            <div className="pg-card pg-card-pick relative">
              <span className="pg-flag">Most Popular</span>
              <h3 className="pg-h3">Growth PPC Suite</h3>
              <p className="text-2xl font-bold text-accent mb-3">₹25,000 – ₹40,000 <span className="text-base text-muted font-normal">/ month</span></p>
              <p className="text-base text-muted mb-4">For commercial enterprises and competitive verticals with ad spends between ₹50,000 and ₹2,00,000.</p>
              <ul className="text-base space-y-2 text-white-soft">
                <li>• Search + Remarketing + PMax</li>
                <li>• Landing page design & A/B testing</li>
                <li>• Weekly bid & query optimizations</li>
                <li>• Real-time WhatsApp lead notifications</li>
              </ul>
            </div>
            <div className="pg-card">
              <h3 className="pg-h3">Scale & Performance</h3>
              <p className="text-2xl font-bold text-accent mb-3">15% of Ad Spend <span className="text-base text-muted font-normal">/ month</span></p>
              <p className="text-base text-muted mb-4">For high-volume spenders scaling past ₹2,00,000+ monthly budget across regional and national campaigns.</p>
              <ul className="text-base space-y-2 text-white-soft">
                <li>• Multi-campaign full-funnel strategy</li>
                <li>• Continuous landing page iteration</li>
                <li>• Custom analytics & attribution models</li>
                <li>• Weekly sprint reviews</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Section 11 */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            Minimum Budget Recommendations for Hyderabad Markets
          </h2>
          <p className="mb-4">
            In competitive Hyderabad commercial areas (such as Madhapur, Gachibowli, Kondapur, Kukatpally, Banjara Hills, Jubilee Hills, Secunderabad, and Begumpet), cost-per-click (CPC) averages vary significantly by vertical.
          </p>
          <p className="mb-4">
            For local service businesses, a budget of ₹15,000 to ₹30,000 per month is generally the minimum threshold required to harvest enough daily clicks to produce a steady flow of enquiries. For high-ticket real estate or specialized enterprise software, monthly budgets of ₹50,000 to ₹1,50,000+ allow comprehensive keyword coverage across peak decision-making hours.
          </p>
        </section>

        {/* Section 12 */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            Why Not Run Google Ads Yourself?
          </h2>
          <p className="mb-4">
            Google’s interface is intentionally designed to encourage automated "Smart Campaigns" that allow Google to spend your money on broad, untargeted terms with minimal effort. While setting up a campaign takes only 10 minutes, structuring an account that consistently delivers low cost-per-acquisition requires deep expertise in bid strategies, quality score mechanics, landing page psychology, and script automation.
          </p>
          <p className="mb-4">
            Partnering with Digistellar ensures that every rupee of your media spend is protected, monitored daily, and continuously optimized by specialists who understand how to win in the Hyderabad market.
          </p>
        </section>

        {/* Section 13: FAQs */}
        <section id="faqs" className="pg-section">
          <h2 className="pg-h2">
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="pg-faq"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="pg-faq-q"
                >
                  <span>{faq.q}</span>
                  {openFaq === index ? (
                    <ChevronUp size={20} className="text-accent shrink-0" />
                  ) : (
                    <ChevronDown size={20} className="text-muted shrink-0" />
                  )}
                </button>
                {openFaq === index && (
                  <div className="pg-faq-a">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Internal Cross-Linking */}
        <section className="pg-section">
          <h2 className="pg-h2">
            Explore Complementary Digital Solutions
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {otherServices.map((service, idx) => (
              <Link
                key={idx}
                to={service.path}
                className="pg-card pg-card-link flex flex-col justify-between"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <div>
                  <h3 className="pg-h3">
                    {service.title}
                  </h3>
                  <p className="text-muted text-base leading-relaxed mb-4">{service.desc}</p>
                </div>
                <span className="text-accent text-base font-semibold inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Learn more <ArrowRight size={14} />
                </span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* Final Bottom CTA */}
      <section className="pg-end">
        <div className="pg-cta pg-cta-end text-center">
          <h2 className="pg-h2">
            Scale High-Intent Leads with Google Ads
          </h2>
          <p className="text-muted text-base max-w-2xl mx-auto mb-8 leading-relaxed">
            Stop losing qualified buyers searching for your services across Hyderabad. Talk to Digistellar today to launch or audit your Google Ads campaigns.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/917684865330"
              target="_blank"
              rel="noopener noreferrer"
              className="pg-btn pg-btn-solid"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>
            <a
              href="tel:+919951112341"
              className="pg-btn pg-btn-line"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              <Phone size={18} /> Call +91 99511 12341
            </a>
            <Link
              to="/contact"
              className="pg-btn pg-btn-line"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
              Request a Free Audit <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
