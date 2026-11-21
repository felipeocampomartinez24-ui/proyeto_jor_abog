import React from 'react';
import type { Metadata } from 'next';
import { getPostsByCategory } from '@/sanity/lib/queries';
import CategoryListing from '@/components/CategoryListing';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Bitácora de viaje — Criterio y Rumbo',
  description:
    'Crónicas geográficas, cuadernos de campo y reflexiones de ruta a través de cordilleras, puertos históricos y fronteras culturales.',
};

export default async function BitacoraDeViajePage() {
  const posts = await getPostsByCategory('bitacora-de-viaje');

  return <CategoryListing category="bitacora-de-viaje" posts={posts} />;
}
