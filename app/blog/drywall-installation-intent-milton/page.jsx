import Link from 'next/link';
import { SITE } from '@/data/site';
import JsonLd from '@/components/JsonLd';
const title = 'Drywall Installation or Repair in Milton: Choosing the Scope';
const description = 'Decide whether the project needs new board, a targeted repair or a full-surface finish before comparing installation estimates.';
export const metadata = { title, description, alternates: { canonical: '/blog/drywall-installation-intent-milton/' }, openGraph: { title, description, type: 'article', url: '/blog/drywall-installation-intent-milton/' } };
const steps = ['Use targeted repair for isolated damage when the surrounding board and finish are sound.', 'Discuss replacement where damage is extensive or the substrate is unstable.', 'For new installation, confirm framing and the readiness of other trades before walls are closed.', 'Choose the finish with the room lighting and intended paint sheen in mind.', 'Request a written scope covering board, joint treatment, finishing and cleanup.'];
export default function Page() { return <article className="container-x py-12 max-w-4xl">
<JsonLd data={{ '@context': 'https://schema.org', '@type': 'Article', headline: title, description, dateModified: '2026-12-19', author: { '@type': 'Organization', name: SITE.brand }, publisher: { '@id': `${SITE.domain}/#business` }, mainEntityOfPage: `${SITE.domain}/blog/drywall-installation-intent-milton/` }} />
<Link href="/blog" className="underline">Milton project guides</Link><h1 className="mt-6 text-4xl font-extrabold">{title}</h1><p className="mt-5 text-lg">{description}</p><p className="mt-3 text-sm text-muted">Updated December 19, 2026</p>
<h2 className="mt-10 text-2xl font-bold">What to include in the estimate</h2><ol className="mt-5 space-y-5 list-decimal pl-5">{steps.map(step => <li key={step}>{step}</li>)}</ol>
<h2 className="mt-10 text-2xl font-bold">Compare the same finished result</h2><p className="mt-4">An estimate for preparation only cannot be compared directly with one that includes primer and paint. Ask what happens if additional surface damage is discovered and how changes will be agreed.</p><p className="mt-4">The final price and schedule depend on the condition, size and access at your Milton property. Request a project-specific written quote.</p>
<div className="mt-8 flex flex-wrap gap-3"><Link className="btn border" href="/services/drywall-installation">View service details</Link><Link className="btn btn-primary" href="/quote">Request a Milton estimate</Link></div>
</article>; }
