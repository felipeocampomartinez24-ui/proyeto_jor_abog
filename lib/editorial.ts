import type { PortableTextBlock } from 'sanity';
import type { CategorySlug } from '@/sanity/lib/fallbackData';
import type { EditorPostInput } from './editorTypes';

export const EDITOR_CATEGORIES: ReadonlyArray<{
  value: CategorySlug;
  label: string;
}> = [
  { value: 'noticias-juridicas', label: 'Noticias jurídicas' },
  { value: 'bitacora-de-viaje', label: 'Bitácora de viaje' },
  { value: 'cuspides-e-historias', label: 'Cúspides e historias' },
];

const CATEGORY_VALUES: CategorySlug[] = EDITOR_CATEGORIES.map(
  (category) => category.value
);

export type EditorBlockStyle = 'normal' | 'h2' | 'h3' | 'blockquote';

export interface TextBlockDraft {
  id: string;
  type: 'block';
  style: EditorBlockStyle;
  text: string;
}

export interface ImageBlockDraft {
  id: string;
  type: 'image';
  assetId: string;
  url: string;
  alt: string;
}

export type BodyBlockDraft = TextBlockDraft | ImageBlockDraft;

/** Convierte un título en slug URL-amigable (sin tildes ni símbolos). */
export function slugify(input: string): string {
  return input
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 96)
    .replace(/-+$/g, '');
}

export function createBlockKey(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID().replace(/-/g, '').slice(0, 12);
  }
  return Math.random().toString(36).slice(2, 12);
}

const INLINE_PATTERN = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;

function inlineSpans(text: string, keyPrefix: string) {
  return text
    .split(INLINE_PATTERN)
    .filter((part) => part.length > 0)
    .map((part, index) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return {
          _type: 'span',
          _key: `${keyPrefix}-s${index}`,
          marks: ['strong'],
          text: part.slice(2, -2),
        };
      }
      if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
        return {
          _type: 'span',
          _key: `${keyPrefix}-s${index}`,
          marks: ['em'],
          text: part.slice(1, -1),
        };
      }
      return {
        _type: 'span',
        _key: `${keyPrefix}-s${index}`,
        marks: [],
        text: part,
      };
    });
}

/** Serializa los bloques del editor a Portable Text compatible con el esquema. */
export function blocksToPortableText(
  blocks: BodyBlockDraft[]
): PortableTextBlock[] {
  const result: PortableTextBlock[] = [];

  blocks.forEach((block) => {
    if (block.type === 'image') {
      if (!block.assetId) {
        return;
      }
      result.push({
        _type: 'image',
        _key: block.id,
        asset: { _type: 'reference', _ref: block.assetId },
        alt: block.alt.trim(),
      } as unknown as PortableTextBlock);
      return;
    }

    const text = block.text.trim();
    if (!text) {
      return;
    }

    result.push({
      _type: 'block',
      _key: block.id,
      style: block.style,
      markDefs: [],
      children: inlineSpans(text, block.id),
    } as unknown as PortableTextBlock);
  });

  return result;
}

function spanText(span: unknown): string {
  if (!span || typeof span !== 'object') {
    return '';
  }
  const value = span as { text?: unknown; marks?: unknown };
  const text = typeof value.text === 'string' ? value.text : '';
  const marks = Array.isArray(value.marks) ? value.marks : [];
  if (marks.includes('strong')) {
    return `**${text}**`;
  }
  if (marks.includes('em')) {
    return `*${text}*`;
  }
  return text;
}

/** Convierte el cuerpo Portable Text de Sanity en bloques editables. */
export function portableTextToBlocks(value: unknown): BodyBlockDraft[] {
  if (!Array.isArray(value)) {
    return [];
  }

  const blocks: BodyBlockDraft[] = [];

  value.forEach((raw, index) => {
    if (!raw || typeof raw !== 'object') {
      return;
    }

    const item = raw as Record<string, unknown>;
    const key = typeof item._key === 'string' ? item._key : `block-${index}`;

    if (item._type === 'image') {
      const asset = item.asset as { _ref?: unknown } | undefined;
      blocks.push({
        id: key,
        type: 'image',
        assetId: typeof asset?._ref === 'string' ? asset._ref : '',
        url: '',
        alt: typeof item.alt === 'string' ? item.alt : '',
      });
      return;
    }

    if (item._type !== 'block') {
      return;
    }

    const style =
      item.style === 'h2' || item.style === 'h3' || item.style === 'blockquote'
        ? item.style
        : 'normal';

    const children = Array.isArray(item.children) ? item.children : [];

    blocks.push({
      id: key,
      type: 'block',
      style,
      text: children.map(spanText).join(''),
    });
  });

  return blocks;
}

/** Valor para un input datetime-local a partir de un ISO string. */
export function toDateTimeLocal(iso?: string | null): string {
  if (!iso) {
    return '';
  }
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  const pad = (value: number) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(
    date.getDate()
  )}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** Convierte el valor de un datetime-local a ISO 8601. */
export function fromDateTimeLocal(value: string): string {
  if (!value) {
    return new Date().toISOString();
  }
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? new Date().toISOString()
    : date.toISOString();
}

export function formatEditorDate(iso?: string | null): string {
  if (!iso) {
    return 'Fecha por confirmar';
  }
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) {
    return iso;
  }
  return new Intl.DateTimeFormat('es-ES', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export type PostStatus = 'published' | 'scheduled' | 'unknown';

export function getPostStatus(publishedAt?: string | null): PostStatus {
  if (!publishedAt) {
    return 'unknown';
  }
  const date = new Date(publishedAt);
  if (Number.isNaN(date.getTime())) {
    return 'unknown';
  }
  return date.getTime() > Date.now() ? 'scheduled' : 'published';
}

function asString(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

/**
 * Valida y normaliza el payload del formulario editorial.
 * Devuelve mensajes en español listos para mostrar al usuario.
 */
export function parseEditorPostInput(
  payload: unknown
):
  | { ok: true; value: EditorPostInput }
  | { ok: false; error: string } {
  if (!payload || typeof payload !== 'object') {
    return { ok: false, error: 'Los datos enviados no son válidos.' };
  }

  const data = payload as Record<string, unknown>;

  const title = asString(data.title);
  if (!title) {
    return { ok: false, error: 'El título es obligatorio.' };
  }

  const slug = slugify(asString(data.slug) || title);
  if (!slug) {
    return {
      ok: false,
      error: 'No se pudo generar un slug válido a partir del título.',
    };
  }

  const category = asString(data.category) as CategorySlug;
  if (!CATEGORY_VALUES.includes(category)) {
    return { ok: false, error: 'Selecciona una categoría válida.' };
  }

  const author = asString(data.author);
  if (!author) {
    return { ok: false, error: 'El nombre del autor es obligatorio.' };
  }

  const rawDate = asString(data.publishedAt);
  const publishedDate = rawDate ? new Date(rawDate) : null;
  if (!publishedDate || Number.isNaN(publishedDate.getTime())) {
    return { ok: false, error: 'La fecha de publicación no es válida.' };
  }

  const excerpt = asString(data.excerpt);
  if (!excerpt) {
    return { ok: false, error: 'El extracto o resumen es obligatorio.' };
  }
  if (excerpt.length > 320) {
    return {
      ok: false,
      error: 'El extracto no debe superar los 320 caracteres.',
    };
  }

  const readingTime = asString(data.readingTime) || '8 min';
  const featured = data.featured === true;

  let mainImage: EditorPostInput['mainImage'] = null;
  if (data.mainImage && typeof data.mainImage === 'object') {
    const rawImage = data.mainImage as Record<string, unknown>;
    const assetId = asString(rawImage.assetId);
    if (assetId) {
      const alt = asString(rawImage.alt);
      if (!alt) {
        return {
          ok: false,
          error:
            'El texto alternativo de la imagen principal es obligatorio (SEO y accesibilidad).',
        };
      }
      mainImage = { assetId, alt };
    }
  }

  const body = Array.isArray(data.body)
    ? (data.body as PortableTextBlock[])
    : [];

  return {
    ok: true,
    value: {
      title,
      slug,
      category,
      author,
      publishedAt: publishedDate.toISOString(),
      readingTime,
      featured,
      excerpt,
      mainImage,
      body,
    },
  };
}
