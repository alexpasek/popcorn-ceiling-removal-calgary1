import Link from 'next/link';
import JsonLd from './JsonLd';
import NeighborhoodGrid from './NeighborhoodGrid';
import { SITE } from '@/data/site';
import { SERVICES, serviceHref } from '@/data/services';
export function serviceMetadata(slug: string) {
  const service = SERVICES.find(s => s.slug === slug)!;
  return { title: `${service.name} Milton | ${SITE.brand}`, description: service.summary, alternates: { canonical: serviceHref(slug) }, openGraph: { title: `${service.name} in Milton`, description: service.summary, url: serviceHref(slug), images: [{ url: service.image, alt: `${service.name} finish example` }] } };
}
export default function ServicePage({ slug }: { slug: string }) {
  const service = SERVICES.find(s => s.slug === slug)!;
  const url = `${SITE.domain}${serviceHref(slug)}`;
  return <>
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#service`, name: `${service.name} in Milton`, description: service.summary, url, serviceType: service.name, areaServed: { '@type': 'City', name: 'Milton, Ontario' }, provider: { '@id': `${SITE.domain}/#business` } }} />
    <JsonLd data={{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: SITE.domain }, { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE.domain}/services` }, { '@type': 'ListItem', position: 3, name: service.name, item: url }] }} />
    <section className="bg-bg-soft border-b"><div className="container-x py-12 grid md:grid-cols-2 gap-10 items-center"><div>
      <nav aria-label="Breadcrumb" className="text-sm"><Link href="/">Home</Link> / <Link href="/services">Services</Link></nav>
      <p className="mt-6 text-primary-600 font-semibold">Milton, Ontario</p><h1 className="mt-3 text-4xl sm:text-5xl font-extrabold text-ink">{service.name} in Milton</h1><p className="mt-5 text-lg text-muted">{service.summary}</p>
      <div className="mt-6 flex flex-wrap gap-3"><Link href="/quote" className="btn btn-primary">Request an estimate</Link><a href={SITE.phoneHref} className="btn border">{SITE.phone}</a></div>
    </div><img src={service.image} alt={`${service.name} finish example`} className="w-full rounded-2xl border max-h-96 object-cover" /></div></section>
    <section className="container-x py-12 grid md:grid-cols-2 gap-10"><div><h2 className="text-2xl font-bold">What the work involves</h2><ol className="mt-5 space-y-4 list-decimal pl-5">{service.process.map(step => <li key={step}>{step}</li>)}</ol></div><div className="card p-7"><h2 className="text-2xl font-bold">Planning your Milton project</h2><p className="mt-4">{service.planning}</p><h3 className="mt-6 font-bold text-lg">Agree the finish before work starts</h3><p className="mt-3">{service.finish}</p><p className="mt-4">Pricing and scheduling depend on the actual scope. Request a written estimate for your property.</p></div></section>
    <section className="container-x"><h2 className="text-2xl font-bold">Related services</h2><div className="mt-5 flex flex-wrap gap-3">{SERVICES.filter(s => s.slug !== slug).map(s => <Link key={s.slug} href={serviceHref(s.slug)} className="btn border">{s.name}</Link>)}</div></section>
    <NeighborhoodGrid />
  </>;
}
