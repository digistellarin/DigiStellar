import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ExternalLink, CheckCircle2, Layers, Code2, Calendar, Briefcase, Cpu, MessageCircle } from 'lucide-react';
import { getProjectBySlug, projectsData } from '../data/projectsData';
import SEO from '../components/SEO';

interface CaseStudyDetailPageProps {
  handleMouseEnter: () => void;
  handleMouseLeave: () => void;
  openContactModal?: (serviceTitle?: string) => void;
}

export default function CaseStudyDetailPage({
  handleMouseEnter,
  handleMouseLeave,
  openContactModal
}: CaseStudyDetailPageProps) {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProjectBySlug(slug) : undefined;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!project) {
    return <Navigate to="/portfolio" replace />;
  }

  const prevProject = projectsData.find(p => p.slug === project.prevSlug);
  const nextProject = projectsData.find(p => p.slug === project.nextSlug);

  const creativeWorkSchema = {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    'name': project.title,
    'headline': project.title,
    'description': project.summary,
    'url': `https://digistellar.in/portfolio/${project.slug}`,
    'creator': {
      '@type': 'Organization',
      '@id': 'https://digistellar.in/#organization',
      'name': 'Digistellar'
    },
    'author': {
      '@type': 'Organization',
      '@id': 'https://digistellar.in/#organization',
      'name': 'Digistellar'
    },
    'datePublished': '2025-01-15',
    'inLanguage': 'en-US'
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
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
        'name': 'Portfolio',
        'item': 'https://digistellar.in/portfolio'
      },
      {
        '@type': 'ListItem',
        'position': 3,
        'name': project.client,
        'item': `https://digistellar.in/portfolio/${project.slug}`
      }
    ]
  };

  return (
    <main id="case-study-main" className={`pg pg-${project.tone}`}>
      <SEO
        title={project.metaTitle || `${project.client} — Case Study & Project Deliverables | Digistellar`}
        description={project.metaDescription || project.summary}
        canonical={`https://digistellar.in/portfolio/${project.slug}`}
        schema={[creativeWorkSchema, breadcrumbSchema]}
      />

      <div className="pg-body">
        {/* Navigation Breadcrumb */}
        <nav aria-label="Breadcrumb" className="pg-crumb">
          <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
          <span>/</span>
          <Link to="/portfolio" className="hover:text-white-soft transition-colors">Portfolio</Link>
          <span>/</span>
          <span className="text-accent font-medium truncate">{project.client}</span>
        </nav>

        {/* =========================================================================
            1. HERO SECTION
        ========================================================================= */}
        <header className="pg-hero">

          <h1 className="pg-title">
            {project.client}
          </h1>

          <p className="text-muted text-base sm:text-xl leading-relaxed max-w-3xl mb-8">
            {project.oneLine}
          </p>

          {/* Prominent Live Link CTA */}
          <div className="flex flex-wrap items-center gap-4 mb-10">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="pg-btn pg-btn-solid"
              >
                <span>Visit Live Site</span>
                <ExternalLink size={16} />
              </a>
            )}

            <button
              type="button"
              onClick={() => openContactModal && openContactModal(`Inquiry regarding ${project.client}`)}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="pg-btn pg-btn-line"
            >
              <span>Inquire About Similar Architecture</span>
            </button>
          </div>

          {/* Metadata Row: Industry · Scope · Stack · Year */}
          <div className="pg-facts">
            <div>
              <div className="flex items-center gap-1.5 text-base text-muted mb-1">
                <Briefcase size={13} className="text-accent" />
                <span>Industry</span>
              </div>
              <div className="text-base font-semibold text-white-soft">{project.industry}</div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-base text-muted mb-1">
                <Layers size={13} className="text-accent" />
                <span>Scope</span>
              </div>
              <div className="text-base font-semibold text-white-soft">{project.scope}</div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-base text-muted mb-1">
                <Cpu size={13} className="text-accent" />
                <span>Core Stack</span>
              </div>
              <div className="text-base font-semibold text-white-soft truncate" title={project.stack.join(', ')}>
                {project.stack.slice(0, 2).join(', ')}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-base text-muted mb-1">
                <Calendar size={13} className="text-accent" />
                <span>Year</span>
              </div>
              <div className="text-base font-semibold text-white-soft">{project.year}</div>
            </div>
          </div>
        </header>

        {/* =========================================================================
            2. PRIMARY SCREENSHOT / BROWSER FRAME MOCKUP
        ========================================================================= */}
        <section aria-label="Screenshot" className="pg-section">
          <img className="pg-shot" src={project.imageUrl} alt={`${project.client} screenshot`} />
          {project.liveUrl && (
            <div className="mt-3 text-center text-base text-muted flex items-center justify-center gap-2">
              <span>Verified live deployment</span>
              <span>·</span>
              <a 
                href={project.liveUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-accent hover:underline inline-flex items-center gap-1"
              >
                <span>Open in full tab ({project.liveUrl})</span>
                <ExternalLink size={11} />
              </a>
            </div>
          )}
        </section>

        {/* =========================================================================
            3. OVERVIEW
        ========================================================================= */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            <span>Project Overview</span>
          </h2>
          <div className="pg-card space-y-4">
            {project.overview.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* =========================================================================
            4. THE CHALLENGE
        ========================================================================= */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            <span>The Challenge</span>
          </h2>
          <div className="pg-card">
            <p>{project.challenge}</p>
          </div>
        </section>

        {/* =========================================================================
            5. WHAT WE BUILT (Frontend & Backend Separated)
        ========================================================================= */}
        <section className="pg-section">
          <h2 className="pg-h2">
            <span>What We Built</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Frontend Deliverables */}
            <div className="pg-card">
              <div className="flex items-center gap-2 text-white-soft font-display font-bold text-lg mb-4 pb-3 border-b border-border-soft">
                <Code2 size={18} className="text-accent" />
                <span>Frontend Architecture</span>
              </div>
              <ul className="space-y-3 text-base text-muted">
                {project.whatWeBuilt.frontend.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Backend & Admin Deliverables */}
            <div className="pg-card">
              <div className="flex items-center gap-2 text-white-soft font-display font-bold text-lg mb-4 pb-3 border-b border-border-soft">
                <Layers size={18} className="text-accent" />
                <span>Backend, Admin & SEO Systems</span>
              </div>
              <ul className="space-y-3 text-base text-muted">
                {project.whatWeBuilt.backend.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Feature Modules if applicable */}
          {project.whatWeBuilt.modules && project.whatWeBuilt.modules.length > 0 && (
            <div className="pg-card">
              <h3 className="pg-h3">
                Core Functional Modules
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.whatWeBuilt.modules.map((mod, mIdx) => (
                  <div key={mIdx} className="pg-card-in">
                    <div className="font-display text-base font-bold text-accent mb-1">{mod.name}</div>
                    <div className="text-base text-muted leading-relaxed">{mod.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* =========================================================================
            6. TECHNICAL APPROACH
        ========================================================================= */}
        <section className="pg-section pg-split">
          <h2 className="pg-h2">
            <span>Technical Approach & Rationale</span>
          </h2>
          <div className="pg-card">
            <p className="mb-6">{project.technicalApproach}</p>

            <div className="pt-4 border-t border-border-soft">
              <div className="text-base text-white-soft mb-3 font-semibold">Technology Decisions:</div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech, tIdx) => (
                  <span key={tIdx} className="px-3 py-1 rounded-full text-base bg-bg border border-border-soft text-accent">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =========================================================================
            7. OUTCOME & DEMONSTRATION VALUE
        ========================================================================= */}
        <section className="pg-section">
          <div>
            <h2 className="pg-h2">
              <span>The Outcome</span>
            </h2>
            <div className="pg-card pg-card-pick relative">
              <div className="flex items-start gap-4">
                <div>
                  <h3 className="pg-h3">
                    Operational Impact
                  </h3>
                  <p className="text-muted text-base sm:text-lg leading-relaxed mb-4">
                    {project.outcome}
                  </p>
                  {project.liveUrl && (
                    <div className="text-base text-muted">
                      Live system console: <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">{project.liveUrl}</a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {project.whatThisDemonstrates && (
            <div className="pg-card">
              <h3 className="pg-h3">
                What This Project Demonstrates
              </h3>
              <p className="text-muted text-base leading-relaxed">
                {project.whatThisDemonstrates}
              </p>
            </div>
          )}
        </section>

        {/* =========================================================================
            7B. INTERNAL LINKING: RELATED HUBS & PEER CASE STUDIES
        ========================================================================= */}
        {(project.relatedServices || project.relatedProjects) && (
          <section className="pg-section pg-split">
            <h2 className="pg-h2">
              Connected Architecture & Pricing
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.relatedServices && (
                <div>
                  <div className="text-base font-bold text-white-soft mb-3">Related Services & Costs</div>
                  <div className="space-y-2.5">
                    {project.relatedServices.map((srv, sIdx) => (
                      <Link
                        key={sIdx}
                        to={srv.path}
                        className="pg-card-in pg-card-link flex items-center justify-between"
                      >
                        <span>{srv.name}</span>
                        <ArrowRight size={13} className="text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-transform" />
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {project.relatedProjects && (
                <div>
                  <div className="text-base font-bold text-white-soft mb-3">Related Case Studies</div>
                  <div className="space-y-2.5">
                    {project.relatedProjects.map((peer, pIdx) => (
                      <Link
                        key={pIdx}
                        to={`/portfolio/${peer.slug}`}
                        className="pg-card-in pg-card-link block"
                      >
                        <div className="flex items-center justify-between text-base font-semibold text-white-soft group-hover:text-accent transition-colors mb-1">
                          <span>{peer.name}</span>
                          <ArrowRight size={13} className="text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-transform" />
                        </div>
                        <p className="text-base text-muted leading-relaxed">{peer.desc}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        {/* =========================================================================
            8. PREV / NEXT NAVIGATION
        ========================================================================= */}
        <section aria-label="Project Navigation" className="pg-section">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevProject && (
              <Link
                to={`/portfolio/${prevProject.slug}`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="pg-card pg-card-link text-left"
              >
                <div className="flex items-center gap-2 text-base text-muted mb-2">
                  <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
                  <span>Previous Project</span>
                </div>
                <div className="font-display font-bold text-base sm:text-lg text-white-soft group-hover:text-accent transition-colors">
                  {prevProject.client}
                </div>
                <div className="text-base text-muted truncate mt-1">{prevProject.tag}</div>
              </Link>
            )}

            {nextProject && (
              <Link
                to={`/portfolio/${nextProject.slug}`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="pg-card pg-card-link text-right sm:col-start-2"
              >
                <div className="flex items-center justify-end gap-2 text-base text-muted mb-2">
                  <span>Next Project</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="font-display font-bold text-base sm:text-lg text-white-soft group-hover:text-accent transition-colors">
                  {nextProject.client}
                </div>
                <div className="text-base text-muted truncate mt-1">{nextProject.tag}</div>
              </Link>
            )}
          </div>
        </section>

        {/* =========================================================================
            9. FINAL CTA
        ========================================================================= */}
        <section className="pg-cta pg-cta-end text-center">
          <h2 className="pg-h2">
            Need something like this built?
          </h2>
          <p className="text-muted text-base sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Schedule a direct strategy consultation with our senior engineers. We evaluate your business requirements and provide a clear, transparent architectural scope.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openContactModal && openContactModal(`Case Study: ${project.client}`)}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="pg-btn pg-btn-solid"
            >
              Book Strategy Consultation
            </button>
            <a
              href={`https://wa.me/917684865330?text=Hi%20Digistellar%2C%20I%20saw%20your%20case%20study%20for%20${encodeURIComponent(project.client)}%20and%20want%20to%20discuss%20a%20similar%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="pg-btn pg-btn-line"
            >
              <MessageCircle size={16} className="text-accent" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </section>
      </div>
    </main>
  );
}
