// Tells Bing and other IndexNow search engines about every page in the live sitemap.
// Run after a deploy: node scripts/indexnow.mjs
import { readdirSync } from 'node:fs';

const HOST = 'digistellar.in';
const keyFile = readdirSync(new URL('../public/', import.meta.url)).find(name => /^[0-9a-f]{32}\.txt$/.test(name));
if (!keyFile) throw new Error('No IndexNow key file in public/');
const key = keyFile.replace('.txt', '');

const live = await fetch(`https://${HOST}/${keyFile}`);
if (!live.ok || (await live.text()).trim() !== key) throw new Error(`Key file is not live yet (${live.status})`);

const sitemap = await (await fetch(`https://${HOST}/sitemap.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
if (!urlList.length) throw new Error('No pages found in the sitemap');

const response = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key, keyLocation: `https://${HOST}/${keyFile}`, urlList }),
});
console.log(`Sent ${urlList.length} pages: ${response.status} ${await response.text()}`);
if (!response.ok) process.exitCode = 1;
