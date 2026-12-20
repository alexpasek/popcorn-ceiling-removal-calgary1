module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://popcorn-ceiling-removal-milton.pages.dev',
  generateRobotsTxt: true,
  exclude: ['/api/*', '/thank-you', '/get-quote', '/milton/knockdown-ceiling-texture', '/milton/ceiling-texture-repair'],
  autoLastmod: false,
  generateIndexSitemap: false,
  robotsTxtOptions: { policies: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/thank-you'] }] },
};
