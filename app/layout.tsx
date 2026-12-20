import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import MobileCTA from '@/components/MobileCTA';
import JsonLd from '@/components/JsonLd';
import { SITE } from '@/data/site';

export const metadata: Metadata = {
  metadataBase: new URL(SITE.domain),
  icons: { icon: '/icon.svg' },
  title: { default: 'Popcorn Ceiling Removal Milton | Popcorn Ceiling Removal Pro', template: '%s' },
  description: SITE.description,
  robots: { index: true, follow: true },
  openGraph: { type: 'website', locale: 'en_CA', siteName: SITE.brand, images: [{ url: '/images/before-after/after.jpg', alt: 'Smooth ceiling finish' }] },
  twitter: { card: 'summary_large_image' },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const business = {
    '@context': 'https://schema.org', '@type': 'HomeAndConstructionBusiness',
    '@id': `${SITE.domain}/#business`, name: SITE.brand, url: SITE.domain,
    description: SITE.description, telephone: SITE.phoneHref.replace('tel:', ''),
    image: `${SITE.domain}/images/before-after/after.jpg`,
    openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '18:30' }, { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Sunday', opens: '08:00', closes: '13:30' }],
    areaServed: { '@type': 'City', name: 'Milton', containedInPlace: { '@type': 'AdministrativeArea', name: 'Ontario, Canada' } },
    ...(SITE.address.street ? { address: { '@type': 'PostalAddress', streetAddress: SITE.address.street, addressLocality: 'Milton', addressRegion: 'ON', postalCode: SITE.address.postalCode, addressCountry: 'CA' } } : {}),
    ...(SITE.googleMapsUrl ? { hasMap: SITE.googleMapsUrl, sameAs: [SITE.googleMapsUrl] } : {}),
  };
  return <html lang="en-CA"><body>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:block focus:p-4">Skip to content</a>
    <Header /><JsonLd data={business} /><main id="main-content">{children}</main><Footer /><MobileCTA />
  </body></html>;
}
