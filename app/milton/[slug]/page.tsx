import Link from 'next/link';
import { notFound } from 'next/navigation';
import { MILTON_AREAS, toSlug } from '@/data/neighborhoods';
import { SERVICES, serviceHref } from '@/data/services';
import { SITE } from '@/data/site';
import JsonLd from '@/components/JsonLd';
export const dynamicParams = false;
export function generateStaticParams() { return MILTON_AREAS.map(area => ({ slug: toSlug(area.name) })); }
export function generateMetadata({ params }: { params: { slug: string } }) {
  const area = MILTON_AREAS.find(a => toSlug(a.name) === params.slug);
  if (!area) return {};
  const title = `Popcorn Ceiling Removal ${area.name}, Milton`;
  const description = `Ceiling removal, drywall repairs and interior painting in ${area.name}, Milton. ${area.detail}`;
  return { title, description, alternates: { canonical: `/milton/${params.slug}` }, openGraph: { title, description, url: `/milton/${params.slug}` } };
}
export default function Page({ params }: { params: { slug: string } }) {
  const area = MILTON_AREAS.find(a => toSlug(a.name) === params.slug);
  if (!area) notFound();
  const url = `${SITE.domain}/milton/${params.slug}`;
  return <section className="container-x py-12">
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: `Ceiling and interior finishing in ${area.name}, Milton`, url, provider: { '@id': `${SITE.domain}/#business` }, areaServed: { '@type': 'Place', name: `${area.name}, Milton, Ontario` } }} />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.domain }, { '@type': 'ListItem', position: 2, name: 'Milton', item: `${SITE.domain}/milton` }, { '@type': 'ListItem', position: 3, name: area.name, item: url }] }} />
    <nav aria-label="Breadcrumb" className="text-sm"><Link href="/">Home</Link> / <Link href="/milton">Milton neighbourhoods</Link> / {area.name}</nav>
    <p className="mt-8 text-primary-600 font-semibold">{area.name} · Milton, Ontario</p><h1 className="mt-3 text-4xl sm:text-5xl font-extrabold max-w-4xl">Popcorn ceiling removal in {area.name}</h1>
    <p className="mt-5 text-lg max-w-3xl">Refresh your {area.name} home with ceiling texture removal, smooth finishing, drywall repairs and interior painting. Discuss the rooms, surface condition and finished appearance you want before work is scheduled.</p>
    <div className="mt-6 flex flex-wrap gap-3"><Link href="/quote" className="btn btn-primary">Request a {area.name} estimate</Link><a href={SITE.phoneHref} className="btn border">{SITE.phone}</a></div>
    <div className="mt-10 grid md:grid-cols-2 gap-8"><div className="card p-7"><h2 className="text-2xl font-bold">Planning work in {area.name}</h2><p className="mt-4">{area.detail}</p><p className="mt-4">Include room measurements, ceiling height, photos and your preferred timing. Mention any painted texture, stains, loose tape or lighting changes so the estimate covers the preparation involved.</p></div><div className="card p-7"><h2 className="text-2xl font-bold">Choose the finishing scope</h2><p className="mt-4">A ceiling can need more than texture removal. Ask for repairs, skim coating, sanding, primer and painting to be listed separately so you know what is included.</p><p className="mt-4">For older or unknown materials, arrange assessment before disturbing the ceiling. Work can be planned once the surface is suitable for the proposed treatment.</p></div></div>
    <h2 className="mt-12 text-2xl font-bold">Services available in {area.name}</h2><div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">{SERVICES.map(s => <Link key={s.slug} href={serviceHref(s.slug)} className="card p-5"><h3 className="font-bold">{s.name}</h3><p className="mt-2 text-sm text-muted">{s.summary}</p></Link>)}</div>
    <p className="mt-10"><Link href="/milton" className="underline">View all Milton neighbourhoods</Link> or <Link href="/contact" className="underline">contact us</Link> to discuss access and your project scope.</p>
  </section>;
}
