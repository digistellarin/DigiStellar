import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import SEO from '../components/SEO';
import { articles } from '../data/articles';
import NotFoundPage from './NotFoundPage';

const formatDate = (iso: string) => {
  const [year, month, day] = iso.split('-').map(Number);
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  return `${day} ${months[month - 1]} ${year}`;
};

export default function ArticlePage({ openContactModal }: { openContactModal: (service?: string) => void }) {
  const { slug } = useParams();
  const article = articles.find(item => item.slug === slug);
  if (!article) return <NotFoundPage />;

  const url = `https://digistellar.in/blog/${article.slug}`;
  const organization = { '@type': 'Organization', name: 'Digistellar', url: 'https://digistellar.in/' };
  const schema = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: article.title,
      description: article.description,
      url,
      mainEntityOfPage: url,
      image: 'https://digistellar.in/og-image.jpg',
      datePublished: article.published,
      dateModified: article.updated,
      author: organization,
      publisher: organization,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://digistellar.in/' },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://digistellar.in/blog' },
        { '@type': 'ListItem', position: 3, name: article.title, item: url },
      ],
    },
  ];

  return (
    <main className={`pg pg-${article.tone}`}>
      <SEO title={article.metaTitle} description={article.description} canonical={url} ogType="article" schema={schema} />

      <article>
        <nav aria-label="Breadcrumb" className="pg-crumb">
          <Link to="/">Home</Link>
          <span>/</span>
          <Link to="/blog">Blog</Link>
        </nav>
        <header className="pg-hero">
          <h1 className="pg-title">{article.title}</h1>
          <p>{article.intro}</p>
          <p className="mt-6">By the Digistellar team. Updated <time dateTime={article.updated}>{formatDate(article.updated)}</time></p>
        </header>

        <div className="pg-body">
          {article.sections.map(section => (
            <section key={section.heading} className="pg-section pg-split">
              <h2 className="pg-h2">{section.heading}</h2>
              <div className="pg-text">{section.body}</div>
            </section>
          ))}
        </div>
      </article>

      <section className="pg-cta pg-cta-end text-center">
        <h2 className="pg-h2">{article.cta.heading}</h2>
        <p className="max-w-2xl mx-auto mb-8">{article.cta.text}</p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button type="button" className="pg-btn pg-btn-solid" onClick={() => openContactModal(article.cta.service)}>{article.cta.button}</button>
          <a href="https://wa.me/917684865330" target="_blank" rel="noopener noreferrer" className="pg-btn pg-btn-line">
            <MessageCircle size={18} /> Chat on WhatsApp
          </a>
        </div>
      </section>

      <section className="pg-section pg-plain">
        <h2 className="pg-h2">Read next</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {articles.filter(item => item !== article).map(item => (
            <Link key={item.slug} to={`/blog/${item.slug}`} className="pg-card pg-card-link">
              <h3 className="pg-h3">{item.title}</h3>
              <p>{item.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
