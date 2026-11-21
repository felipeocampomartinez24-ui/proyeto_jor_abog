import type { MetadataRoute } from 'next';
import { getAllPosts } from '@/sanity/lib/queries';
import { siteConfig } from '@/lib/siteConfig';

export const revalidate = 60;

const STATIC_ROUTES = [
  '',
  '/noticias-juridicas',
  '/bitacora-de-viaje',
  '/cuspides-e-historias',
  '/historia-y-contactos',
];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getAllPosts();

  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteConfig.url}${route}`,
    lastModified: new Date(),
    changeFrequency: route === '' ? 'daily' : 'weekly',
    priority: route === '' ? 1 : 0.8,
  }));

  const postEntries: MetadataRoute.Sitemap = posts
    .filter((post) => Boolean(post.slug))
    .map((post) => ({
      url: `${siteConfig.url}/articulo/${post.slug}`,
      lastModified: post.publishedAt ? new Date(post.publishedAt) : new Date(),
      changeFrequency: 'monthly',
      priority: 0.7,
    }));

  return [...staticEntries, ...postEntries];
}
