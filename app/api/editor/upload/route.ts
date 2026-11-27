import { NextResponse } from 'next/server';
import {
  UNAUTHORIZED_RESPONSE,
  isEditorAuthorized,
} from '@/lib/editorApiAuth';
import { getWriteClient } from '@/sanity/lib/writeClient';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const MAX_FILE_SIZE = 12 * 1024 * 1024; // 12 MB

export async function POST(request: Request) {
  if (!(await isEditorAuthorized())) {
    return NextResponse.json(UNAUTHORIZED_RESPONSE, { status: 401 });
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: 'No se pudo leer el archivo enviado. Intenta de nuevo.' },
      { status: 400 }
    );
  }

  const file = formData.get('file');

  if (!(file instanceof File)) {
    return NextResponse.json(
      { error: 'No se recibió ninguna imagen. Selecciona un archivo.' },
      { status: 400 }
    );
  }

  if (!file.type.startsWith('image/')) {
    return NextResponse.json(
      { error: 'El archivo debe ser una imagen (JPG, PNG, WebP o similar).' },
      { status: 415 }
    );
  }

  if (file.size > MAX_FILE_SIZE) {
    return NextResponse.json(
      { error: 'La imagen supera el límite de 12 MB. Comprímela e intenta de nuevo.' },
      { status: 413 }
    );
  }

  try {
    const buffer = Buffer.from(await file.arrayBuffer());
    const asset = await getWriteClient().assets.upload('image', buffer, {
      filename: file.name || 'imagen-editorial',
      contentType: file.type,
    });

    return NextResponse.json({
      ok: true,
      assetId: asset._id,
      url: asset.url,
    });
  } catch (error) {
    const message =
      error instanceof Error && error.message
        ? error.message
        : 'No se pudo subir la imagen a Sanity.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
