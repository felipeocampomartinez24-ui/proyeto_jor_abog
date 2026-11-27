import { groq } from 'next-sanity';
import { client } from './client';
import { isSanityConfigured } from '../env';
import { FALLBACK_POSTS, type Post, type CategorySlug } from './fallbackData';

export const ALL_POSTS_QUERY = groq`*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  author,
  publishedAt,
  readingTime,
  featured,
  mainImage,
  excerpt,
  body
}`;

export const FEATURED_POST_QUERY = groq`*[_type == "post"] | order(featured desc, publishedAt desc)[0] {
  _id,
  title,
  "slug": slug.current,
  category,
  author,
  publishedAt,
  readingTime,
  featured,
  mainImage,
  excerpt,
  body
}`;

export const POSTS_BY_CATEGORY_QUERY = groq`*[_type == "post" && category == $category] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  author,
  publishedAt,
  readingTime,
  featured,
  mainImage,
  excerpt,
  body
}`;

export const POST_BY_SLUG_QUERY = groq`*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  "slug": slug.current,
  category,
  author,
  publishedAt,
  readingTime,
  featured,
  mainImage,
  excerpt,
  body
}`;

function mergeWithFallback(remotePosts: Post[] | null | undefined): Post[] {
  if (!Array.isArray(remotePosts) || remotePosts.length === 0) {
    return FALLBACK_POSTS;
  }
  const remoteSlugs = new Set(remotePosts.map((post) => post.slug));
  const remainingFallback = FALLBACK_POSTS.filter(
    (post) => !remoteSlugs.has(post.slug)
  );
  return [...remotePosts, ...remainingFallback].sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
  );
}

function getFallbackPost(): Post | null {
  return FALLBACK_POSTS.find((post) => post.featured) ?? FALLBACK_POSTS[0] ?? null;
}

function getPostsForCategory(category: CategorySlug): Post[] {
  return FALLBACK_POSTS.filter((post) => post.category === category);
}

export async function getAllPosts(): Promise<Post[]> {
  if (!isSanityConfigured) {
    return FALLBACK_POSTS;
  }
  try {
    const posts = await client.fetch<Post[] | null>(
      ALL_POSTS_QUERY,
      {},
      { next: { revalidate: 60 } }
    );
    return mergeWithFallback(posts);
  } catch (error) {
    console.warn('Usando archivo editorial local mientras se conecta Sanity:', error);
    return FALLBACK_POSTS;
  }
}

export async function getFeaturedPost(): Promise<Post | null> {
  if (!isSanityConfigured) {
    return getFallbackPost();
  }
  try {
    const posts = await getAllPosts();
    return posts.find((post) => post.featured) ?? posts[0] ?? getFallbackPost();
  } catch (error) {
    console.warn('Usando artículo destacado local:', error);
    return getFallbackPost();
  }
}

export async function getPostsByCategory(category: CategorySlug): Promise<Post[]> {
  if (!isSanityConfigured) {
    return getPostsForCategory(category);
  }
  try {
    const posts = await client.fetch<Post[] | null>(
      POSTS_BY_CATEGORY_QUERY,
      { category },
      { next: { revalidate: 60 } }
    );
    return mergeWithFallback(posts).filter((post) => post.category === category);
  } catch (error) {
    console.warn(`Usando artículos locales para la categoría ${category}:`, error);
    return getPostsForCategory(category);
  }
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!slug) {
    return null;
  }
  if (!isSanityConfigured) {
    return FALLBACK_POSTS.find((post) => post.slug === slug) ?? null;
  }
  try {
    const post = await client.fetch<Post | null>(
      POST_BY_SLUG_QUERY,
      { slug },
      { next: { revalidate: 60 } }
    );
    return post ?? FALLBACK_POSTS.find((item) => item.slug === slug) ?? null;
  } catch (error) {
    console.warn(`Usando artículo local para el slug ${slug}:`, error);
    return FALLBACK_POSTS.find((item) => item.slug === slug) ?? null;
  }
}
