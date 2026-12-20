/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      { source: '/about', destination: '/about-us', permanent: true },
      { source: '/get-quote', destination: '/quote', permanent: true },
      { source: '/milton/knockdown-ceiling-texture', destination: '/services/knockdown-ceiling-texture', permanent: true },
      { source: '/milton/ceiling-texture-repair', destination: '/services/knockdown-ceiling-repair', permanent: true },
    ];
  },
};
export default nextConfig;
