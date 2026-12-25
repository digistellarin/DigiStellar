// Runs after the two Vite builds. Writes a finished HTML file for every page in
// public/sitemap.xml, so search engines and link previews get the real title,
// description and text without running JavaScript. A new page must be added to
// the sitemap, otherwise it returns 404 when opened directly.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { render } from '../dist-ssr/entry-server.js';

const template = readFileSync('dist/index.html', 'utf8');
const sitemap = readFileSync('public/sitemap.xml', 'utf8');
const routes = [...sitemap.matchAll(/<loc>https:\/\/digistellar\.in([^<]*)<\/loc>/g)].map(m => m[1] || '/');

const pages = [
  ...routes.map(route => [route, route === '/' ? 'dist/index.html' : `dist${route}/index.html`]),
  ['/thank-you', 'dist/thank-you/index.html'],
  ['/404', 'dist/404.html'],
];

for (const [route, file] of pages) {
  const html = render(route);
  // React puts <title>, <meta> and <link> first when the app has no <head>.
  const head = html.match(/^(?:<title[^>]*>[^<]*<\/title>|<(?:meta|link)[^>]*>)*/)[0];
  const body = html.slice(head.length);
  if (!head.includes('<title') || !body.includes('<h1')) throw new Error(`Prerender: ${route} has no title or h1`);
  const page = template
    .replace('</head>', () => `${head}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
  if (!page.includes('<h1')) throw new Error('Prerender: #root not found in dist/index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, page);
}
rmSync('dist-ssr', { recursive: true });
console.log(`Prerendered ${pages.length} pages`);
