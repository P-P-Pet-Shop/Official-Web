import type { APIRoute } from 'astro';

const site = 'https://pandppetshop.lk';

const pages = [
  { loc: '/', priority: '1.0', changefreq: 'weekly' },
  { loc: '/shop', priority: '0.9', changefreq: 'daily' },
  { loc: '/services', priority: '0.8', changefreq: 'monthly' },
  { loc: '/gallery', priority: '0.8', changefreq: 'weekly' },
  { loc: '/about', priority: '0.7', changefreq: 'monthly' },
  { loc: '/contact', priority: '0.7', changefreq: 'monthly' },
  { loc: '/shop/drools-focus-adult-super-premium-dog-food', priority: '0.8', changefreq: 'weekly' },
  { loc: '/shop/royal-canin-mini-adult-wet-gravy-pouch', priority: '0.8', changefreq: 'weekly' },
  { loc: '/shop/me-o-tuna-adult-cat-dry-food', priority: '0.8', changefreq: 'weekly' },
  { loc: '/shop/bayer-bolfo-anti-tick-and-flea-powder', priority: '0.8', changefreq: 'weekly' },
  { loc: '/shop/pet-tabs-plus-daily-vitamin-mineral-supplement', priority: '0.8', changefreq: 'weekly' },
  { loc: '/shop/heavy-duty-reflective-comfort-dog-harness', priority: '0.8', changefreq: 'weekly' },
  { loc: '/shop/non-slip-stainless-steel-pet-food-water-bowl', priority: '0.8', changefreq: 'weekly' },
  { loc: '/shop/vitakraft-australian-budgie-parrot-seed-mix', priority: '0.8', changefreq: 'weekly' },
  { loc: '/shop/crispy-muesli-complete-hamster-guinea-pig-food', priority: '0.8', changefreq: 'weekly' },
];

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().split('T')[0];
  const urls = pages
    .map(
      (p) => `  <url>
    <loc>${site}${p.loc}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority}</priority>
  </url>`
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

