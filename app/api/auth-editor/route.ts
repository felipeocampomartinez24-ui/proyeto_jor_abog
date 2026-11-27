import { NextResponse } from 'next/server';
import {
  EDITOR_COOKIE,
  SESSION_MAX_AGE,
  createSessionToken,
  isValidEditorPassword,
} from '@/lib/editorAuth';

export const runtime = 'nodejs';

function buildCookieOptions() {
  return {
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: process.env.NODE_ENV === 'production',
    path: '/',
  };
}

export async function POST(request: Request) {
  let payload: unknown;

  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: 'La solicitud no contiene datos válidos.' },
      { status: 400 }
    );
  }

  const password =
    payload && typeof payload === 'object'
      ? (payload as { password?: unknown }).password
      : undefined;

  if (typeof password !== 'string' || password.length === 0) {
    return NextResponse.json(
      { error: 'Ingresa la contraseña editorial.' },
      { status: 400 }
    );
  }

  if (!isValidEditorPassword(password)) {
    return NextResponse.json(
      { error: 'Contraseña incorrecta. Verifica e intenta de nuevo.' },
      { status: 401 }
    );
  }

  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: EDITOR_COOKIE,
    value: createSessionToken(),
    maxAge: SESSION_MAX_AGE,
    ...buildCookieOptions(),
  });

  return response;
}

export async function DELETE() {
  const response = NextResponse.json({ ok: true });
  response.cookies.set({
    name: EDITOR_COOKIE,
    value: '',
    maxAge: 0,
    ...buildCookieOptions(),
  });

  return response;
}
