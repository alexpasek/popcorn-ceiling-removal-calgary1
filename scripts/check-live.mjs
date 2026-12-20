import assert from 'node:assert/strict';
const base = (process.argv[2] || 'http://localhost:8788').replace(/\/$/, '');
const canonicalOrigin = process.env.NEXT_PUBLIC_SITE_URL || 'https://popcorn-ceiling-removal-milton.pages.dev';
const old = /calgary|airdrie|chestermere|cochrane|okotoks|alberta|beltline|kensington|18253653770|220 Southpoint|T4B 5P4/i;
const sitemapResponse = await fetch(`${base}/sitemap.xml`);
assert.equal(sitemapResponse.status,200,'sitemap');
const sitemap = await sitemapResponse.text();
const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(match => match[1]);
assert(urls.length >= 50,'sitemap should contain the full site');
const assets = new Set();
const results=[];
for (let i=0;i<urls.length;i+=5) {
  await Promise.all(urls.slice(i,i+5).map(async canonical => {
    const pathname=new URL(canonical).pathname;
    const response=await fetch(base+pathname);
    assert.equal(response.status,200,pathname);
    const html=await response.text();
    assert(!old.test(html),`old location on ${pathname}`);
    assert(!html.includes('under construction'),`maintenance page at ${pathname}`);
    assert.equal((html.match(/<h1(?:\s|>)/g)||[]).length,1,`H1 ${pathname}`);
    const actual=html.match(/rel="canonical" href="([^"]+)"/)?.[1];
    assert.equal(actual?.replace(/\/$/,''),`${canonicalOrigin}${pathname}`.replace(/\/$/,''),`canonical ${pathname}`);
    assert(html.includes('tel:+16478243723'),`phone ${pathname}`);
    assert(html.includes('ZtvD8o6fXxrvNP7H6'),`Google profile ${pathname}`);
    for (const match of html.matchAll(/(?:src|href)="(\/[^"?#]+\.(?:jpg|png|svg|webp|css|js))(?:[?][^"]*)?"/g)) assets.add(match[1]);
    results.push(pathname);
  }));
}
for (let i=0,list=[...assets];i<list.length;i+=8) await Promise.all(list.slice(i,i+8).map(async asset => assert.equal((await fetch(base+asset,{method:'HEAD'})).status,200,asset)));
for (const route of ['/milton/not-a-neighbourhood','/calgary','/services/not-a-service']) assert.equal((await fetch(base+route)).status,404,`unknown route ${route}`);
for (const [route,target] of [['/get-quote','/quote'],['/about','/about-us'],['/milton/ceiling-texture-repair','/services/knockdown-ceiling-repair']]) {
 const response=await fetch(base+route,{redirect:'manual'});
 assert([301,308].includes(response.status),`redirect ${route}: ${response.status}`);
 assert.equal(new URL(response.headers.get('location'),base).pathname,target);
}
const thank=await (await fetch(`${base}/thank-you`)).text();
assert(/name="robots" content="[^"]*noindex/.test(thank),'thank-you noindex');
const statusResponse=await fetch(`${base}/api/quote`);assert.equal(statusResponse.status,200,'quote status');
const status=await statusResponse.json();
const post=body=>fetch(`${base}/api/quote`,{method:'POST',headers:{'Content-Type':'application/json'},body});
assert.equal((await post('{}')).status,400,'required fields');
assert.equal((await post('invalid JSON')).status,400,'malformed form');
assert.equal((await post('a'.repeat(16001))).status,413,'oversized form');
if(!status.available) assert.equal((await post(JSON.stringify({name:'Deployment validation',phone:'0000000000',ts:String(Date.now()-10000),company:'',message:'Delivery configuration check; no email should be sent.'}))).status,503,'unconfigured delivery must not report success');
console.log(JSON.stringify({origin:base,pages:results.length,assets:assets.size,checks:['HTTP status','Milton content','canonical URLs','phone and Google profile','images/CSS/JS','404s','redirects','noindex thank-you','quote validation and honest delivery status'],emailDeliveryConfigured:status.available},null,2));
