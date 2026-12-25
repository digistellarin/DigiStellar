import { useState } from 'react';
import { Link } from 'react-router-dom';
import { projectsData } from '../data/projectsData';
import SEO from '../components/SEO';

const FILTER_TAGS = ['All', 'Web Development', 'Admin Dashboards', 'Pharma & Healthcare', 'Education'];

export default function PortfolioGridPage({ openContactModal }: { openContactModal?: (serviceTitle?: string) => void }) {
  const [activeFilter, setActiveFilter] = useState('All');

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

  return (
    <main id="portfolio-main" className="hp">
      <SEO
        title="Our Work — Web Development Projects & Case Studies | Digistellar"
        description="Explore verifiable web platforms, server-rendered corporate portals, and custom operational dashboards built in-house by Digistellar."
        canonical="https://digistellar.in/portfolio"
        schema={itemListSchema}
      />

      <section className="hp-work hp-top">
        <div className="hp-wrap">
          <h1>Projects we’ve built</h1>
          <p className="hp-intro">Websites, apps and dashboards designed and built by our own team. Open the live sites and try them.</p>

          <div className="hp-chips hp-gap" role="group" aria-label="Filter projects">
            {FILTER_TAGS.map(tag => (
              <button key={tag} type="button" className="pg-chip" aria-pressed={activeFilter === tag} onClick={() => setActiveFilter(tag)}>
                {tag}
              </button>
            ))}
          </div>

          <div className="hp-cards hp-cards-top">
            {filteredProjects.map(project => (
              <article key={project.slug} id={`portfolio-card-${project.slug}`} className={`hp-card pg-${project.tone} hp-card-tone`}>
                <div className="hp-card-copy">
                  <h2>{project.client}</h2>
                  <p>{project.oneLine}</p>
                  <div className="hp-card-links">
                    <Link className="hp-link" to={`/portfolio/${project.slug}`} aria-label={`Case study: ${project.client}`}>Case study</Link>
                    {project.liveUrl && (
                      <a className="hp-link" href={project.liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${project.client} website`}>Visit website</a>
                    )}
                  </div>
                </div>
                <div className="hp-card-shot">
                  <img src={project.imageUrl} alt={`${project.client} screenshot`} width={1300} height={650} loading="lazy" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="hp-audit">
        <div className="hp-wrap">
          <div className="hp-audit-copy">
            <h2>Have a project in mind?</h2>
            <p>From a company website to a full internal dashboard, tell us what you need and we’ll tell you what it takes.</p>
            <div className="hp-actions">
              <button type="button" className="hp-btn hp-btn-solid" onClick={() => openContactModal?.('Custom Web Development')}>Discuss your project</button>
              <a className="hp-btn hp-btn-line" href="https://wa.me/917684865330?text=Hi%20Digistellar%2C%20I%20saw%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20development%20project." target="_blank" rel="noopener noreferrer">Chat on WhatsApp</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
