import { cookies } from 'next/headers';
import { EDITOR_COOKIE, isValidSessionToken } from './editorAuth';

/** Comprueba la cookie de sesión editorial desde una API Route. */
export async function isEditorAuthorized(): Promise<boolean> {
  const store = await cookies();
  return isValidSessionToken(store.get(EDITOR_COOKIE)?.value);
}

export const UNAUTHORIZED_RESPONSE = {
  error: 'Sesión editorial expirada. Vuelve a iniciar sesión.',
} as const;
