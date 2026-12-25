import React, { useEffect } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowRight, 
  ExternalLink, 
  CheckCircle2, 
  Layers, 
  Code2, 
  Check, 
  Globe, 
  Calendar, 
  Briefcase, 
  Cpu, 
  MessageCircle 
} from 'lucide-react';
import { getProjectBySlug, projectsData } from '../data/projectsData';
import BrowserMockup from '../components/BrowserMockup';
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

  const getMockupType = (projectSlug: string): 'cravio' | 'reymedic' | 'websynix' | 'satyanarayan' | 'rapidcare' => {
    if (projectSlug.includes('cravio')) return 'cravio';
    if (projectSlug.includes('reymedic')) return 'reymedic';
    if (projectSlug.includes('websynix')) return 'websynix';
    if (projectSlug.includes('satyanarayan')) return 'satyanarayan';
    return 'rapidcare';
  };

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
    <main id="case-study-main" className="min-h-screen bg-bg text-white-soft pt-32 sm:pt-40 pb-24 px-[5vw]">
      <SEO
        title={project.metaTitle || `${project.client} — Case Study & Project Deliverables | Digistellar`}
        description={project.metaDescription || project.summary}
        canonical={`https://digistellar.in/portfolio/${project.slug}`}
        schema={[creativeWorkSchema, breadcrumbSchema]}
      />

      <div className="max-w-5xl mx-auto">
        {/* Navigation Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-muted">
          <Link to="/" className="hover:text-white-soft transition-colors">Home</Link>
          <span>/</span>
          <Link to="/portfolio" className="hover:text-white-soft transition-colors">Portfolio</Link>
          <span>/</span>
          <span className="text-accent font-medium truncate">{project.client}</span>
        </nav>

        {/* =========================================================================
            1. HERO SECTION
        ========================================================================= */}
        <header className="mb-14 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold text-accent bg-accent/10 border border-accent/20 uppercase tracking-widest mb-6">
            <span>{project.tag}</span>
          </div>

          <h1 className="font-display uppercase text-[clamp(min(2.25rem,8.2vw),5.5vw,4rem)] leading-[0.98] font-black tracking-tight text-white-soft mb-6">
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
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm text-white-soft bg-accent hover:bg-[#e33420] shadow-[0_0_24px_rgba(249,69,45,0.35)] transition-all hover:-translate-y-0.5 active:translate-y-0"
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
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-medium text-sm text-white-soft bg-bg-secondary border border-border-soft hover:border-accent transition-all"
            >
              <span>Inquire About Similar Architecture</span>
            </button>
          </div>

          {/* Metadata Row: Industry · Scope · Stack · Year */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 p-6 rounded-2xl bg-bg-secondary border border-border-soft">
            <div>
              <div className="flex items-center gap-1.5 text-xs text-muted mb-1">
                <Briefcase size={13} className="text-accent" />
                <span className="uppercase tracking-wider">Industry</span>
              </div>
              <div className="text-sm font-semibold text-white-soft">{project.industry}</div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-muted mb-1">
                <Layers size={13} className="text-accent" />
                <span className="uppercase tracking-wider">Scope</span>
              </div>
              <div className="text-sm font-semibold text-white-soft">{project.scope}</div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-muted mb-1">
                <Cpu size={13} className="text-accent" />
                <span className="uppercase tracking-wider">Core Stack</span>
              </div>
              <div className="text-sm font-semibold text-white-soft truncate" title={project.stack.join(', ')}>
                {project.stack.slice(0, 2).join(', ')}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-1.5 text-xs text-muted mb-1">
                <Calendar size={13} className="text-accent" />
                <span className="uppercase tracking-wider">Year</span>
              </div>
              <div className="text-sm font-semibold text-white-soft">{project.year}</div>
            </div>
          </div>
        </header>

        {/* =========================================================================
            2. PRIMARY SCREENSHOT / BROWSER FRAME MOCKUP
        ========================================================================= */}
        <section aria-label="Interactive Preview" className="mb-16 sm:mb-20">
          <BrowserMockup
            url={project.liveUrl}
            imageUrl={project.imageUrl}
            type={getMockupType(project.slug)}
            screenTitle={`Live Preview: ${project.client}`}
            aspectRatio="aspect-[16/10]"
          />
          {project.liveUrl && (
            <div className="mt-3 text-center text-xs text-muted flex items-center justify-center gap-2">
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
        <section className="mb-16 sm:mb-20">
          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft tracking-tight mb-6 flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span>Project Overview</span>
          </h2>
          <div className="space-y-4 text-muted text-base sm:text-lg leading-relaxed bg-bg-secondary border border-border-soft rounded-2xl p-7 sm:p-9">
            {project.overview.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>
        </section>

        {/* =========================================================================
            4. THE CHALLENGE
        ========================================================================= */}
        <section className="mb-16 sm:mb-20">
          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft tracking-tight mb-6 flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span>The Challenge</span>
          </h2>
          <div className="bg-bg-secondary border border-border-soft rounded-2xl p-7 sm:p-9 text-muted text-base sm:text-lg leading-relaxed">
            <p>{project.challenge}</p>
          </div>
        </section>

        {/* =========================================================================
            5. WHAT WE BUILT (Frontend & Backend Separated)
        ========================================================================= */}
        <section className="mb-16 sm:mb-20">
          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft tracking-tight mb-6 flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span>What We Built</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Frontend Deliverables */}
            <div className="bg-bg-secondary border border-border-soft rounded-2xl p-7 sm:p-8">
              <div className="flex items-center gap-2 text-white-soft font-display uppercase font-bold text-lg mb-4 pb-3 border-b border-border-soft">
                <Code2 size={18} className="text-accent" />
                <span>Frontend Architecture</span>
              </div>
              <ul className="space-y-3 text-sm text-muted">
                {project.whatWeBuilt.frontend.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <CheckCircle2 size={16} className="text-accent shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Backend & Admin Deliverables */}
            <div className="bg-bg-secondary border border-border-soft rounded-2xl p-7 sm:p-8">
              <div className="flex items-center gap-2 text-white-soft font-display uppercase font-bold text-lg mb-4 pb-3 border-b border-border-soft">
                <Layers size={18} className="text-accent" />
                <span>Backend, Admin & SEO Systems</span>
              </div>
              <ul className="space-y-3 text-sm text-muted">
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
            <div className="bg-bg-secondary border border-border-soft rounded-2xl p-7 sm:p-8">
              <h3 className="font-display uppercase text-base sm:text-lg font-bold text-white-soft mb-5">
                Core Functional Modules
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.whatWeBuilt.modules.map((mod, mIdx) => (
                  <div key={mIdx} className="p-4 rounded-xl bg-bg border border-border-soft">
                    <div className="font-display uppercase text-sm font-bold text-accent mb-1">{mod.name}</div>
                    <div className="text-xs text-muted leading-relaxed">{mod.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>

        {/* =========================================================================
            6. TECHNICAL APPROACH
        ========================================================================= */}
        <section className="mb-16 sm:mb-20">
          <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft tracking-tight mb-6 flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span>Technical Approach & Rationale</span>
          </h2>
          <div className="bg-bg-secondary border border-border-soft rounded-2xl p-7 sm:p-9 text-muted text-base sm:text-lg leading-relaxed">
            <p className="mb-6">{project.technicalApproach}</p>

            <div className="pt-4 border-t border-border-soft">
              <div className="text-xs uppercase tracking-wider text-white-soft/70 mb-3 font-semibold">Technology Decisions:</div>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech, tIdx) => (
                  <span key={tIdx} className="px-3 py-1 rounded-full text-xs font-mono bg-bg border border-border-soft text-accent">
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
        <section className="mb-16 sm:mb-20 space-y-6">
          <div>
            <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft tracking-tight mb-6 flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-accent" />
              <span>The Outcome</span>
            </h2>
            <div className="bg-bg-secondary border border-accent/40 rounded-2xl p-7 sm:p-9 text-white-soft relative overflow-hidden">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0 mt-1">
                  <Check className="text-accent" size={20} />
                </div>
                <div>
                  <h3 className="font-display uppercase text-lg sm:text-xl font-bold mb-2">
                    Operational Impact
                  </h3>
                  <p className="text-muted text-base sm:text-lg leading-relaxed mb-4">
                    {project.outcome}
                  </p>
                  {project.liveUrl && (
                    <div className="text-xs text-muted">
                      Live system console: <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-mono">{project.liveUrl}</a>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {project.whatThisDemonstrates && (
            <div className="bg-bg-secondary border border-border-soft rounded-2xl p-7 sm:p-9">
              <div className="text-xs uppercase tracking-wider text-accent font-bold mb-2">Architectural Benchmark</div>
              <h3 className="font-display uppercase text-lg sm:text-xl font-bold text-white-soft mb-3">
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
          <section className="mb-16 sm:mb-20 p-7 sm:p-9 rounded-2xl bg-bg-secondary/60 border border-border-soft">
            <div className="text-xs uppercase tracking-widest text-accent font-bold mb-2">Relevant Services & Peer Benchmarks</div>
            <h2 className="font-display uppercase text-xl sm:text-2xl font-bold text-white-soft mb-6">
              Connected Architecture & Pricing
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.relatedServices && (
                <div>
                  <div className="text-xs uppercase font-bold text-white-soft/80 mb-3 tracking-wider">Related Services & Costs</div>
                  <div className="space-y-2.5">
                    {project.relatedServices.map((srv, sIdx) => (
                      <Link
                        key={sIdx}
                        to={srv.path}
                        className="p-3.5 rounded-xl bg-bg border border-border-soft hover:border-accent text-xs font-semibold text-white-soft hover:text-accent transition-all flex items-center justify-between group"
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
                  <div className="text-xs uppercase font-bold text-white-soft/80 mb-3 tracking-wider">Related Case Studies</div>
                  <div className="space-y-2.5">
                    {project.relatedProjects.map((peer, pIdx) => (
                      <Link
                        key={pIdx}
                        to={`/portfolio/${peer.slug}`}
                        className="p-3.5 rounded-xl bg-bg border border-border-soft hover:border-accent transition-all block group"
                      >
                        <div className="flex items-center justify-between text-xs font-semibold text-white-soft group-hover:text-accent transition-colors mb-1">
                          <span>{peer.name}</span>
                          <ArrowRight size={13} className="text-muted group-hover:text-accent group-hover:translate-x-0.5 transition-transform" />
                        </div>
                        <p className="text-[0.72rem] text-muted leading-relaxed">{peer.desc}</p>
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
        <section aria-label="Project Navigation" className="mb-16 sm:mb-20 pt-8 border-t border-border-soft">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevProject && (
              <Link
                to={`/portfolio/${prevProject.slug}`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="p-6 rounded-2xl bg-bg-secondary border border-border-soft hover:border-accent transition-all text-left group"
              >
                <div className="flex items-center gap-2 text-xs text-muted mb-2">
                  <ArrowLeft size={13} className="group-hover:-translate-x-1 transition-transform" />
                  <span>Previous Project</span>
                </div>
                <div className="font-display uppercase font-bold text-base sm:text-lg text-white-soft group-hover:text-accent transition-colors">
                  {prevProject.client}
                </div>
                <div className="text-xs text-muted truncate mt-1">{prevProject.tag}</div>
              </Link>
            )}

            {nextProject && (
              <Link
                to={`/portfolio/${nextProject.slug}`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
                className="p-6 rounded-2xl bg-bg-secondary border border-border-soft hover:border-accent transition-all text-right group sm:col-start-2"
              >
                <div className="flex items-center justify-end gap-2 text-xs text-muted mb-2">
                  <span>Next Project</span>
                  <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" />
                </div>
                <div className="font-display uppercase font-bold text-base sm:text-lg text-white-soft group-hover:text-accent transition-colors">
                  {nextProject.client}
                </div>
                <div className="text-xs text-muted truncate mt-1">{nextProject.tag}</div>
              </Link>
            )}
          </div>
        </section>

        {/* =========================================================================
            9. FINAL CTA
        ========================================================================= */}
        <section className="bg-bg-secondary border border-accent/30 rounded-3xl p-8 sm:p-12 text-center relative overflow-hidden shadow-2xl">
          <h2 className="font-display uppercase text-[length:min(1.5rem,7vw)] sm:text-4xl font-extrabold text-white-soft tracking-tight mb-4">
            NEED SOMETHING LIKE THIS BUILT?
          </h2>
          <p className="text-muted text-sm sm:text-base max-w-xl mx-auto mb-8 leading-relaxed">
            Schedule a direct strategy consultation with our senior engineers. We evaluate your business requirements and provide a clear, transparent architectural scope.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openContactModal && openContactModal(`Case Study: ${project.client}`)}
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="px-8 py-3.5 rounded-full font-bold text-sm text-white-soft bg-accent hover:bg-[#e33420] shadow-[0_0_24px_rgba(249,69,45,0.35)] transition-all"
            >
              Book Strategy Consultation
            </button>
            <a
              href={`https://wa.me/917684865330?text=Hi%20Digistellar%2C%20I%20saw%20your%20case%20study%20for%20${encodeURIComponent(project.client)}%20and%20want%20to%20discuss%20a%20similar%20project.`}
              target="_blank"
              rel="noopener noreferrer"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-semibold text-sm text-white-soft bg-bg border border-border-soft hover:border-accent transition-all"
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
