import type { PortableTextBlock } from 'sanity';
import { groq } from 'next-sanity';
import type { EditorPost, EditorPostInput } from '@/lib/editorTypes';
import { getWriteClient } from './writeClient';

const EDITOR_POSTS_QUERY = groq`*[_type == "post"] | order(publishedAt desc) {
  _id,
  title,
  "slug": slug.current,
  category,
  author,
  publishedAt,
  readingTime,
  featured,
  excerpt,
  "mainImage": {
    "assetId": mainImage.asset._ref,
    "url": mainImage.asset->url,
    "alt": mainImage.alt
  },
  body
}`;

const SLUG_BY_ID_QUERY = groq`*[_id == $id][0] { "slug": slug.current }`;

const SLUG_CONFLICT_QUERY = groq`*[
  _type == "post" && slug.current == $slug && _id != $id
][0] { _id }`;

function buildMainImage(input: EditorPostInput) {
  if (!input.mainImage?.assetId) {
    return null;
  }
  return {
    _type: 'image' as const,
    asset: { _type: 'reference' as const, _ref: input.mainImage.assetId },
    alt: input.mainImage.alt ?? '',
  };
}

function buildDocumentFields(input: EditorPostInput) {
  const body: PortableTextBlock[] = Array.isArray(input.body) ? input.body : [];

  return {
    title: input.title,
    slug: { _type: 'slug' as const, current: input.slug },
    category: input.category,
    author: input.author,
    publishedAt: input.publishedAt,
    readingTime: input.readingTime,
    featured: input.featured,
    excerpt: input.excerpt,
    body,
  };
}

async function assertSlugAvailable(
  client: ReturnType<typeof getWriteClient>,
  slug: string,
  excludeId = ''
): Promise<void> {
  const conflict = await client.fetch<{ _id: string } | null>(
    SLUG_CONFLICT_QUERY,
    { slug, id: excludeId }
  );
  if (conflict?._id) {
    throw new Error(
      `Ya existe una publicación con el slug "${slug}". Cambia el título o edita el slug manualmente.`
    );
  }
}

export async function getAllEditorPosts(): Promise<EditorPost[]> {
  const posts = await getWriteClient().fetch<EditorPost[] | null>(
    EDITOR_POSTS_QUERY,
    {},
    { cache: 'no-store' }
  );
  return Array.isArray(posts) ? posts : [];
}

export async function createEditorPost(
  input: EditorPostInput
): Promise<{ _id: string; slug: string }> {
  const client = getWriteClient();
  await assertSlugAvailable(client, input.slug);

  const created = await client.create({
    _type: 'post',
    ...buildDocumentFields(input),
    ...(buildMainImage(input) ? { mainImage: buildMainImage(input) } : {}),
  });

  return { _id: created._id, slug: input.slug };
}

export async function updateEditorPost(
  id: string,
  input: EditorPostInput
): Promise<{ slug: string; previousSlug?: string }> {
  const client = getWriteClient();
  await assertSlugAvailable(client, input.slug, id);

  const previous = await client.fetch<{ slug?: string } | null>(
    SLUG_BY_ID_QUERY,
    { id }
  );

  const mainImage = buildMainImage(input);

  let patch = client
    .patch(id)
    .set(buildDocumentFields(input) as Record<string, unknown>);

  patch = mainImage
    ? patch.set({ mainImage })
    : patch.unset(['mainImage']);

  await patch.commit();

  return { slug: input.slug, previousSlug: previous?.slug };
}

export async function deleteEditorPost(
  id: string
): Promise<{ slug?: string }> {
  const client = getWriteClient();

  const existing = await client.fetch<{ slug?: string } | null>(
    SLUG_BY_ID_QUERY,
    { id }
  );

  await client.delete(id);

  return { slug: existing?.slug };
}
