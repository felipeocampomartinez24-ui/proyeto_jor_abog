'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import {
  ArrowDown,
  ArrowUp,
  ImagePlus,
  Loader2,
  Plus,
  Save,
  Trash2,
  UploadCloud,
} from 'lucide-react';
import type { EditorPost } from '@/lib/editorTypes';
import type { CategorySlug } from '@/sanity/lib/fallbackData';
import {
  EDITOR_CATEGORIES,
  blocksToPortableText,
  createBlockKey,
  fromDateTimeLocal,
  portableTextToBlocks,
  slugify,
  toDateTimeLocal,
  type BodyBlockDraft,
  type EditorBlockStyle,
  type ImageBlockDraft,
  type TextBlockDraft,
} from '@/lib/editorial';
import { urlFor } from '@/sanity/lib/image';

interface MainImageState {
  assetId: string;
  url: string;
  alt: string;
}

interface UploadResult {
  assetId: string;
  url: string;
}

interface PostEditorFormProps {
  post?: EditorPost | null;
  onSaved: (message: string) => void | Promise<void>;
  onCancel: () => void;
}

const inputClass =
  'w-full rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-3 py-2 text-sm text-[#111827] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F2942] focus:ring-2 focus:ring-[#0F2942]/10';

const labelClass =
  'mb-1.5 block text-[11px] font-semibold uppercase tracking-[0.06em] text-[#4B5563]';

function buildImageUrl(assetId: string): string {
  if (!assetId) {
    return '';
  }
  try {
    return urlFor({ _type: 'image', asset: { _ref: assetId } })
      .width(1200)
      .url();
  } catch {
    return '';
  }
}

function initialMainImage(post?: EditorPost | null): MainImageState | null {
  if (!post?.mainImage) {
    return null;
  }
  const assetId = post.mainImage.assetId ?? '';
  const url = post.mainImage.url || buildImageUrl(assetId);
  if (!assetId && !url) {
    return null;
  }
  return { assetId, url, alt: post.mainImage.alt ?? '' };
}

function initialBlocks(post?: EditorPost | null): BodyBlockDraft[] {
  return portableTextToBlocks(post?.body).map((block) =>
    block.type === 'image' && !block.url && block.assetId
      ? { ...block, url: buildImageUrl(block.assetId) }
      : block
  );
}

async function uploadImageFile(file: File): Promise<UploadResult> {
  const formData = new FormData();
  formData.append('file', file);

  const response = await fetch('/api/editor/upload', {
    method: 'POST',
    body: formData,
  });

  const data = (await response.json().catch(() => ({}))) as {
    error?: string;
    assetId?: string;
    url?: string;
  };

  if (!response.ok) {
    throw new Error(
      data.error || 'No se pudo subir la imagen. Intenta de nuevo.'
    );
  }

  if (typeof data.assetId !== 'string' || !data.assetId) {
    throw new Error('La respuesta del servidor no incluyó la imagen subida.');
  }

  return {
    assetId: data.assetId,
    url: typeof data.url === 'string' ? data.url : '',
  };
}

function resizeTextarea(element: HTMLTextAreaElement) {
  element.style.height = 'auto';
  element.style.height = `${element.scrollHeight}px`;
}

interface ToolButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: React.ReactNode;
}

function ToolButton({ label, onClick, disabled, children }: ToolButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={label}
      className="rounded-[3px] border border-[#E5E7EB] bg-[#FFFFFF] p-1.5 text-[#4B5563] transition hover:border-[#0F2942]/40 hover:text-[#0F2942] disabled:cursor-not-allowed disabled:opacity-40"
    >
      {children}
    </button>
  );
}

export default function PostEditorForm({
  post,
  onSaved,
  onCancel,
}: PostEditorFormProps) {
  const isEditing = Boolean(post);

  const [title, setTitle] = useState(post?.title ?? '');
  const [slug, setSlug] = useState(post?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(Boolean(post));
  const [category, setCategory] = useState<CategorySlug>(
    post?.category ?? 'noticias-juridicas'
  );
  const [author, setAuthor] = useState(post?.author ?? '');
  const [publishedAt, setPublishedAt] = useState(
    toDateTimeLocal(post?.publishedAt) ||
      toDateTimeLocal(new Date().toISOString())
  );
  const [readingTime, setReadingTime] = useState(post?.readingTime ?? '8 min');
  const [featured, setFeatured] = useState(post?.featured ?? false);
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? '');
  const [mainImage, setMainImage] = useState<MainImageState | null>(() =>
    initialMainImage(post)
  );
  const [blocks, setBlocks] = useState<BodyBlockDraft[]>(() =>
    initialBlocks(post)
  );
  const [uploadingMain, setUploadingMain] = useState(false);
  const [uploadingBlockId, setUploadingBlockId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleTitleChange(value: string) {
    setTitle(value);
    if (!slugTouched) {
      setSlug(slugify(value));
    }
  }

  function addTextBlock(style: EditorBlockStyle) {
    setBlocks((prev) => [
      ...prev,
      { id: createBlockKey(), type: 'block', style, text: '' },
    ]);
  }

  function addImageBlock() {
    setBlocks((prev) => [
      ...prev,
      { id: createBlockKey(), type: 'image', assetId: '', url: '', alt: '' },
    ]);
  }

  function updateTextBlock(
    id: string,
    patch: Partial<Omit<TextBlockDraft, 'id' | 'type'>>
  ) {
    setBlocks((prev) =>
      prev.map((block) =>
        block.id === id && block.type === 'block'
          ? { ...block, ...patch }
          : block
      )
    );
  }

  function updateImageBlock(
    id: string,
    patch: Partial<Omit<ImageBlockDraft, 'id' | 'type'>>
  ) {
    setBlocks((prev) =>
      prev.map((block) =>
        block.id === id && block.type === 'image'
          ? { ...block, ...patch }
          : block
      )
    );
  }

  function removeBlock(id: string) {
    setBlocks((prev) => prev.filter((block) => block.id !== id));
  }

  function moveBlock(id: string, direction: -1 | 1) {
    setBlocks((prev) => {
      const index = prev.findIndex((block) => block.id === id);
      const target = index + direction;
      if (index === -1 || target < 0 || target >= prev.length) {
        return prev;
      }
      const copy = [...prev];
      const current = copy[index];
      copy[index] = copy[target];
      copy[target] = current;
      return copy;
    });
  }

  async function handleMainImageFile(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      return;
    }

    const previous = mainImage;
    const previewUrl = URL.createObjectURL(file);

    setUploadingMain(true);
    setError(null);
    setMainImage((prev) => ({
      assetId: prev?.assetId ?? '',
      url: previewUrl,
      alt: prev?.alt ?? '',
    }));

    try {
      const uploaded = await uploadImageFile(file);
      setMainImage((prev) => ({
        assetId: uploaded.assetId,
        url: uploaded.url || buildImageUrl(uploaded.assetId),
        alt: prev?.alt ?? '',
      }));
    } catch (uploadError) {
      setMainImage(previous);
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : 'No se pudo subir la imagen principal.'
      );
    } finally {
      URL.revokeObjectURL(previewUrl);
      setUploadingMain(false);
    }
  }

  async function handleBlockImageFile(
    id: string,
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      return;
    }

    const previous = blocks.find(
      (block): block is ImageBlockDraft =>
        block.id === id && block.type === 'image'
    );
    const previewUrl = URL.createObjectURL(file);

    setUploadingBlockId(id);
    setError(null);
    updateImageBlock(id, { url: previewUrl });

    try {
      const uploaded = await uploadImageFile(file);
      updateImageBlock(id, {
        assetId: uploaded.assetId,
        url: uploaded.url || buildImageUrl(uploaded.assetId),
      });
    } catch (uploadError) {
      if (previous) {
        updateImageBlock(id, {
          assetId: previous.assetId,
          url: previous.url,
          alt: previous.alt,
        });
      } else {
        updateImageBlock(id, { assetId: '', url: '' });
      }
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : 'No se pudo subir la imagen del cuerpo.'
      );
    } finally {
      URL.revokeObjectURL(previewUrl);
      setUploadingBlockId(null);
    }
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    if (uploadingMain || uploadingBlockId !== null) {
      setError('Espera a que terminen de subir las imágenes antes de guardar.');
      return;
    }

    if (!title.trim()) {
      setError('El título es obligatorio.');
      return;
    }

    const cleanSlug = slugify(slug || title);
    if (!cleanSlug) {
      setError('No se pudo generar un slug válido a partir del título.');
      return;
    }

    if (!author.trim()) {
      setError('El nombre del autor es obligatorio.');
      return;
    }

    if (!excerpt.trim()) {
      setError('El extracto o resumen es obligatorio.');
      return;
    }

    if (excerpt.trim().length > 320) {
      setError('El extracto no debe superar los 320 caracteres.');
      return;
    }

    setSaving(true);

    try {
      const payload = {
        ...(post ? { _id: post._id } : {}),
        title: title.trim(),
        slug: cleanSlug,
        category,
        author: author.trim(),
        publishedAt: fromDateTimeLocal(publishedAt),
        readingTime: readingTime.trim() || '8 min',
        featured,
        excerpt: excerpt.trim(),
        mainImage:
          mainImage && mainImage.assetId
            ? { assetId: mainImage.assetId, alt: mainImage.alt.trim() }
            : null,
        body: blocksToPortableText(blocks),
      };

      const response = await fetch('/api/editor/posts', {
        method: post ? 'PATCH' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (response.status === 401) {
        window.location.href = '/editar';
        return;
      }

      if (!response.ok) {
        setError(
          data.error ||
            'No se pudo guardar la publicación. Revisa la conexión con Sanity.'
        );
        return;
      }

      await onSaved(
        post
          ? 'Publicación actualizada correctamente.'
          : 'Publicación creada correctamente.'
      );
    } catch {
      setError('No se pudo conectar con el servidor editorial.');
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div
          role="alert"
          className="rounded-[4px] border border-[#F3C7C7] bg-[#FDF2F2] px-4 py-3 text-sm text-[#9B1C1C]"
        >
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
        {/* Columna principal */}
        <div className="space-y-6">
          <section className="rounded-[6px] border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6">
            <h2 className="mb-4 font-serif text-lg font-semibold text-[#0F2942]">
              Datos de la nota
            </h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="post-title" className={labelClass}>
                  Título
                </label>
                <input
                  id="post-title"
                  type="text"
                  value={title}
                  onChange={(event) => handleTitleChange(event.target.value)}
                  placeholder="Título de la publicación"
                  className={`${inputClass} font-serif text-base`}
                />
              </div>

              <div>
                <label htmlFor="post-slug" className={labelClass}>
                  Slug (URL amigable)
                </label>
                <div className="flex gap-2">
                  <input
                    id="post-slug"
                    type="text"
                    value={slug}
                    onChange={(event) => {
                      setSlug(event.target.value);
                      setSlugTouched(true);
                    }}
                    placeholder="slug-de-la-publicacion"
                    className={inputClass}
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setSlug(slugify(title));
                      setSlugTouched(false);
                    }}
                    className="shrink-0 rounded-[4px] border border-[#D1D5DB] bg-[#FAFAFA] px-3 text-xs font-semibold text-[#0F2942] transition hover:border-[#0F2942]/40"
                  >
                    Generar
                  </button>
                </div>
                <p className="mt-1 text-xs text-[#6B7280]">
                  URL pública: /articulo/{slug || '…'}
                </p>
              </div>

              <div>
                <div className="mb-1.5 flex items-center justify-between">
                  <label htmlFor="post-excerpt" className={labelClass}>
                    Extracto / Resumen
                  </label>
                  <span
                    className={`text-[11px] ${
                      excerpt.length > 320
                        ? 'font-semibold text-[#9B1C1C]'
                        : 'text-[#6B7280]'
                    }`}
                  >
                    {excerpt.length}/320
                  </span>
                </div>
                <textarea
                  id="post-excerpt"
                  value={excerpt}
                  onChange={(event) => setExcerpt(event.target.value)}
                  rows={3}
                  placeholder="Resumen breve que aparecerá en la portada y en los buscadores."
                  className={`${inputClass} resize-y`}
                />
              </div>
            </div>
          </section>

          <section className="rounded-[6px] border border-[#E5E7EB] bg-[#FFFFFF] p-5 sm:p-6">
            <div className="mb-4">
              <h2 className="font-serif text-lg font-semibold text-[#0F2942]">
                Cuerpo del artículo
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                Usa <strong>**negrita**</strong> y <em>*cursiva*</em> dentro del
                texto. Cada bloque se convierte automáticamente a Portable Text.
              </p>
            </div>

            {blocks.length === 0 && (
              <p className="mb-4 rounded-[4px] border border-dashed border-[#E5E7EB] bg-[#FAFAFA] px-4 py-6 text-center text-sm text-[#6B7280]">
                Aún no hay contenido. Agrega un párrafo para comenzar.
              </p>
            )}

            <div className="space-y-3">
              {blocks.map((block, index) =>
                block.type === 'block' ? (
                  <div
                    key={block.id}
                    className="rounded-[4px] border border-[#E5E7EB] bg-[#FCFCFB] p-3"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <select
                        value={block.style}
                        onChange={(event) =>
                          updateTextBlock(block.id, {
                            style: event.target.value as EditorBlockStyle,
                          })
                        }
                        className="rounded-[3px] border border-[#E5E7EB] bg-[#FFFFFF] px-2 py-1 text-xs font-medium text-[#0F2942] outline-none focus:border-[#0F2942]"
                      >
                        <option value="normal">Párrafo</option>
                        <option value="h2">Subtítulo H2</option>
                        <option value="h3">Subtítulo H3</option>
                        <option value="blockquote">Cita / Jurisprudencia</option>
                      </select>

                      <div className="flex items-center gap-1">
                        <ToolButton
                          label="Subir bloque"
                          onClick={() => moveBlock(block.id, -1)}
                          disabled={index === 0}
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                        </ToolButton>
                        <ToolButton
                          label="Bajar bloque"
                          onClick={() => moveBlock(block.id, 1)}
                          disabled={index === blocks.length - 1}
                        >
                          <ArrowDown className="h-3.5 w-3.5" />
                        </ToolButton>
                        <ToolButton
                          label="Eliminar bloque"
                          onClick={() => removeBlock(block.id)}
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </ToolButton>
                      </div>
                    </div>

                    <textarea
                      value={block.text}
                      onChange={(event) =>
                        updateTextBlock(block.id, { text: event.target.value })
                      }
                      onInput={(event) => resizeTextarea(event.currentTarget)}
                      ref={(element) => {
                        if (element) {
                          resizeTextarea(element);
                        }
                      }}
                      rows={2}
                      placeholder={
                        block.style === 'blockquote'
                          ? 'Cita, jurisprudencia o apartado destacado…'
                          : 'Escribe el contenido del bloque…'
                      }
                      className={`${inputClass} resize-none ${
                        block.style === 'h2'
                          ? 'font-serif text-xl font-semibold'
                          : block.style === 'h3'
                            ? 'font-serif text-lg font-semibold'
                            : block.style === 'blockquote'
                              ? 'font-serif italic'
                              : ''
                      }`}
                    />
                  </div>
                ) : (
                  <div
                    key={block.id}
                    className="rounded-[4px] border border-[#E5E7EB] bg-[#FCFCFB] p-3"
                  >
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#4B5563]">
                        Imagen del cuerpo
                      </span>
                      <ToolButton
                        label="Eliminar imagen"
                        onClick={() => removeBlock(block.id)}
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </ToolButton>
                    </div>

                    {block.url ? (
                      <div className="space-y-3">
                        <div className="relative aspect-video w-full overflow-hidden rounded-[4px] border border-[#E5E7EB] bg-[#F3F4F6]">
                          <Image
                            src={block.url}
                            alt={block.alt || 'Imagen del artículo'}
                            fill
                            sizes="(max-width: 1024px) 100vw, 640px"
                            className="object-cover"
                            unoptimized
                          />
                        </div>
                        <input
                          type="text"
                          value={block.alt}
                          onChange={(event) =>
                            updateImageBlock(block.id, {
                              alt: event.target.value,
                            })
                          }
                          placeholder="Texto alternativo / pie de foto"
                          className={inputClass}
                        />
                        <div className="flex items-center gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0F2942] transition hover:border-[#0F2942]/40">
                            {uploadingBlockId === block.id ? (
                              <Loader2 className="h-3.5 w-3.5 animate-spin" />
                            ) : (
                              <UploadCloud className="h-3.5 w-3.5" />
                            )}
                            Cambiar imagen
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              disabled={uploadingBlockId === block.id}
                              onChange={(event) =>
                                handleBlockImageFile(block.id, event)
                              }
                            />
                          </label>
                        </div>
                      </div>
                    ) : (
                      <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[4px] border border-dashed border-[#C7CBD1] bg-[#FFFFFF] px-4 py-7 text-center transition hover:border-[#0F2942]/50">
                        {uploadingBlockId === block.id ? (
                          <Loader2 className="h-5 w-5 animate-spin text-[#B48A3E]" />
                        ) : (
                          <ImagePlus className="h-5 w-5 text-[#B48A3E]" />
                        )}
                        <span className="text-xs font-medium text-[#0F2942]">
                          {uploadingBlockId === block.id
                            ? 'Subiendo imagen…'
                            : 'Subir imagen al cuerpo'}
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          disabled={uploadingBlockId === block.id}
                          onChange={(event) =>
                            handleBlockImageFile(block.id, event)
                          }
                        />
                      </label>
                    )}
                  </div>
                )
              )}
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => addTextBlock('normal')}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F2942] transition hover:border-[#0F2942]/40"
              >
                <Plus className="h-3.5 w-3.5" /> Párrafo
              </button>
              <button
                type="button"
                onClick={() => addTextBlock('h2')}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F2942] transition hover:border-[#0F2942]/40"
              >
                <Plus className="h-3.5 w-3.5" /> H2
              </button>
              <button
                type="button"
                onClick={() => addTextBlock('h3')}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F2942] transition hover:border-[#0F2942]/40"
              >
                <Plus className="h-3.5 w-3.5" /> H3
              </button>
              <button
                type="button"
                onClick={() => addTextBlock('blockquote')}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F2942] transition hover:border-[#0F2942]/40"
              >
                <Plus className="h-3.5 w-3.5" /> Cita
              </button>
              <button
                type="button"
                onClick={addImageBlock}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F2942] transition hover:border-[#0F2942]/40"
              >
                <ImagePlus className="h-3.5 w-3.5" /> Imagen
              </button>
            </div>
          </section>
        </div>

        {/* Columna lateral */}
        <aside className="space-y-6">
          <section className="rounded-[6px] border border-[#E5E7EB] bg-[#FFFFFF] p-5">
            <h2 className="mb-4 font-serif text-lg font-semibold text-[#0F2942]">
              Publicación
            </h2>

            <div className="space-y-4">
              <div>
                <label htmlFor="post-category" className={labelClass}>
                  Categoría
                </label>
                <select
                  id="post-category"
                  value={category}
                  onChange={(event) =>
                    setCategory(event.target.value as CategorySlug)
                  }
                  className={inputClass}
                >
                  {EDITOR_CATEGORIES.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="post-author" className={labelClass}>
                  Autor
                </label>
                <input
                  id="post-author"
                  type="text"
                  value={author}
                  onChange={(event) => setAuthor(event.target.value)}
                  placeholder="Nombre del autor"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="post-date" className={labelClass}>
                  Fecha de publicación
                </label>
                <input
                  id="post-date"
                  type="datetime-local"
                  value={publishedAt}
                  onChange={(event) => setPublishedAt(event.target.value)}
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="post-reading" className={labelClass}>
                  Tiempo de lectura
                </label>
                <input
                  id="post-reading"
                  type="text"
                  value={readingTime}
                  onChange={(event) => setReadingTime(event.target.value)}
                  placeholder="8 min"
                  className={inputClass}
                />
              </div>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-[4px] border border-[#E5E7EB] bg-[#FAFAFA] px-3 py-2.5">
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(event) => setFeatured(event.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#0F2942]"
                />
                <span>
                  <span className="block text-sm font-medium text-[#111827]">
                    Destacar en portada
                  </span>
                  <span className="block text-xs text-[#6B7280]">
                    Puede aparecer como artículo principal en el inicio.
                  </span>
                </span>
              </label>
            </div>
          </section>

          <section className="rounded-[6px] border border-[#E5E7EB] bg-[#FFFFFF] p-5">
            <h2 className="mb-4 font-serif text-lg font-semibold text-[#0F2942]">
              Imagen principal
            </h2>

            {mainImage && mainImage.url ? (
              <div className="space-y-3">
                <div className="relative aspect-video w-full overflow-hidden rounded-[4px] border border-[#E5E7EB] bg-[#F3F4F6]">
                  <Image
                    src={mainImage.url}
                    alt={mainImage.alt || title || 'Imagen principal'}
                    fill
                    sizes="(max-width: 1024px) 100vw, 330px"
                    className="object-cover"
                    unoptimized
                  />
                </div>

                <input
                  type="text"
                  value={mainImage.alt}
                  onChange={(event) =>
                    setMainImage((prev) =>
                      prev ? { ...prev, alt: event.target.value } : prev
                    )
                  }
                  placeholder="Texto alternativo (SEO y accesibilidad)"
                  className={inputClass}
                />

                <div className="flex items-center gap-2">
                  <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#0F2942] transition hover:border-[#0F2942]/40">
                    {uploadingMain ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <UploadCloud className="h-3.5 w-3.5" />
                    )}
                    Cambiar
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      disabled={uploadingMain}
                      onChange={handleMainImageFile}
                    />
                  </label>

                  <button
                    type="button"
                    onClick={() => setMainImage(null)}
                    className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E5E7EB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-medium text-[#9B1C1C] transition hover:border-[#9B1C1C]/40"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Quitar
                  </button>
                </div>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-[4px] border border-dashed border-[#C7CBD1] bg-[#FAFAFA] px-4 py-8 text-center transition hover:border-[#0F2942]/50 hover:bg-[#F5F6F7]">
                {uploadingMain ? (
                  <Loader2 className="h-6 w-6 animate-spin text-[#B48A3E]" />
                ) : (
                  <UploadCloud className="h-6 w-6 text-[#B48A3E]" />
                )}
                <span className="text-sm font-medium text-[#0F2942]">
                  {uploadingMain ? 'Subiendo imagen…' : 'Subir imagen 16:9'}
                </span>
                <span className="text-xs text-[#6B7280]">
                  JPG, PNG o WebP · máx. 12 MB
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  disabled={uploadingMain}
                  onChange={handleMainImageFile}
                />
              </label>
            )}
          </section>
        </aside>
      </div>

      <div className="sticky bottom-0 z-20 flex flex-col gap-3 rounded-[6px] border border-[#E5E7EB] bg-[#FFFFFF]/95 px-4 py-3 shadow-[0_-6px_24px_rgba(17,24,39,0.06)] backdrop-blur sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-[#6B7280]">
          Al guardar se revalidan la portada, las secciones y la nota pública.
        </p>
        <div className="flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onCancel}
            disabled={saving}
            className="rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#4B5563] transition hover:border-[#0F2942]/40 hover:text-[#0F2942] disabled:cursor-not-allowed disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={saving || uploadingMain || uploadingBlockId !== null}
            className="inline-flex items-center gap-2 rounded-[4px] bg-[#0F2942] px-5 py-2 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B1F33] disabled:cursor-not-allowed disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Save className="h-4 w-4" />
            )}
            {saving
              ? 'Guardando…'
              : uploadingMain || uploadingBlockId !== null
                ? 'Subiendo imagen…'
                : isEditing
                  ? 'Guardar cambios'
                  : 'Crear publicación'}
          </button>
        </div>
      </div>
    </form>
  );
}
