import { MetadataRoute } from 'next';
import { prisma } from '@/lib/db/prisma';
import { DOMAIN } from '../../constants';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = DOMAIN;

  // Static pages
  const staticRoutes: MetadataRoute.Sitemap = [
    '',
    '/about-us',
    '/contact',
    '/press-kit',
    '/terms-of-use',
    '/privacy-policy',
    '/return-policy',
    '/cookie-policy',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: route === '' ? 1.0 : 0.7,
  }));

  // Dynamic product pages
  let productRoutes: MetadataRoute.Sitemap = [];
  try {
    const products = await prisma.product.findMany({
      select: {
        id: true,
        updatedAt: true,
        createdAt: true,
      },
    });

    productRoutes = products.map((product) => ({
      url: `${baseUrl}/products/${product.id}`,
      lastModified: product.updatedAt || product.createdAt || new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    }));
  } catch (error) {
    console.error('Error fetching products for sitemap:', error);
  }

  return [...staticRoutes, ...productRoutes];
}
