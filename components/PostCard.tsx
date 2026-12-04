import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '@/sanity/lib/image';
import { CATEGORY_LABELS, type Post } from '@/sanity/lib/fallbackData';

interface PostCardProps {
  post: Post;
}

export function formatEditorialDate(dateString?: string | null): string {
  if (!dateString) return 'Fecha por confirmar';

  try {
    const date = new Date(dateString);
    if (Number.isNaN(date.getTime())) return dateString;

    return new Intl.DateTimeFormat('es-ES', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    }).format(date);
  } catch {
    return dateString;
  }
}

export function resolvePostImage(post: Post): { src: string; alt: string } {
  const title = post.title || 'Publicación editorial';

  if (post.mainImage?.localUrl) {
    return {
      src: post.mainImage.localUrl,
      alt: post.mainImage.alt || title,
    };
  }
  if (post.mainImage?.asset) {
    try {
      return {
        src: urlFor(post.mainImage).width(800).height(450).url(),
        alt: post.mainImage.alt || title,
      };
    } catch {
      // Fall through to the local editorial placeholder.
    }
  }
  return {
    src: '/images/hero-library.jpg',
    alt: title,
  };
}

export default function PostCard({ post }: PostCardProps) {
  const { src, alt } = resolvePostImage(post);
  const categoryLabel =
    CATEGORY_LABELS[post.category] || 'Publicación Editorial';
  const postHref = post.slug ? `/articulo/${post.slug}` : '/';
  const title = post.title || 'Publicación editorial';

  return (
    <article className="group bg-[#FFFFFF] border border-[#E5E7EB] rounded-[4px] overflow-hidden flex flex-col justify-between transition-colors hover:border-[#0F2942]/40">
      <div>
        {/* Imagen 16:9 */}
        <Link
          href={postHref}
          className={`block relative aspect-video w-full overflow-hidden border-b border-[#E5E7EB] ${
            src.includes('elasi-logo') ? 'bg-[#FFFFFF]' : 'bg-[#F1F3FF]'
          }`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className={`transition-transform duration-300 group-hover:scale-[1.02] ${
              src.includes('elasi-logo')
                ? 'object-contain p-6'
                : 'object-cover'
            }`}
            referrerPolicy="no-referrer"
          />
        </Link>

        {/* Contenido de la tarjeta */}
        <div className="p-6">
          {/* Etiqueta de categoría */}
          <div className="mb-2.5 flex items-center gap-2">
            <Link
              href={`/${post.category}`}
              className="text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E] hover:text-[#0F2942] transition-colors"
            >
              {categoryLabel}
            </Link>
          </div>

          {/* Título en Serif */}
          <h3 className="font-serif text-[22px] leading-[30px] font-semibold text-[#111827] group-hover:text-[#0F2942] transition-colors mb-3">
            <Link href={postHref}>{title}</Link>
          </h3>

          {/* Extracto */}
          <p className="text-sm leading-[22px] text-[#4B5563] line-clamp-3">
            {post.excerpt || 'Contenido editorial disponible próximamente.'}
          </p>
        </div>
      </div>

      {/* Metadatos inferiores: Autor · Fecha · Tiempo de lectura */}
      <div className="px-6 pb-6 pt-3 border-t border-[#E5E7EB]/60 flex items-center justify-between text-xs text-[#4B5563]">
        <span className="font-medium text-[#111827] truncate max-w-[160px]">
          {post.author || 'Redacción'}
        </span>
        <div className="flex items-center gap-1.5 whitespace-nowrap shrink-0">
          <time dateTime={post.publishedAt}>
            {formatEditorialDate(post.publishedAt)}
          </time>
          <span aria-hidden="true">·</span>
          <span>{post.readingTime || '8 min'}</span>
        </div>
      </div>
    </article>
  );
}
