/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: "https://siddharth-singh.dev",
  generateRobotsTxt: true,
  sitemapSize: 7000,
  exclude: ["/admin/*", "/auth/*"],
};
