import type { PortableTextBlock } from 'sanity';
import type { CategorySlug } from '@/sanity/lib/fallbackData';

export interface EditorPostImage {
  assetId?: string;
  url?: string;
  alt?: string;
}

/** Publicación tal como la consume el panel editorial. */
export interface EditorPost {
  _id: string;
  title: string;
  slug: string;
  category: CategorySlug;
  author: string;
  publishedAt: string;
  readingTime: string;
  featured: boolean;
  excerpt: string;
  mainImage?: EditorPostImage | null;
  body: PortableTextBlock[];
}

/** Datos normalizados que se escriben en Sanity. */
export interface EditorPostInput {
  title: string;
  slug: string;
  category: CategorySlug;
  author: string;
  publishedAt: string;
  readingTime: string;
  featured: boolean;
  excerpt: string;
  mainImage?: { assetId?: string; alt?: string } | null;
  body: PortableTextBlock[];
}
