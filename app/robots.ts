import { MetadataRoute } from 'next';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://ritemconsulting.com';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/studio/', '/api/', '/book-consultation/confirmation'],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
