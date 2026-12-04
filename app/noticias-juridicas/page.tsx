import React from 'react';
import type { Metadata } from 'next';
import { getPostsByCategory } from '@/sanity/lib/queries';
import CategoryListing from '@/components/CategoryListing';
import { siteConfig } from '@/lib/siteConfig';

export const revalidate = 60;

export const metadata: Metadata = {
  title: `Noticias jurídicas — ${siteConfig.name}`,
  description:
    'Análisis de jurisprudencia, reformas legislativas y debates sobre derecho laboral, seguridad social y derechos sindicales.',
};

export default async function NoticiasJuridicasPage() {
  const posts = await getPostsByCategory('noticias-juridicas');

  return <CategoryListing category="noticias-juridicas" posts={posts} />;
}
