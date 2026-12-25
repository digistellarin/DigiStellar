import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

export interface SEOProps {
  title: string;
  description: string;
  canonical?: string;
  ogImage?: string;
  ogType?: 'website' | 'article' | 'service';
  schema?: Record<string, any> | Array<Record<string, any>>;
  noindex?: boolean;
  themeColor?: string;
}

export default function SEO({
  title,
  description,
  canonical,
  ogImage = 'https://digistellar.in/og-image.jpg',
  ogType = 'website',
  schema,
  noindex = false,
  themeColor = '#0c0c0e',
}: SEOProps) {
  const { pathname } = useLocation();

  // Determine path to use: custom canonical if specified, otherwise current route's pathname
  let path = pathname;
  if (canonical) {
    try {
      if (canonical.startsWith('http')) {
        const url = new URL(canonical);
        path = url.pathname;
      } else {
        path = canonical;
      }
    } catch {
      path = canonical;
    }
  }

  // Strip query strings and hash anchors (e.g. ?utm_source=x or #section)
  path = path.split('?')[0].split('#')[0];

  // Strip trailing slash except on the homepage ('/')
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1);
  }

  // Ensure leading slash
  if (!path.startsWith('/')) {
    path = '/' + path;
  }

  const canonicalUrl = `https://digistellar.in${path}`;

  return (
    <Helmet>
      {/* Primary Meta Tags */}
      <title>{title}</title>
      <meta name="title" content={title} />
      <meta name="description" content={description} />
      <link rel="canonical" href={canonicalUrl} />
      <meta name="robots" content={noindex ? "noindex, nofollow" : "index, follow"} />
      <meta name="theme-color" content={themeColor} />

      {/* Open Graph / Facebook / LinkedIn / WhatsApp */}
      <meta property="og:type" content={ogType} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content="Digistellar" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:url" content={canonicalUrl} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={ogImage} />

      {/* Structured Data (JSON-LD) */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
}
