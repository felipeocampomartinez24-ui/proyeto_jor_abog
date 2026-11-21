import React from 'react';
import type { Metadata } from 'next';
import { getPostsByCategory } from '@/sanity/lib/queries';
import CategoryListing from '@/components/CategoryListing';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'Noticias jurídicas — Criterio y Rumbo',
  description:
    'Análisis de jurisprudencia constitucional, reformas legislativas, filosofía del derecho y debates doctrinales contemporáneos.',
};

export default async function NoticiasJuridicasPage() {
  const posts = await getPostsByCategory('noticias-juridicas');

  return <CategoryListing category="noticias-juridicas" posts={posts} />;
}
