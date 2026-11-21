import React from 'react';
import Link from 'next/link';
import PostCard from '@/components/PostCard';
import {
  CATEGORY_DESCRIPTIONS,
  CATEGORY_LABELS,
  type CategorySlug,
  type Post,
} from '@/sanity/lib/fallbackData';

interface CategoryListingProps {
  category: CategorySlug;
  posts: Post[];
}

export default function CategoryListing({
  category,
  posts,
}: CategoryListingProps) {
  const title = CATEGORY_LABELS[category] || 'Publicación editorial';
  const description =
    CATEGORY_DESCRIPTIONS[category] || 'Contenido editorial de la sección.';
  const visiblePosts = Array.isArray(posts) ? posts : [];

  return (
    <div className="max-w-[1280px] mx-auto px-4 sm:px-8 py-12 space-y-12">
      {/* Cabecera de Sección */}
      <header className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-8 sm:p-12 space-y-4">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
          <Link href="/" className="hover:underline">
            Inicio
          </Link>
          <span aria-hidden="true">/</span>
          <span>Sección Editorial</span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] lg:leading-[50px] font-bold text-[#111827] tracking-[-0.015em]">
          {title}
        </h1>

        <div className="w-16 h-[2px] bg-[#B48A3E]" />

        <p className="text-base sm:text-lg leading-relaxed text-[#4B5563] max-w-3xl">
          {description}
        </p>
      </header>

      {/* Grid de artículos filtrados */}
      {visiblePosts.length > 0 ? (
        <section aria-label={`Artículos de ${title}`}>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visiblePosts.map((post) => (
              <PostCard key={post._id} post={post} />
            ))}
          </div>
        </section>
      ) : (
        <div className="bg-[#FFFFFF] border border-[#E5E7EB] rounded-[4px] p-12 text-center space-y-4">
          <h2 className="font-serif text-2xl text-[#111827]">
            Aún no hay publicaciones en {title}
          </h2>
          <p className="text-sm text-[#4B5563] max-w-md mx-auto">
            Puedes redactar y publicar el primer artículo de esta sección desde
            el panel de Sanity Studio en{' '}
            <Link href="/studio" className="text-[#0F2942] underline">
              /studio
            </Link>
            .
          </p>
        </div>
      )}
    </div>
  );
}
