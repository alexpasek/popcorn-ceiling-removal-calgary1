import Link from 'next/link';
import { SITE } from '@/data/site';
const links = [['Services', '/services'], ['Milton areas', '/milton'], ['About', '/about-us'], ['Guides', '/blog'], ['FAQ', '/faq'], ['Contact', '/contact']];
export default function Header() {
  return <header className="border-b bg-white"><div className="container-x py-4">
    <div className="flex flex-wrap items-center justify-between gap-4">
      <Link href="/" className="font-extrabold text-ink text-lg sm:text-xl"><span className="block">{SITE.brand}</span><span className="block text-sm font-medium text-primary-600">Milton, Ontario</span></Link>
      <a href={SITE.phoneHref} className="btn btn-primary">{SITE.phone}</a>
    </div>
    <nav aria-label="Main navigation" className="mt-4 flex flex-wrap gap-x-5 gap-y-3 text-sm font-medium">{links.map(([label, href]) => <Link key={href} href={href} className="hover:underline">{label}</Link>)}<Link href="/quote" className="text-primary-600 font-bold">Get a quote</Link></nav>
  </div></header>;
}
