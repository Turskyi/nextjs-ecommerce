import { MetadataRoute } from 'next';
import { DOMAIN } from '../../constants';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/cart', '/add-product', '/update-product', '/api/'],
    },
    sitemap: `${DOMAIN}/sitemap.xml`,
  };
}
