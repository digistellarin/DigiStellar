import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO.tsx';
import { CheckCircle2, ChevronDown, ChevronUp, ArrowRight, Phone, MessageCircle, Clock, MapPin, Video, Calendar } from 'lucide-react';

interface PageProps {
  handleMouseEnter?: () => void;
  handleMouseLeave?: () => void;
  openContactModal?: (service?: string) => void;
}

export default function SocialMediaHubPage({ handleMouseEnter, handleMouseLeave, openContactModal }: PageProps) {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': 'https://digistellar.in/social-media-marketing#service',
        'name': 'Social Media Marketing Services',
        'url': 'https://digistellar.in/social-media-marketing',
        'description': 'Social media marketing that produces customers, not just likes. Content, community management and paid social on Instagram, Facebook and LinkedIn. Serving clients across India and worldwide.',
        'provider': {
          '@id': 'https://digistellar.in/#organization'
        },
        'serviceType': 'Social Media Marketing',
        'areaServed': [
          { '@type': 'Country', 'name': 'India' },
          { '@type': 'Place', 'name': 'Worldwide (remote)' }
        ]
      },
      {
        '@type': 'BreadcrumbList',
        '@id': 'https://digistellar.in/social-media-marketing#breadcrumb',
        'itemListElement': [
          {
            '@type': 'ListItem',
            'position': 1,
            'name': 'Home',
            'item': 'https://digistellar.in/'
          },
          {
            '@type': 'ListItem',
            'position': 2,
            'name': 'Services',
            'item': 'https://digistellar.in/services'
          },
          {
            '@type': 'ListItem',
            'position': 3,
            'name': 'Social Media Marketing Services',
            'item': 'https://digistellar.in/social-media-marketing'
          }
        ]
      },
      {
        '@type': 'FAQPage',
        '@id': 'https://digistellar.in/social-media-marketing#faq',
        'mainEntity': [
          {
            '@type': 'Question',
            'name': 'How much does social media marketing cost?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Retainers start at ₹15,000/month for organic content (design, copy, and scheduling for 12–15 posts/month). If you include paid Meta ad management, it\'s typically ₹25,000–₹40,000/month depending on ad spend and how much video content you need.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Which platforms should my business be on?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'For most B2B businesses in India: LinkedIn and WhatsApp. For consumer brands, food, fashion, retail, and local services: Instagram and Facebook. You almost certainly don\'t need to be on Twitter/X or Pinterest unless your specific audience is there. Two platforms done well always beats five done badly.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do you make videos and reels?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. Short-form video (Reels) is where almost all organic reach on Instagram currently comes from. We script, edit, and caption video content. You provide raw footage of your work or your team; we turn it into finished content.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do you run paid Meta ads as well as organic posts?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. Organic social builds credibility for people who are already looking at you; paid social finds new people who don\'t know you yet. For most businesses, the combination works best.'
            }
          },
          {
            '@type': 'Question',
            'name': 'Do I have to approve posts before they go out?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Yes. We work from a monthly content calendar shared with you in advance. Nothing gets published without your sign-off.'
            }
          },
          {
            '@type': 'Question',
            'name': 'How do you measure social media success?',
            'acceptedAnswer': {
              '@type': 'Answer',
              'text': 'Follower count is a vanity metric. We measure reach, engagement from actual prospective customers (not bot comments), and clicks through to your website or WhatsApp. For paid campaigns, we measure cost per lead.'
            }
          }
        ]
      }
    ]
  };

  const otherServices = [
    { name: 'Digital Marketing Services', path: '/digital-marketing-services', desc: 'Integrated full-funnel marketing linking social branding to search and web.' },
    { name: 'Google Ads Management', path: '/google-ads-management', desc: 'Capture active bottom-funnel commercial searches while social builds awareness.' },
    { name: 'Website Design & Development', path: '/website-design-and-development', desc: 'Ensure your social traffic lands on a fast, conversion-ready website.' },
    { name: 'SEO Services', path: '/seo-services', desc: 'Build long-term organic search authority alongside social visibility.' },
    { name: 'Branding & Logo Design', path: '/branding-and-logo-design', desc: 'Establish professional visual assets to elevate social media credibility.' }
  ];

  const cityLinks = [
    { name: 'Hyderabad', path: '/social-media-marketing-hyderabad' },
    { name: 'Bangalore', path: '/contact' },
    { name: 'Mumbai', path: '/contact' },
    { name: 'Delhi NCR', path: '/contact' },
    { name: 'Chennai', path: '/contact' },
    { name: 'Pune', path: '/contact' },
    { name: 'Kolkata', path: '/contact' },
    { name: 'Ahmedabad', path: '/contact' },
    { name: 'Kochi', path: '/contact' },
    { name: 'Visakhapatnam', path: '/contact' }
  ];

  return (
    <main className="pg pg-lilac">
      <SEO
        title="Social Media Marketing Services | Digistellar"
        description="Social media marketing that produces customers, not just likes. Content, community management and paid social on Instagram, Facebook and LinkedIn. Serving clients across India and worldwide."
        canonical="https://digistellar.in/social-media-marketing"
        schema={schema}
      />

      {/* Header & Meta Info */}
      <header className="pg-hero">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-2 text-base text-muted">
            <Clock size={14} />
            <span>Last updated: September 2026</span>
          </div>
        </div>

        <h1 className="pg-title">
          Social Media Marketing Services
        </h1>

        {/* 40-60 Word Direct Answer Block */}
        <div className="pg-lead">
          <p className="text-base sm:text-lg text-white-soft leading-relaxed font-normal">
            Social media marketing services build authentic brand authority and customer engagement across Instagram, LinkedIn, and Facebook through strategic content planning, short-form video production, community moderation, and performance advertising. At Digistellar, we engineer social campaigns designed to drive real customer enquiries and pipeline revenue, serving clients across India and worldwide.
          </p>
        </div>
      </header>

      {/* SECTION 1: Social media that produces customers, not just likes */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Social Media That Produces Customers, Not Just Likes
        </h2>
        <div className="space-y-4 text-muted text-base sm:text-[1.05rem] leading-relaxed max-w-4xl">
          <p>
            The greatest pitfall in social media management is confusing audience entertainment with enterprise commercial growth. Thousands of likes on a generic meme or motivational quote will not pay payroll or generate qualified sales calls. When a brand posts aimlessly without a cohesive funnel strategy, it burns marketing budget while remaining invisible to high-value buyers.
          </p>
          <p>
            At Digistellar, we reframe social media as a trust-building incubator. A prospective buyer who discovers your business via search or paid advertising almost always checks your Instagram or LinkedIn profile before finalizing a contract. They look for proof of active operations, customer case studies, leadership expertise, and cultural credibility. We build content systems that reassure skeptical prospects and convert casual scrollers into loyal customers.
          </p>
        </div>
      </section>

      {/* SECTION 2: What is included */}
      <section className="pg-section">
        <h2 className="pg-h2">
          What Is Included in Our Social Media Management
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          Our retainers provide full-service creative direction, content execution, and active audience interaction:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="pg-card">
            <h3 className="pg-h3">Strategic Content Calendar</h3>
            <p className="text-base text-muted leading-relaxed">
              30-day advance planning of all themes, product spotlights, industry insights, and promotional hooks with full client review.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Short-Form Video & Reels</h3>
            <p className="text-base text-muted leading-relaxed">
              High-retention vertical video editing with dynamic captions, sound design, and hook pacing engineered for Instagram and YouTube algorithms.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Graphic Design & Carousels</h3>
            <p className="text-base text-muted leading-relaxed">
              Custom visual assets, data charts, multi-slide swipeable carousels, and typography aligned with your exact brand identity.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Community Moderation</h3>
            <p className="text-base text-muted leading-relaxed">
              Timely responses to comments, incoming direct messages, story mentions, and spam removal to maintain a clean brand perception.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Paid Social Amplification</h3>
            <p className="text-base text-muted leading-relaxed">
              Targeted Meta Ads boosting top organic creative to reach custom demographic, lookalike, and localized audience segments.
            </p>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Attribution Reporting</h3>
            <p className="text-base text-muted leading-relaxed">
              Monthly tracking of audience growth, engagement rates, profile visits, bio link clicks, and attributed WhatsApp and form leads.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 3: Content calendars and creative */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Content Calendars and Creative Direction
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Consistent social media success requires disciplined preparation. We do not scramble for daily post ideas at 4 PM. Instead, we develop comprehensive monthly content calendars mapping out four distinct pillars:
          </p>
          <ul className="space-y-2 pt-2">
            <li className="flex items-center gap-2 text-base text-white-soft"><CheckCircle2 size={16} className="text-accent" /> <strong>Authority & Education:</strong> Actionable industry breakdowns and frameworks demonstrating your technical mastery.</li>
            <li className="flex items-center gap-2 text-base text-white-soft"><CheckCircle2 size={16} className="text-accent" /> <strong>Social Proof:</strong> Client transformations, project launches, case studies, and testimonial spotlights.</li>
            <li className="flex items-center gap-2 text-base text-white-soft"><CheckCircle2 size={16} className="text-accent" /> <strong>Behind-the-Scenes:</strong> Team culture, operational quality checks, and production transparency that humanizes your firm.</li>
            <li className="flex items-center gap-2 text-base text-white-soft"><CheckCircle2 size={16} className="text-accent" /> <strong>Direct Response:</strong> Clear, compelling invitations to book an audit, schedule a call, or enquire via WhatsApp.</li>
          </ul>
        </div>
      </section>

      {/* SECTION 4: Instagram marketing */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Instagram Marketing: Visual Storytelling and Short-Form Video
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Instagram has evolved into a visual search engine where consumers research lifestyle brands, healthcare specialists, luxury real estate, and consumer services. Static images alone no longer trigger algorithmic distribution.
          </p>
          <p>
            Our Instagram strategy centers on high-retention Reels. We structure videos with strong 3-second visual hooks, kinetic on-screen captions, trending audio curation, and seamless transitions. We also engineer your profile bio, highlight covers, and pin posts into a high-converting digital storefront.
          </p>
        </div>
      </section>

      {/* SECTION 5: Facebook marketing */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Facebook Marketing: Community Engagement and Local Reach
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            While younger audiences have diversified across platforms, Facebook remains the dominant social network for mature demographics, family decision-makers, and local community groups across India and international markets.
          </p>
          <p>
            We optimize Facebook business pages, curate community-driven discussions, manage regional group interactions, and utilize Facebook's extensive advertising infrastructure to capture high-intent local home buyers, medical patients, and commercial clients.
          </p>
        </div>
      </section>

      {/* SECTION 6: LinkedIn for B2B */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          LinkedIn for B2B: Executive Positioning and Thought Leadership
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            For B2B manufacturing, SaaS, corporate law, financial advisory, and enterprise consulting firms, LinkedIn is the premier social channel for revenue generation. Corporate buyers do not buy from anonymous logos; they buy from respected industry practitioners.
          </p>
          <p>
            We ghostwrite executive thought leadership posts for founders, managing directors, and partners. We transform complex technical case studies into engaging text-and-carousel breakdowns that build organic rapport with C-suite decision-makers across your industry.
          </p>
        </div>
      </section>

      {/* MID-PAGE CTA */}
      <section className="pg-cta pg-cta-ink">
        <div className="relative z-10 max-w-3xl">
          <h3 className="pg-h3">
            Transform Your Social Channels Into Revenue Drivers
          </h3>
          <p className="text-muted text-base sm:text-lg mb-8 leading-relaxed">
            Stop posting random content with zero return. Let our social media strategists audit your current presence and build a predictable creative growth roadmap.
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
              <MessageCircle size={18} /> Chat on WhatsApp (+91 76848 65330)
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
        </div>
      </section>

      {/* SECTION 7: Community management */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Active Community Management and Direct Response
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            An enquiry left unanswered in your Instagram Direct Messages or Facebook comments for 24 hours is almost certainly lost to a more responsive competitor. Speed-to-lead on social channels is a vital conversion metric.
          </p>
          <p>
            Our team monitors your profiles during business hours, responding to queries with courteous, professional guidance that redirects high-intent prospects straight into your WhatsApp inbox or booking calendar.
          </p>
        </div>
      </section>

      {/* SECTION 8: Paid social advertising */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Paid Social Advertising: Amplifying Proven Organic Creative
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Organic reach is invaluable for relationship building, but paid social media advertising allows you to inject hyper-targeted precision into your acquisition engine.
          </p>
          <p>
            Instead of guessing which ad creative will perform, we test messaging organically first. When a specific Reel or graphic achieves superior organic engagement, we deploy paid media behind it, targeting customized geo-radius boundaries, lookalike audiences, and website retargeting pools to capture conversions at the lowest possible cost per lead.
          </p>
        </div>
      </section>

      {/* SECTION 9: Our content production process */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Our Content Production Process
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="pg-card">
            <span className="text-base font-bold text-accent mb-2 block">Step 1</span>
            <h3 className="pg-h3">Monthly Strategy & Briefing</h3>
            <p className="text-base text-muted leading-relaxed">
              We conduct a 45-minute monthly review to capture your upcoming business milestones, new client wins, and priority offers.
            </p>
          </div>

          <div className="pg-card">
            <span className="text-base font-bold text-accent mb-2 block">Step 2</span>
            <h3 className="pg-h3">Copywriting & Scripting</h3>
            <p className="text-base text-muted leading-relaxed">
              Our copywriters draft engaging captions, video scripts, carousel narratives, and hashtag clusters focused on customer psychology.
            </p>
          </div>

          <div className="pg-card">
            <span className="text-base font-bold text-accent mb-2 block">Step 3</span>
            <h3 className="pg-h3">Design & Video Post-Production</h3>
            <p className="text-base text-muted leading-relaxed">
              Our motion designers craft pixel-perfect graphics and edit video footage with subtitles, sound effects, and color grading.
            </p>
          </div>

          <div className="pg-card">
            <span className="text-base font-bold text-accent mb-2 block">Step 4</span>
            <h3 className="pg-h3">Review, Approval & Scheduled Publishing</h3>
            <p className="text-base text-muted leading-relaxed">
              You review the entire month’s calendar in an easy approval dashboard. We schedule and publish at optimal audience engagement windows.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 10: Instagram vs Facebook vs LinkedIn Comparison Table */}
      <section className="pg-section">
        <h2 className="pg-h2">
          Platform Comparison: Instagram vs Facebook vs LinkedIn
        </h2>
        <p className="text-muted text-base leading-relaxed mb-8 max-w-4xl">
          Selecting the appropriate platform concentration prevents wasted effort and maximizes audience relevance:
        </p>

        <div className="pg-table">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="border-b border-white-soft text-base font-bold text-muted">
                <th className="p-4 sm:p-5">Platform</th>
                <th className="p-4 sm:p-5">Primary Audience</th>
                <th className="p-4 sm:p-5">Optimal Content Formats</th>
                <th className="p-4 sm:p-5 text-accent">Commercial Strengths</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border-soft/60 text-base text-muted">
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Instagram</td>
                <td className="p-4 sm:p-5">Ages 18–40; Visual consumers & aspirational shoppers</td>
                <td className="p-4 sm:p-5">Reels (9:16 video), Carousels, Stories</td>
                <td className="p-4 sm:p-5 text-white-soft font-medium">Brand aesthetics, lifestyle credibility, direct messaging conversions</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">LinkedIn</td>
                <td className="p-4 sm:p-5">Ages 25–60; Founders, directors, B2B decision-makers</td>
                <td className="p-4 sm:p-5">PDF slide carousels, text frameworks, video commentary</td>
                <td className="p-4 sm:p-5 text-white-soft font-medium">High contract values, corporate consulting, B2B enterprise partnerships</td>
              </tr>
              <tr>
                <td className="p-4 sm:p-5 font-semibold text-white-soft">Facebook</td>
                <td className="p-4 sm:p-5">Ages 30–65+; Broad regional families & community groups</td>
                <td className="p-4 sm:p-5">Video posts, community updates, localized ad offers</td>
                <td className="p-4 sm:p-5 text-white-soft font-medium">Local service promotions, healthcare clinics, event registrations</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* SECTION 11: Reporting */}
      <section className="pg-section">
        <h2 className="pg-h2">
          Monthly Reporting and Data Attribution
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            At the conclusion of each billing cycle, you receive a transparent performance summary tracking genuine commercial indicators:
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
            <div className="pg-card">
              <p className="font-bold text-white-soft text-base mb-1">Audience Quality</p>
              <p className="text-base text-muted">Net growth in targeted regional followers, profile reach, and non-follower impressions.</p>
            </div>
            <div className="pg-card">
              <p className="font-bold text-white-soft text-base mb-1">Engagement Density</p>
              <p className="text-base text-muted">Saves, shares, comment volume, and reel watch-through completion rates.</p>
            </div>
            <div className="pg-card">
              <p className="font-bold text-white-soft text-base mb-1">Pipeline Action</p>
              <p className="text-base text-muted">Bio link clicks, tracked WhatsApp conversations, and lead form submissions.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: Where we work */}
      <section className="pg-section pg-split">
        <h2 className="pg-h2">
          Where We Work: Nationwide Campaigns and Global Delivery
        </h2>
        <div className="space-y-4 text-muted text-base leading-relaxed max-w-4xl">
          <p>
            Digistellar is based in Hyderabad, Telangana, but our social media team manages digital communities for companies operating across India's premier metropolitan centers:
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {cityLinks.map((city, idx) => (
              <Link
                key={idx}
                to={city.path}
                className="pg-chip"
              >
                <MapPin size={12} className="text-accent" />
                {city.name}
              </Link>
            ))}
          </div>
          <p className="pt-2 text-base">
            We also manage international social profiles for clients in the US, UK, Canada, Australia, and the UAE, ensuring timezone-calibrated publishing and engagement.
          </p>
        </div>
      </section>

      {/* SECTION 13: Pricing */}
      <section className="pg-section">
        <h2 className="pg-h2">
          Transparent Monthly Social Media Retainers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="pg-card">
            <h3 className="pg-h3">Starter Brand Presence</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹18,000 – ₹28,000<span className="text-base text-muted font-normal"> /mo</span></p>
            <p className="text-base text-muted leading-relaxed mb-4">
              Best for local businesses needing consistent, professional social media activity and active profile management.
            </p>
            <ul className="text-base text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> 12 Custom Posts per Month</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> 4 High-Retention Video Reels</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Community Comment Monitoring</li>
            </ul>
          </div>

          <div className="pg-card pg-card-pick relative">
            <div className="pg-flag">
              Most Popular
            </div>
            <h3 className="pg-h3">Growth & Reel Engine</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹38,000 – ₹55,000<span className="text-base text-muted font-normal"> /mo</span></p>
            <p className="text-base text-muted leading-relaxed mb-4">
              Comprehensive social acceleration combining weekly video reels, carousels, and paid Meta ad campaign management.
            </p>
            <ul className="text-base text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> 20 Strategic Content Pieces</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> 8–10 Edited Video Reels</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Paid Meta Ads Campaign Setup</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Weekly Performance Attribution</li>
            </ul>
          </div>

          <div className="pg-card">
            <h3 className="pg-h3">Omnichannel Dominance</h3>
            <p className="text-2xl font-extrabold text-accent mb-3">₹75,000+<span className="text-base text-muted font-normal"> /mo</span></p>
            <p className="text-base text-muted leading-relaxed mb-4">
              High-volume multi-platform domination across Instagram, LinkedIn, and YouTube Shorts for rapidly scaling market leaders.
            </p>
            <ul className="text-base text-muted space-y-2">
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Daily High-Impact Publishing</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Executive LinkedIn Ghostwriting</li>
              <li className="flex items-center gap-2"><CheckCircle2 size={13} className="text-accent" /> Dedicated Social Media Strategist</li>
            </ul>
          </div>
        </div>
      </section>

      {/* SECTION 14: Frequently Asked Questions */}
      <section className="pg-section">
        <h2 className="pg-h2">
          Frequently Asked Questions About Social Media Marketing
        </h2>
        <div className="space-y-4 max-w-4xl">
          {[
            {
              q: 'How much does social media marketing cost?',
              a: 'Retainers start at ₹15,000/month for organic content (design, copy, and scheduling for 12–15 posts/month). If you include paid Meta ad management, it\'s typically ₹25,000–₹40,000/month depending on ad spend and how much video content you need.',
              link: { text: 'Full pricing is on our pricing page.', to: '/pricing' }
            },
            {
              q: 'Which platforms should my business be on?',
              a: 'For most B2B businesses in India: LinkedIn and WhatsApp. For consumer brands, food, fashion, retail, and local services: Instagram and Facebook. You almost certainly don\'t need to be on Twitter/X or Pinterest unless your specific audience is there. Two platforms done well always beats five done badly.'
            },
            {
              q: 'Do you make videos and reels?',
              a: 'Yes. Short-form video (Reels) is where almost all organic reach on Instagram currently comes from. We script, edit, and caption video content. You provide raw footage of your work or your team; we turn it into finished content.'
            },
            {
              q: 'Do you run paid Meta ads as well as organic posts?',
              a: 'Yes. Organic social builds credibility for people who are already looking at you; paid social finds new people who don\'t know you yet. For most businesses, the combination works best.'
            },
            {
              q: 'Do I have to approve posts before they go out?',
              a: 'Yes. We work from a monthly content calendar shared with you in advance. Nothing gets published without your sign-off.'
            },
            {
              q: 'How do you measure social media success?',
              a: 'Follower count is a vanity metric. We measure reach, engagement from actual prospective customers (not bot comments), and clicks through to your website or WhatsApp. For paid campaigns, we measure cost per lead.'
            }
          ].map((faq, i) => (
            <div
              key={i}
              className="pg-faq"
            >
              <button
                type="button"
                onClick={() => toggleFaq(i)}
                className="pg-faq-q"
              >
                <span className="text-base sm:text-lg">{faq.q}</span>
                {openFaq === i ? <ChevronUp size={18} className="text-accent shrink-0" /> : <ChevronDown size={18} className="text-muted shrink-0" />}
              </button>
              {openFaq === i && (
                <div className="pg-faq-a">
                  <p>{faq.a}</p>
                  {faq.link && (
                    <div className="mt-3">
                      <Link to={faq.link.to} className="text-accent hover:underline font-semibold inline-flex items-center gap-1 text-base">
                        <span>{faq.link.text}</span>
                        <ArrowRight size={13} />
                      </Link>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Social Media Case Studies Linkage */}
        <div className="pg-card mt-8 max-w-4xl flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <div className="text-base font-semibold text-white-soft">
              See consumer engagement platforms like <Link to="/portfolio/cravio-food-delivery-platform" className="text-accent hover:underline">Quick Bite Multi-City</Link> and institutional portals like <Link to="/portfolio/reymedic" className="text-accent hover:underline">Reymedic</Link>.
            </div>
          </div>
          <Link
            to="/portfolio"
            className="pg-btn pg-btn-line shrink-0"
          >
            Explore Case Studies →
          </Link>
        </div>
      </section>

      {/* Cross-Service Hub Navigation */}
      <section className="pg-section">
        <h3 className="pg-h3">
          Explore Other Core Disciplines
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherServices.map((srv, idx) => (
            <Link
              key={idx}
              to={srv.path}
              className="pg-card pg-card-link"
            >
              <h4 className="pg-h3 flex items-center justify-between">
                <span>{srv.name}</span>
                <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </h4>
              <p className="text-base text-muted leading-relaxed">{srv.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* FINAL END-OF-PAGE CTA */}
      <footer className="pg-cta pg-cta-end text-center">
        <h2 className="pg-h2">
          Build an Engaged Audience That Converts
        </h2>
        <p className="text-muted text-base sm:text-lg mb-8 max-w-2xl mx-auto leading-relaxed">
          Partner with our creative strategists to produce high-impact social media content that drives genuine commercial interest.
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
            <MessageCircle size={18} /> Chat with a Social Strategist (+91 76848 65330)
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
        <p className="text-base text-muted mt-6">
          Office in Hyderabad, Telangana • Delivering Social Growth Campaigns Across India & Worldwide
        </p>
      </footer>
    </main>
  );
}
