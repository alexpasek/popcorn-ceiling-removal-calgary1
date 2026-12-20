import Link from 'next/link';
import { SITE } from '@/data/site';
export default function Footer() {
  return <footer className="mt-16 border-t bg-bg-soft pb-20 md:pb-0"><div className="container-x py-10 grid gap-8 md:grid-cols-3">
    <div><p className="font-bold text-ink">{SITE.brand}</p><p className="mt-2 text-sm">Serving Milton, Ontario and its neighbourhoods.</p><a href={SITE.phoneHref} className="mt-3 inline-block font-semibold text-primary-600">{SITE.phone}</a><p className="mt-3 text-sm">{SITE.hours}</p>{SITE.address.street && <address className="mt-3 not-italic text-sm">{SITE.address.street}, Milton, ON {SITE.address.postalCode}</address>}{SITE.googleMapsUrl && <a href={SITE.googleMapsUrl} className="block mt-3 underline" target="_blank" rel="noopener noreferrer">View our Google Business Profile</a>}</div>
    <div><p className="font-bold">Ceiling and interior services</p><p className="mt-2 text-sm">Popcorn removal, smooth ceilings, drywall installation and repair, knockdown texture, wallpaper removal and interior painting.</p><Link href="/services" className="inline-block mt-3 underline">Explore all services</Link></div>
    <div><p className="font-bold">Plan your project</p><div className="mt-2 grid gap-2"><Link href="/milton">Milton neighbourhoods</Link><Link href="/quote">Request an estimate</Link><Link href="/contact">Contact details</Link><Link href="/privacy">Privacy</Link></div><p className="mt-4 text-xs text-muted">© {new Date().getFullYear()} {SITE.brand}</p></div>
  </div></footer>;
}
