import React from 'react';
import type { Metadata } from 'next';
import { getPostsByCategory } from '@/sanity/lib/queries';
import CategoryListing from '@/components/CategoryListing';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Cúspides e historias — Criterio y Rumbo',
  description:
    'Ensayos históricos, perfiles biográficos de juristas y humanistas, y episodios cumbre que definieron el rumbo de las instituciones.',
};

export default async function CuspidesEHistoriasPage() {
  const posts = await getPostsByCategory('cuspides-e-historias');

  return <CategoryListing category="cuspides-e-historias" posts={posts} />;
}
