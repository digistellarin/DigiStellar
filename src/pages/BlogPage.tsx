import React from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import { articles } from '../data/articles';

export default function BlogPage() {
  return (
    <main id="blog-main" className="hp">
      <SEO
        title="Blog: Websites, Apps & Marketing Guides | Digistellar"
        description="Plain guides from the Digistellar team in Hyderabad on websites, mobile apps, Google Maps and marketing, with real prices and steps you can follow."
        canonical="https://digistellar.in/blog"
        schema={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'Digistellar Blog',
          url: 'https://digistellar.in/blog',
          blogPost: articles.map(article => ({
            '@type': 'BlogPosting',
            headline: article.title,
            url: `https://digistellar.in/blog/${article.slug}`,
            datePublished: article.published,
          })),
        }}
      />
      <section className="hp-top">
        <div className="hp-wrap">
          <h1>Guides for growing a business online</h1>
          <p className="hp-intro">Real prices, clear steps and the rules worth knowing, written by the team that does the work.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 hp-gap">
            {articles.map(article => (
              <Link key={article.slug} to={`/blog/${article.slug}`} className={`pg-post pg-${article.tone}`}>
                <h2>{article.title}</h2>
                <p>{article.description}</p>
                <span>Read the guide</span>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
