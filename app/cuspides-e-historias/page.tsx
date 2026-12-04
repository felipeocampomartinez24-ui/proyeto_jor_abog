import React from 'react';
import type { Metadata } from 'next';
import { getPostsByCategory } from '@/sanity/lib/queries';
import CategoryListing from '@/components/CategoryListing';
import { siteConfig } from '@/lib/siteConfig';

export const revalidate = 60;

export const metadata: Metadata = {
  title: `Cúspides e historias — ${siteConfig.name}`,
  description:
    'Historia del movimiento sindical, perfiles de líderes sociales y episodios que marcaron la conquista de los derechos laborales.',
};

export default async function CuspidesEHistoriasPage() {
  const posts = await getPostsByCategory('cuspides-e-historias');

  return <CategoryListing category="cuspides-e-historias" posts={posts} />;
}
