import { NextResponse } from 'next/server';
import {
  UNAUTHORIZED_RESPONSE,
  isEditorAuthorized,
} from '@/lib/editorApiAuth';
import { parseEditorPostInput } from '@/lib/editorial';
import { revalidateEditorialPaths } from '@/lib/revalidateEditorial';
import {
  createEditorPost,
  deleteEditorPost,
  getAllEditorPosts,
  updateEditorPost,
} from '@/sanity/lib/editorPosts';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

function errorMessage(error: unknown, fallback: string): string {
  if (error instanceof Error && error.message) {
    return error.message;
  }
  return fallback;
}

async function readPayload(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    return null;
  }
}

export async function GET() {
  if (!(await isEditorAuthorized())) {
    return NextResponse.json(UNAUTHORIZED_RESPONSE, { status: 401 });
  }

  try {
    const posts = await getAllEditorPosts();
    return NextResponse.json({ posts });
  } catch (error) {
    return NextResponse.json(
      {
        error: errorMessage(
          error,
          'No se pudieron cargar las publicaciones desde Sanity.'
        ),
      },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  if (!(await isEditorAuthorized())) {
    return NextResponse.json(UNAUTHORIZED_RESPONSE, { status: 401 });
  }

  const parsed = parseEditorPostInput(await readPayload(request));
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const created = await createEditorPost(parsed.value);
    revalidateEditorialPaths([created.slug]);
    return NextResponse.json({ ok: true, post: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      {
        error: errorMessage(
          error,
          'No se pudo crear la publicación. Revisa la conexión con Sanity.'
        ),
      },
      { status: 500 }
    );
  }
}

export async function PATCH(request: Request) {
  if (!(await isEditorAuthorized())) {
    return NextResponse.json(UNAUTHORIZED_RESPONSE, { status: 401 });
  }

  const payload = await readPayload(request);
  const id =
    payload && typeof payload === 'object'
      ? (payload as { _id?: unknown })._id
      : undefined;

  if (typeof id !== 'string' || id.trim().length === 0) {
    return NextResponse.json(
      { error: 'No se indicó la publicación que se desea actualizar.' },
      { status: 400 }
    );
  }

  const parsed = parseEditorPostInput(payload);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  try {
    const updated = await updateEditorPost(id.trim(), parsed.value);
    revalidateEditorialPaths([updated.slug, updated.previousSlug]);
    return NextResponse.json({
      ok: true,
      post: { _id: id.trim(), slug: updated.slug },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: errorMessage(
          error,
          'No se pudo actualizar la publicación. Revisa la conexión con Sanity.'
        ),
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  if (!(await isEditorAuthorized())) {
    return NextResponse.json(UNAUTHORIZED_RESPONSE, { status: 401 });
  }

  const id = new URL(request.url).searchParams.get('id')?.trim();
  if (!id) {
    return NextResponse.json(
      { error: 'No se indicó la publicación que se desea eliminar.' },
      { status: 400 }
    );
  }

  try {
    const deleted = await deleteEditorPost(id);
    revalidateEditorialPaths([deleted.slug]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      {
        error: errorMessage(
          error,
          'No se pudo eliminar la publicación. Revisa la conexión con Sanity.'
        ),
      },
      { status: 500 }
    );
  }
}
