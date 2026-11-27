'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertTriangle,
  ArrowLeft,
  CalendarDays,
  CheckCircle2,
  KeyRound,
  Loader2,
  LogOut,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Star,
  Trash2,
  X,
} from 'lucide-react';
import type { EditorPost } from '@/lib/editorTypes';
import { CATEGORY_LABELS } from '@/sanity/lib/fallbackData';
import {
  formatEditorDate,
  getPostStatus,
} from '@/lib/editorial';
import PostEditorForm from './PostEditorForm';

interface EditorDashboardProps {
  initialPosts: EditorPost[] | null;
  initialError?: string | null;
  canWrite: boolean;
}

interface Notice {
  type: 'success' | 'error';
  text: string;
}

const STATUS_STYLES: Record<string, string> = {
  published: 'border-[#B7E0C4] bg-[#F0F9F3] text-[#1E6B3A]',
  scheduled: 'border-[#F0D9A8] bg-[#FDF8EC] text-[#8A5B12]',
  unknown: 'border-[#E5E7EB] bg-[#F9FAFB] text-[#4B5563]',
};

const STATUS_LABELS: Record<string, string> = {
  published: 'Publicado',
  scheduled: 'Programado',
  unknown: 'Sin fecha',
};

export default function EditorDashboard({
  initialPosts,
  initialError,
  canWrite,
}: EditorDashboardProps) {
  const router = useRouter();

  const [posts, setPosts] = useState<EditorPost[] | null>(initialPosts);
  const [loading, setLoading] = useState(
    canWrite && initialPosts === null && !initialError
  );
  const [listError, setListError] = useState<string | null>(initialError ?? null);
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState<'list' | 'form'>('list');
  const [editing, setEditing] = useState<EditorPost | null>(null);
  const [notice, setNotice] = useState<Notice | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<EditorPost | null>(null);
  const [deleting, setDeleting] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setListError(null);

    try {
      const response = await fetch('/api/editor/posts', {
        cache: 'no-store',
      });
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
        posts?: EditorPost[];
      };

      if (response.status === 401) {
        router.refresh();
        return;
      }

      if (!response.ok) {
        setListError(
          data.error || 'No se pudieron cargar las publicaciones.'
        );
        return;
      }

      setPosts(Array.isArray(data.posts) ? data.posts : []);
    } catch {
      setListError('No se pudo conectar con el servidor editorial.');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    if (canWrite && initialPosts === null && !initialError) {
      void refresh();
    }
  }, [canWrite, initialPosts, initialError, refresh]);

  const filteredPosts = useMemo(() => {
    if (!posts) {
      return [];
    }
    const term = search.trim().toLowerCase();
    if (!term) {
      return posts;
    }
    return posts.filter((post) => {
      const categoryLabel = CATEGORY_LABELS[post.category] ?? '';
      return [post.title, post.author, post.slug, categoryLabel]
        .join(' ')
        .toLowerCase()
        .includes(term);
    });
  }, [posts, search]);

  function openCreate() {
    setEditing(null);
    setMode('form');
    setNotice(null);
  }

  function openEdit(post: EditorPost) {
    setEditing(post);
    setMode('form');
    setNotice(null);
  }

  function backToList() {
    setMode('list');
    setEditing(null);
  }

  async function handleSaved(message: string) {
    setMode('list');
    setEditing(null);
    setNotice({ type: 'success', text: message });
    await refresh();
  }

  async function handleDelete() {
    if (!deleteTarget) {
      return;
    }

    setDeleting(true);
    setListError(null);

    try {
      const response = await fetch(
        `/api/editor/posts?id=${encodeURIComponent(deleteTarget._id)}`,
        { method: 'DELETE' }
      );
      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };

      if (response.status === 401) {
        router.refresh();
        return;
      }

      if (!response.ok) {
        setListError(data.error || 'No se pudo eliminar la publicación.');
        setDeleteTarget(null);
        return;
      }

      setDeleteTarget(null);
      setNotice({
        type: 'success',
        text: 'Publicación eliminada correctamente.',
      });
      await refresh();
    } catch {
      setListError('No se pudo conectar con el servidor editorial.');
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  }

  async function handleLogout() {
    await fetch('/api/auth-editor', { method: 'DELETE' }).catch(() => null);
    router.refresh();
  }

  const publishedCount =
    posts?.filter((post) => getPostStatus(post.publishedAt) === 'published')
      .length ?? 0;
  const scheduledCount =
    posts?.filter((post) => getPostStatus(post.publishedAt) === 'scheduled')
      .length ?? 0;

  return (
    <div>
      {/* Encabezado del panel */}
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="mb-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#B48A3E]">
            Consejo editorial
          </p>
          <h1 className="font-serif text-3xl font-bold tracking-[-0.02em] text-[#0F2942] sm:text-4xl">
            {mode === 'form'
              ? editing
                ? 'Editar publicación'
                : 'Nueva publicación'
              : 'Panel de publicaciones'}
          </h1>
          <p className="mt-2 text-sm text-[#4B5563]">
            {mode === 'form'
              ? 'Los cambios se reflejan en la web pública al guardar.'
              : 'Crea, edita y elimina las notas del portal sin entrar a Sanity Studio.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {mode === 'form' ? (
            <button
              type="button"
              onClick={backToList}
              className="inline-flex items-center gap-2 rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#4B5563] transition hover:border-[#0F2942]/40 hover:text-[#0F2942]"
            >
              <ArrowLeft className="h-4 w-4" />
              Volver al listado
            </button>
          ) : (
            canWrite && (
              <button
                type="button"
                onClick={openCreate}
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#0F2942] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B1F33]"
              >
                <Plus className="h-4 w-4" />
                Nueva nota
              </button>
            )
          )}

          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center gap-2 rounded-[4px] border border-[#E5E7EB] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#4B5563] transition hover:border-[#9B1C1C]/40 hover:text-[#9B1C1C]"
          >
            <LogOut className="h-4 w-4" />
            Cerrar sesión
          </button>
        </div>
      </div>

      {notice && (
        <div
          className={`mb-6 flex items-start justify-between gap-3 rounded-[4px] border px-4 py-3 text-sm ${
            notice.type === 'success'
              ? 'border-[#B7E0C4] bg-[#F0F9F3] text-[#1E6B3A]'
              : 'border-[#F3C7C7] bg-[#FDF2F2] text-[#9B1C1C]'
          }`}
        >
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {notice.text}
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            aria-label="Cerrar aviso"
            className="opacity-70 transition hover:opacity-100"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {!canWrite ? (
        <div className="rounded-[6px] border border-[#F0D9A8] bg-[#FDF8EC] p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#B48A3E]" />
            <div className="space-y-3 text-sm text-[#6B4B12]">
              <h2 className="font-serif text-xl font-semibold text-[#0F2942]">
                Falta la conexión de escritura con Sanity
              </h2>
              <p>
                El panel necesita un token de escritura para crear, editar y
                eliminar publicaciones. Agrega la variable{' '}
                <code className="rounded bg-white/70 px-1 py-0.5 font-mono text-xs">
                  SANITY_API_WRITE_TOKEN
                </code>{' '}
                en <code className="font-mono text-xs">.env.local</code> y en
                Vercel, y reinicia el servidor.
              </p>
              <p className="text-xs">
                Además deben estar definidas{' '}
                <code className="font-mono">
                  NEXT_PUBLIC_SANITY_PROJECT_ID
                </code>
                ,{' '}
                <code className="font-mono">
                  NEXT_PUBLIC_SANITY_DATASET
                </code>{' '}
                y{' '}
                <code className="font-mono">
                  NEXT_PUBLIC_SANITY_API_VERSION
                </code>
                .
              </p>
              <Link
                href="/studio"
                className="inline-flex items-center gap-2 font-semibold text-[#0F2942] underline underline-offset-2"
              >
                <KeyRound className="h-4 w-4" />
                Abrir Sanity Studio
              </Link>
            </div>
          </div>
        </div>
      ) : mode === 'form' ? (
        <PostEditorForm
          key={editing?._id ?? 'nueva-nota'}
          post={editing}
          onSaved={handleSaved}
          onCancel={backToList}
        />
      ) : (
        <div className="space-y-5">
          {/* Buscador y contadores */}
          <div className="flex flex-col gap-4 rounded-[6px] border border-[#E5E7EB] bg-[#FFFFFF] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#9CA3AF]" />
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Buscar por título, autor o categoría…"
                className="w-full rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] py-2 pl-9 pr-3 text-sm text-[#111827] outline-none transition placeholder:text-[#9CA3AF] focus:border-[#0F2942] focus:ring-2 focus:ring-[#0F2942]/10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4B5563]">
              <span>
                <strong className="font-semibold text-[#111827]">
                  {posts?.length ?? 0}
                </strong>{' '}
                en total
              </span>
              <span>
                <strong className="font-semibold text-[#1E6B3A]">
                  {publishedCount}
                </strong>{' '}
                publicadas
              </span>
              <span>
                <strong className="font-semibold text-[#8A5B12]">
                  {scheduledCount}
                </strong>{' '}
                programadas
              </span>
              <button
                type="button"
                onClick={() => void refresh()}
                disabled={loading}
                className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E5E7EB] px-2.5 py-1.5 font-medium text-[#4B5563] transition hover:border-[#0F2942]/40 hover:text-[#0F2942] disabled:opacity-50"
              >
                {loading ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <RefreshCw className="h-3.5 w-3.5" />
                )}
                Actualizar
              </button>
            </div>
          </div>

          {listError && (
            <div
              role="alert"
              className="rounded-[4px] border border-[#F3C7C7] bg-[#FDF2F2] px-4 py-3 text-sm text-[#9B1C1C]"
            >
              {listError}
            </div>
          )}

          {/* Listado */}
          <div className="overflow-hidden rounded-[6px] border border-[#E5E7EB] bg-[#FFFFFF]">
            {loading && !posts ? (
              <div className="flex items-center justify-center gap-2 px-6 py-16 text-sm text-[#4B5563]">
                <Loader2 className="h-4 w-4 animate-spin text-[#B48A3E]" />
                Cargando publicaciones…
              </div>
            ) : listError && !posts ? (
              <div className="px-6 py-16 text-center">
                <p className="font-serif text-xl text-[#0F2942]">
                  No se pudieron cargar las publicaciones
                </p>
                <p className="mt-2 text-sm text-[#4B5563]">
                  Revisa la conexión con Sanity e intenta de nuevo.
                </p>
                <button
                  type="button"
                  onClick={() => void refresh()}
                  className="mt-5 inline-flex items-center gap-2 rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-4 py-2 text-sm font-semibold text-[#0F2942] transition hover:border-[#0F2942]/40"
                >
                  <RefreshCw className="h-4 w-4" />
                  Reintentar
                </button>
              </div>
            ) : filteredPosts.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <p className="font-serif text-xl text-[#0F2942]">
                  {posts && posts.length > 0
                    ? 'No hay resultados para tu búsqueda'
                    : 'Aún no hay publicaciones'}
                </p>
                <p className="mt-2 text-sm text-[#4B5563]">
                  {posts && posts.length > 0
                    ? 'Prueba con otro título, autor o categoría.'
                    : 'Crea la primera nota para comenzar a publicar.'}
                </p>
                {canWrite && (
                  <button
                    type="button"
                    onClick={openCreate}
                    className="mt-5 inline-flex items-center gap-2 rounded-[4px] bg-[#0F2942] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#0B1F33]"
                  >
                    <Plus className="h-4 w-4" />
                    Nueva nota
                  </button>
                )}
              </div>
            ) : (
              <ul className="divide-y divide-[#E5E7EB]">
                {filteredPosts.map((post) => {
                  const status = getPostStatus(post.publishedAt);
                  return (
                    <li
                      key={post._id}
                      className="flex flex-col gap-4 p-4 transition hover:bg-[#FCFCFB] sm:flex-row sm:items-center sm:p-5"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="mb-1.5 flex flex-wrap items-center gap-2">
                          <span className="inline-flex rounded-[3px] border border-[#B48A3E]/30 bg-[#B48A3E]/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#8A5B12]">
                            {CATEGORY_LABELS[post.category] ?? 'Sin categoría'}
                          </span>
                          <span
                            className={`inline-flex rounded-[3px] border px-2 py-0.5 text-[10px] font-semibold uppercase tracking-[0.06em] ${
                              STATUS_STYLES[status] ?? STATUS_STYLES.unknown
                            }`}
                          >
                            {STATUS_LABELS[status] ?? 'Sin fecha'}
                          </span>
                          {post.featured && (
                            <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.06em] text-[#B48A3E]">
                              <Star className="h-3 w-3 fill-current" />
                              Destacada
                            </span>
                          )}
                        </div>

                        <h2 className="truncate font-serif text-lg font-semibold text-[#111827]">
                          {post.title}
                        </h2>

                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#6B7280]">
                          <span>{post.author || 'Redacción'}</span>
                          <span className="inline-flex items-center gap-1">
                            <CalendarDays className="h-3 w-3" />
                            {formatEditorDate(post.publishedAt)}
                          </span>
                          <span className="truncate">/articulo/{post.slug}</span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        <button
                          type="button"
                          onClick={() => openEdit(post)}
                          className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#0F2942] transition hover:border-[#0F2942]/40 hover:bg-[#FAFAFA]"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                          Editar
                        </button>
                        <button
                          type="button"
                          onClick={() => setDeleteTarget(post)}
                          className="inline-flex items-center gap-1.5 rounded-[4px] border border-[#E5E7EB] bg-[#FFFFFF] px-3 py-1.5 text-xs font-semibold text-[#9B1C1C] transition hover:border-[#9B1C1C]/40 hover:bg-[#FDF2F2]"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Eliminar
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}

      {/* Confirmación de borrado */}
      {deleteTarget && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F2942]/40 p-4"
          role="presentation"
          onClick={() => {
            if (!deleting) {
              setDeleteTarget(null);
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-dialog-title"
            className="w-full max-w-md rounded-[6px] border border-[#E5E7EB] bg-[#FFFFFF] p-6 shadow-[0_20px_60px_rgba(15,41,66,0.25)]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#F3C7C7] bg-[#FDF2F2]">
              <Trash2 className="h-5 w-5 text-[#9B1C1C]" />
            </div>
            <h2
              id="delete-dialog-title"
              className="font-serif text-xl font-semibold text-[#0F2942]"
            >
              ¿Eliminar esta publicación?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4B5563]">
              Se eliminará permanentemente{' '}
              <strong className="text-[#111827]">“{deleteTarget.title}”</strong>{' '}
              de Sanity. Esta acción no se puede deshacer.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                disabled={deleting}
                className="rounded-[4px] border border-[#D1D5DB] bg-[#FFFFFF] px-4 py-2 text-sm font-medium text-[#4B5563] transition hover:border-[#0F2942]/40 hover:text-[#0F2942] disabled:opacity-50"
              >
                Cancelar
              </button>
              <button
                type="button"
                onClick={() => void handleDelete()}
                disabled={deleting}
                className="inline-flex items-center gap-2 rounded-[4px] bg-[#9B1C1C] px-4 py-2 text-sm font-semibold text-[#FFFFFF] transition hover:bg-[#7F1616] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {deleting ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Trash2 className="h-4 w-4" />
                )}
                {deleting ? 'Eliminando…' : 'Sí, eliminar'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
