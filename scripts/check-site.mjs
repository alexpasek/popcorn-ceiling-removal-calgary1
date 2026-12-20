import fs from 'node:fs';
import path from 'node:path';
const root = '.next/server/app';
const origin = process.env.NEXT_PUBLIC_SITE_URL || 'https://popcorn-ceiling-removal-milton.pages.dev';
const files = [];
function walk(dir) { for (const item of fs.readdirSync(dir, { withFileTypes: true })) { const file = path.join(dir, item.name); if (item.isDirectory()) walk(file); else if (file.endsWith('.html')) files.push(file); } }
walk(root);
const pages = new Map(files.map(file => [('/'+path.relative(root,file).replace(/\.html$/, '').replace(/^index$/, '')).replace(/\/$/, '') || '/', file]));
const failures = [];
const oldLocation = /calgary|airdrie|chestermere|cochrane|okotoks|alberta|beltline|kensington|18253653770|220 Southpoint|T4B 5P4/i;
let checked = 0;
for (const [route, file] of pages) {
  if (route.startsWith('/_')) continue;
  const html = fs.readFileSync(file,'utf8');
  if (html.includes('NEXT_REDIRECT')) continue;
  checked++;
  const fail = message => failures.push(`${route}: ${message}`);
  if (oldLocation.test(html)) fail('old city/business reference');
  if ((html.match(/<h1(?:\s|>)/g)||[]).length !== 1) fail('must have one h1');
  if (!/<title>[^<]+<\/title>/.test(html)) fail('missing title');
  if (!/<meta name="description" content="[^"]+"/.test(html)) fail('missing description');
  if (route !== '/thank-you') {
    if (!html.includes('rel="canonical"')) fail('missing canonical');
    if (/<meta name="robots" content="[^"]*noindex/.test(html)) fail('unexpected noindex');
    const canonical = html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    if (canonical && canonical.replace(/\/$/,'') !== (origin+(route==='/'?'':route)).replace(/\/$/,'')) fail(`wrong canonical ${canonical}`);
  }
  for (const match of html.matchAll(/(?:href|src)="(\/[^"?#]*)/g)) {
    const url = decodeURIComponent(match[1]).replace(/\/$/,'') || '/';
    if (url.startsWith('/_next/')) continue;
    if (!pages.has(url) && !fs.existsSync(path.join('public',url)) && !fs.existsSync(path.join(root,url+'.body'))) fail(`missing link or asset ${url}`);
  }
  for (const match of html.matchAll(/<script\b[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
    try { JSON.parse(match[1]); } catch { fail('invalid JSON-LD'); }
  }
}
const sitemap=fs.readFileSync('public/sitemap.xml','utf8');
if (oldLocation.test(sitemap)) failures.push('sitemap: old city');
for (const [route,file] of pages) {
  if (route.startsWith('/_') || route==='/thank-you' || fs.readFileSync(file,'utf8').includes('NEXT_REDIRECT')) continue;
  if (!sitemap.includes(`<loc>${origin}${route==='/'?'':route}</loc>`) && !sitemap.includes(`<loc>${origin}${route}</loc>`)) failures.push(`${route}: missing sitemap entry`);
}
if (failures.length) { console.error([...new Set(failures)].join('\n')); process.exit(1); }
console.log(`Passed: ${checked} rendered pages, local links/assets, titles, descriptions, canonicals, JSON-LD, city cleanup and sitemap coverage.`);
