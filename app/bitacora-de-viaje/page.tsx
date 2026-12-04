import React from 'react';
import type { Metadata } from 'next';
import { getPostsByCategory } from '@/sanity/lib/queries';
import CategoryListing from '@/components/CategoryListing';
import { siteConfig } from '@/lib/siteConfig';

export const revalidate = 60;

export const metadata: Metadata = {
  title: `Bitácora de viaje — ${siteConfig.name}`,
  description:
    'Crónicas y relatos de campo sobre el trabajo, los territorios y las comunidades que acompañan la Escuela Laboral y Sindical.',
};

export default async function BitacoraDeViajePage() {
  const posts = await getPostsByCategory('bitacora-de-viaje');

  return <CategoryListing category="bitacora-de-viaje" posts={posts} />;
}
