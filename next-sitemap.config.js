/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com',
  generateRobotsTxt: false, // We're using our own robots.txt
  sitemapSize: 50000,
  exclude: ['/login', '/signup', '/profile', '/auth/*', '/api/*', '/404', '/500'],
  changefreq: 'weekly',
  priority: 0.7,
  autoLastmod: true,
  robotsTxtOptions: {
    sitemaps: [
      `${process.env.NEXT_PUBLIC_APP_URL || 'https://yourdomain.com'}/sitemap.xml`,
    ],
  },
};
