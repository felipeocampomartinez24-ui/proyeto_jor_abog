import type { Metadata } from 'next';
import Link from 'next/link';
import { cookies } from 'next/headers';
import EditorDashboard from '@/components/editor/EditorDashboard';
import EditorLogin from '@/components/editor/EditorLogin';
import { EDITOR_COOKIE, isValidSessionToken } from '@/lib/editorAuth';
import type { EditorPost } from '@/lib/editorTypes';
import { getAllEditorPosts } from '@/sanity/lib/editorPosts';
import { isSanityWriteConfigured } from '@/sanity/lib/writeClient';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Acceso Editorial — Criterio y Rumbo',
  description: 'Panel privado de gestión editorial.',
  robots: {
    index: false,
    follow: false,
  },
};

export default async function EditorPage() {
  const store = await cookies();
  const authenticated = isValidSessionToken(store.get(EDITOR_COOKIE)?.value);
  const canWrite = isSanityWriteConfigured;

  let initialPosts: EditorPost[] | null = null;
  let initialError: string | null = null;

  if (authenticated && canWrite) {
    try {
      initialPosts = await getAllEditorPosts();
    } catch (error) {
      initialError =
        error instanceof Error
          ? error.message
          : 'No se pudieron cargar las publicaciones desde Sanity.';
    }
  }

  return (
    <div className="min-h-screen bg-[#F7F7F4]">
      <header className="border-b border-[#E5E7EB] bg-[#FFFFFF]">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:px-8">
          <Link
            href="/"
            className="flex items-baseline gap-2 font-serif text-lg font-bold tracking-tight text-[#0F2942]"
          >
            CRITERIO Y RUMBO
            <span className="hidden text-[10px] font-sans font-semibold uppercase tracking-[0.14em] text-[#B48A3E] sm:inline">
              Panel editorial
            </span>
          </Link>

          <Link
            href="/"
            className="text-xs font-medium text-[#4B5563] transition hover:text-[#0F2942]"
          >
            Ver sitio público →
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {authenticated ? (
          <EditorDashboard
            initialPosts={initialPosts}
            initialError={initialError}
            canWrite={canWrite}
          />
        ) : (
          <EditorLogin />
        )}
      </div>
    </div>
  );
}
