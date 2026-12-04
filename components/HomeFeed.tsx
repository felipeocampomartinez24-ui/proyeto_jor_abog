'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, BookOpen } from 'lucide-react';
import PostCard, {
  formatEditorialDate,
  resolvePostImage,
} from '@/components/PostCard';
import {
  CATEGORY_LABELS,
  type CategorySlug,
  type Post,
} from '@/sanity/lib/fallbackData';

interface HomeFeedProps {
  featuredPost: Post | null;
  posts: Post[];
}

const FILTER_TABS: { label: string; value: 'all' | CategorySlug }[] = [
  { label: 'Todas las publicaciones', value: 'all' },
  { label: 'Noticias jurídicas', value: 'noticias-juridicas' },
  { label: 'Bitácora de viaje', value: 'bitacora-de-viaje' },
  { label: 'Cúspides e historias', value: 'cuspides-e-historias' },
];

export default function HomeFeed({ featuredPost, posts }: HomeFeedProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>(
    'all'
  );

  const visiblePosts = Array.isArray(posts) ? posts : [];
  const heroPost = featuredPost ?? visiblePosts[0] ?? null;
  const heroImage = heroPost ? resolvePostImage(heroPost) : null;
  const heroCategoryLabel = heroPost?.category
    ? CATEGORY_LABELS[heroPost.category] || 'Artículo Destacado'
    : 'Artículo Destacado';

  const filteredPosts =
    selectedCategory === 'all'
      ? visiblePosts.filter((post) => post._id !== heroPost?._id)
      : visiblePosts.filter(
          (post) =>
            post._id !== heroPost?._id &&
            post.category === selectedCategory
        );

  if (!heroPost || !heroImage) {
    return (
      <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-12 text-center space-y-3">
        <p className="font-serif text-xl text-[#111827]">
          Aún no hay publicaciones disponibles.
        </p>
        <p className="text-sm text-[#4B5563]">
          Las publicaciones de la Escuela Laboral y Sindical aparecerán aquí.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-16">
      {/* 1. HERO HORIZONTAL CON EL ARTÍCULO MÁS RECIENTE / DESTACADO */}
      <section aria-label="Artículo destacado de portada">
        <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
            {/* Imagen Destacada (7 columnas en desktop) */}
            <div
              className={`lg:col-span-7 relative min-h-[280px] sm:min-h-[380px] lg:min-h-[440px] border-b lg:border-b-0 lg:border-r border-[#E5E7EB] ${
                heroImage.src.includes('elasi-logo')
                  ? 'bg-[#FFFFFF]'
                  : 'bg-[#0F2942]'
              }`}
            >
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 58vw"
                className={
                  heroImage.src.includes('elasi-logo')
                    ? 'object-contain p-8 sm:p-14'
                    : 'object-cover'
                }
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Columna Editorial (5 columnas en desktop) */}
            <div className="lg:col-span-5 p-6 sm:p-10 flex flex-col justify-between bg-[#FFFFFF]">
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
                  <span>Publicación destacada</span>
                  <span aria-hidden="true">·</span>
                  <Link
                    href={heroPost.category ? `/${heroPost.category}` : '/'}
                    className="hover:underline"
                  >
                    {heroCategoryLabel}
                  </Link>
                </div>

                <h1 className="font-serif text-2xl sm:text-3xl lg:text-[34px] lg:leading-[42px] font-bold text-[#111827] tracking-[-0.015em] text-balance">
                  <Link
                    href={heroPost.slug ? `/articulo/${heroPost.slug}` : '/'}
                    className="hover:text-[#0F2942] transition-colors"
                  >
                    {heroPost.title || 'Publicación editorial'}
                  </Link>
                </h1>

                <div className="w-16 h-[2px] bg-[#B48A3E]" />

                <p className="text-base leading-[26px] text-[#4B5563]">
                  {heroPost.excerpt ||
                    'Contenido editorial disponible próximamente.'}
                </p>
              </div>

              <div className="pt-8 mt-8 border-t border-[#E5E7EB] space-y-5">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#4B5563]">
                  <span className="font-semibold text-[#111827]">
                    {heroPost.author || 'Redacción'}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time dateTime={heroPost.publishedAt}>
                    {formatEditorialDate(heroPost.publishedAt)}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1">
                    <BookOpen className="w-3.5 h-3.5 text-[#B48A3E]" />
                    {heroPost.readingTime || '9 min'} de lectura
                  </span>
                </div>

                <div>
                  <Link
                    href={heroPost.slug ? `/articulo/${heroPost.slug}` : '/'}
                    className="inline-flex items-center gap-2 bg-[#0F2942] text-[#FFFFFF] text-sm font-medium px-5 py-2.5 rounded-[4px] hover:bg-[#0F2942]/90 transition-colors"
                  >
                    <span>Leer artículo completo</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BARRA DE FILTROS RÁPIDOS POR CATEGORÍA + 3. GRID DE 3 COLUMNAS */}
      <section aria-label="Archivo de publicaciones" className="space-y-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-4 border-b border-[#E5E7EB]">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E] block mb-1">
              Archivo editorial
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#111827]">
              Publicaciones
            </h2>
          </div>

          {/* Barra de filtros rápidos */}
          <div
            role="tablist"
            aria-label="Filtrar publicaciones por categoría"
            className="flex flex-wrap items-center gap-2"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = selectedCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(tab.value)}
                  className={`px-3.5 py-2 text-xs font-medium rounded-[4px] border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#0F2942] text-[#FFFFFF] border-[#0F2942]'
                      : 'bg-[#FFFFFF] text-[#4B5563] border-[#E5E7EB] hover:border-[#0F2942] hover:text-[#0F2942]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid de 3 columnas con tarjetas de artículos */}
        {filteredPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        ) : (
          <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[4px] p-12 text-center space-y-3">
            <p className="font-serif text-xl text-[#111827]">
              Aún no hay más publicaciones en esta sección.
            </p>
            <p className="text-sm text-[#4B5563]">
              Muy pronto publicaremos nuevos análisis, crónicas e
              investigaciones de la Escuela.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
