import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { PortableText, type PortableTextComponents } from '@portabletext/react';
import { ArrowLeft, BookOpen, Calendar, User } from 'lucide-react';
import { getPostBySlug, getAllPosts } from '@/sanity/lib/queries';
import { CATEGORY_LABELS } from '@/sanity/lib/fallbackData';
import { formatEditorialDate, resolvePostImage } from '@/components/PostCard';
import { urlFor } from '@/sanity/lib/image';
import ShareButtons from '@/components/ShareButtons';
import { siteConfig } from '@/lib/siteConfig';

export const revalidate = 60;

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    return {
      title: `Artículo no encontrado — ${siteConfig.name}`,
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const title = post.title || 'Publicación editorial';
  const description = post.excerpt || siteConfig.description;
  const mainImage = resolvePostImage(post);
  const imageUrl = new URL(mainImage.src, siteConfig.url).toString();
  const articleUrl = `${siteConfig.url}/articulo/${post.slug}`;

  return {
    title: `${title} — ${siteConfig.name}`,
    description,
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      type: 'article',
      title,
      description,
      url: articleUrl,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      publishedTime: post.publishedAt,
      authors: post.author ? [post.author] : undefined,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: mainImage.alt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
  };
}

export async function generateStaticParams() {
  const posts = await getAllPosts();
  return posts
    .filter((post) => Boolean(post.slug))
    .map((post) => ({
      slug: post.slug,
    }));
}

const portableTextComponents: PortableTextComponents = {
  block: {
    normal: ({ children, value }) => {
      const plainText = (
        Array.isArray(value?.children) ? value.children : []
      )
        .map((child) =>
          child && typeof child === 'object' && 'text' in child
            ? String((child as { text?: string }).text ?? '')
            : ''
        )
        .join('');

      if (/^\d+\.\s/.test(plainText)) {
        return (
          <p className="mb-4 rounded-[6px] border-l-4 border-[#B48A3E] bg-[#FAFAFA] px-5 py-4 text-[17px] leading-[28px] text-[#111827]">
            {children}
          </p>
        );
      }

      if (plainText.startsWith('•')) {
        return (
          <p className="mb-2.5 pl-4 text-[17px] leading-[28px] text-[#111827]">
            {children}
          </p>
        );
      }

      return (
        <p className="text-[18px] leading-[30px] text-[#111827] mb-6">
          {children}
        </p>
      );
    },
    h2: ({ children }) => (
      <h2 className="font-serif text-[28px] leading-[36px] font-semibold text-[#111827] mt-10 mb-4 pb-2 border-b border-[#E5E7EB]">
        {children}
      </h2>
    ),
    h3: ({ children }) => (
      <h3 className="font-serif text-[22px] leading-[30px] font-semibold text-[#111827] mt-8 mb-3">
        {children}
      </h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="my-8 py-4 px-6 bg-[#FAFAFA] border border-[#E5E7EB] rounded-[4px] font-serif italic text-xl leading-relaxed text-[#0F2942]">
        <div className="w-10 h-[2px] bg-[#B48A3E] mb-3" />
        {children}
      </blockquote>
    ),
  },
  types: {
    image: ({ value }) => {
      if (!value?.asset?._ref && !value?.localUrl) return null;
      const imageUrl = value.localUrl
        ? value.localUrl
        : urlFor(value).width(1200).url();
      return (
        <figure className="my-10">
          <div className="relative aspect-video w-full overflow-hidden rounded-[4px] border border-[#E5E7EB] bg-[#F1F3FF]">
            <Image
              src={imageUrl}
              alt={value.alt || 'Ilustración del artículo'}
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          {value.alt && (
            <figcaption className="mt-2.5 text-xs font-serif italic text-[#4B5563] text-center">
              {value.alt}
            </figcaption>
          )}
        </figure>
      );
    },
  },
};

export default async function ArticlePage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const mainImage = resolvePostImage(post);
  const categoryLabel = post.category
    ? CATEGORY_LABELS[post.category] || 'Publicación Editorial'
    : 'Publicación Editorial';
  const title = post.title || 'Publicación editorial';
  const excerpt = post.excerpt || siteConfig.description;
  const author = post.author || 'Redacción';
  const body = Array.isArray(post.body) ? post.body : [];

  return (
    <article className="py-10 sm:py-16 px-4 sm:px-8">
      <div className="max-w-3xl mx-auto bg-[#FFFFFF] border border-[#E5E7EB] rounded-[8px] p-6 sm:p-12 md:p-16">
        {/* Botón Volver */}
        <div className="mb-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#0F2942] hover:text-[#B48A3E] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>← Volver a publicaciones</span>
          </Link>
        </div>

        {/* Cabecera del Artículo */}
        <header className="space-y-5 pb-8 border-b border-[#E5E7EB]">
          <div>
            <Link
              href={post.category ? `/${post.category}` : '/'}
              className="inline-block text-xs font-semibold uppercase tracking-[0.06em] text-[#B48A3E] hover:text-[#0F2942] transition-colors"
            >
              {categoryLabel}
            </Link>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[44px] lg:leading-[52px] font-bold text-[#111827] tracking-[-0.02em] text-balance">
            {title}
          </h1>

          <p className="text-lg leading-[28px] text-[#4B5563]">{excerpt}</p>

          <div className="w-16 h-[2px] bg-[#B48A3E]" />

          {/* Metadatos: Autor, Fecha, Tiempo de lectura */}
          <div className="pt-2 flex flex-wrap items-center gap-y-2 gap-x-4 text-xs sm:text-sm text-[#4B5563]">
            <div className="flex items-center gap-1.5 font-semibold text-[#111827]">
              <User className="w-4 h-4 text-[#B48A3E]" />
              <span>{author}</span>
            </div>
            <span aria-hidden="true">·</span>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-4 h-4 text-[#B48A3E]" />
              <time dateTime={post.publishedAt || undefined}>
                {formatEditorialDate(post.publishedAt)}
              </time>
            </div>
            <span aria-hidden="true">·</span>
            <div className="flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-[#B48A3E]" />
              <span>{post.readingTime || '8 min'} de lectura</span>
            </div>
          </div>
        </header>

        {/* Imagen Destacada */}
        <figure className="my-10">
          <div
            className={`relative aspect-video w-full overflow-hidden rounded-[4px] border border-[#E5E7EB] ${
              mainImage.src.includes('elasi-logo')
                ? 'bg-[#FFFFFF]'
                : 'bg-[#0F2942]'
            }`}
          >
            <Image
              src={mainImage.src}
              alt={mainImage.alt}
              fill
              priority
              sizes="(max-width: 768px) 100vw, 768px"
              className={
                mainImage.src.includes('elasi-logo')
                  ? 'object-contain p-8 sm:p-12'
                  : 'object-cover'
              }
              referrerPolicy="no-referrer"
            />
          </div>
          {mainImage.alt && (
            <figcaption className="mt-2.5 text-xs font-serif italic text-[#4B5563]">
              {mainImage.alt}
            </figcaption>
          )}
        </figure>

        {/* Cuerpo renderizado con PortableText y prose de Tailwind Typography */}
        <div className="prose prose-lg max-w-none prose-headings:font-serif prose-headings:text-[#111827] prose-p:text-[#111827] prose-a:text-[#0F2942] prose-strong:text-[#111827] my-10">
          <PortableText value={body} components={portableTextComponents} />
        </div>

        {/* Botones para compartir en WhatsApp, X y Facebook */}
        <div className="mt-12">
          <ShareButtons title={title} slug={post.slug || ''} />
        </div>
      </div>
    </article>
  );
}
