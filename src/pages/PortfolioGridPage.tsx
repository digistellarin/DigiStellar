import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, Globe } from 'lucide-react';
import { projectsData } from '../data/projectsData';
import BrowserMockup from '../components/BrowserMockup';
import SEO from '../components/SEO';

interface PortfolioGridPageProps {
  handleMouseEnter: () => void;
  handleMouseLeave: () => void;
  openContactModal?: (serviceTitle?: string) => void;
}

const FILTER_TAGS = [
  'All',
  'Web Development',
  'Admin Dashboards',
  'Pharma & Healthcare',
  'Education'
];

export default function PortfolioGridPage({
  handleMouseEnter,
  handleMouseLeave,
  openContactModal
}: PortfolioGridPageProps) {
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const filteredProjects = activeFilter === 'All'
    ? projectsData
    : projectsData.filter(p => p.filterCategories.includes(activeFilter));

  const itemListSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    'itemListElement': projectsData.map((project, index) => ({
      '@type': 'ListItem',
      'position': index + 1,
      'name': project.title,
      'url': `https://digistellar.in/portfolio/${project.slug}`,
      'description': project.oneLine
    }))
  };

  const getMockupType = (slug: string): 'cravio' | 'reymedic' | 'websynix' | 'satyanarayan' | 'rapidcare' => {
    if (slug.includes('cravio')) return 'cravio';
    if (slug.includes('reymedic')) return 'reymedic';
    if (slug.includes('websynix')) return 'websynix';
    if (slug.includes('satyanarayan')) return 'satyanarayan';
    return 'rapidcare';
  };

  return (
    <main id="portfolio-main" className="min-h-screen bg-bg text-white-soft pt-32 sm:pt-40 pb-24 px-[5vw]">
      <SEO
        title="Our Work — Web Development Projects & Case Studies | Digistellar"
        description="Explore verifiable web platforms, server-rendered corporate portals, and custom operational dashboards built in-house by Digistellar."
        canonical="https://digistellar.in/portfolio"
        schema={itemListSchema}
      />

      <div className="max-w-7xl mx-auto">
        {/* Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <p className="text-[11px] sm:text-xs uppercase tracking-[0.25em] font-semibold text-accent mb-3">
            OUR WORK
          </p>
          <h1 className="font-display uppercase text-[clamp(min(2.25rem,8.2vw),5.5vw,4.25rem)] leading-[0.98] font-black tracking-tight text-white-soft mb-5">
            PROJECTS WE'VE BUILT
          </h1>
          <p className="text-muted text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
            Verifiable web platforms, server-rendered corporate portals, and custom operational dashboards built in-house. Inspect the live code and architectures.
          </p>
        </div>

        {/* Filter Chips (Client-Side) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-14 sm:mb-16">
          {FILTER_TAGS.map((tag) => {
            const isActive = activeFilter === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setActiveFilter(tag)}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-accent text-white-soft shadow-[0_0_20px_rgba(249,69,45,0.4)] scale-105'
                    : 'bg-bg-secondary text-muted border border-border-soft hover:border-accent/50 hover:text-white-soft'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10 mb-20">
          {filteredProjects.map((project) => (
            <article
              key={project.slug}
              id={`portfolio-card-${project.slug}`}
              className="bg-bg-secondary border border-border-soft rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02] hover:border-accent hover:shadow-[0_12px_32px_rgba(249,69,45,0.18)] group"
            >
              <div>
                {/* Browser Mockup Screenshot */}
                <div className="mb-6">
                  <BrowserMockup 
                    url={project.liveUrl} 
                    imageUrl={project.imageUrl}
                    type={getMockupType(project.slug)} 
                    screenTitle={`Preview ${project.client}`}
                  />
                </div>

                {/* Meta Header */}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-semibold text-accent bg-accent/10 border border-accent/20 uppercase tracking-wider">
                    {project.tag}
                  </span>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-muted hover:text-accent transition-colors"
                      title="Open live website in new tab"
                    >
                      <Globe size={13} />
                      <span className="hidden sm:inline">Visit Live</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>

                {/* Client & Description */}
                <h2 className="font-display uppercase text-2xl sm:text-3xl font-bold text-white-soft tracking-tight mb-2 group-hover:text-white transition-colors">
                  {project.client}
                </h2>
                <p className="text-muted text-sm sm:text-base leading-relaxed mb-6">
                  {project.oneLine}
                </p>

                {/* Tech Stack Pills */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.stack.map((item, idx) => (
                    <span 
                      key={idx}
                      className="px-2.5 py-1 rounded-md text-[11px] bg-bg-tertiary border border-border-soft text-white-soft/80"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {/* Action Link Footer */}
              <div className="pt-4 border-t border-border-soft flex items-center justify-between">
                <Link
                  to={`/portfolio/${project.slug}`}
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-accent hover:text-[#e33420] transition-colors"
                >
                  <span>View Project Case Study</span>
                  <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform" />
                </Link>

                <span className="text-xs text-muted font-mono">{project.year}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom CTA Block */}
        <div className="bg-bg-secondary border border-accent/30 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
          <div 
            aria-hidden="true" 
            className="absolute w-80 h-80 rounded-full bg-[radial-gradient(circle,rgba(249,69,45,0.12)_0%,transparent_70%)] blur-3xl -top-20 -right-20 pointer-events-none"
          />
          <h2 className="font-display uppercase text-[length:min(1.5rem,7vw)] sm:text-4xl font-extrabold text-white-soft tracking-tight mb-4">
            HAVE A WEB OR PLATFORM PROJECT IN MIND?
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            From server-rendered corporate portals to complex internal dashboards, we engineer custom software built for speed, security, and measurable commercial utility.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openContactModal && openContactModal('Custom Web Development')}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="px-8 py-3.5 rounded-full font-bold text-sm text-white-soft bg-accent hover:bg-[#e33420] shadow-[0_0_24px_rgba(249,69,45,0.35)] transition-all"
            >
              Discuss Your Project
            </button>
            <a
              href="https://wa.me/917684865330?text=Hi%20Digistellar%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20development%20project."
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white-soft bg-bg border border-border-soft hover:border-accent transition-all"
            >
              <span>Chat on WhatsApp</span>
              <ExternalLink size={15} />
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
