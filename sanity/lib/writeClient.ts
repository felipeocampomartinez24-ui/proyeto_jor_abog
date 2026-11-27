import { createClient } from 'next-sanity';
import { apiVersion, dataset, isSanityConfigured, projectId } from '../env';

const writeToken = (process.env.SANITY_API_WRITE_TOKEN ?? '').trim();

export const isSanityWriteConfigured =
  isSanityConfigured && writeToken.length > 0;

type WriteClient = ReturnType<typeof createClient>;

let cachedClient: WriteClient | null = null;

/**
 * Cliente de Sanity exclusivo para servidor.
 * Usa SANITY_API_WRITE_TOKEN (sin prefijo NEXT_PUBLIC_) para crear, editar,
 * eliminar documentos y subir imágenes a los assets del dataset.
 */
export function getWriteClient(): WriteClient {
  if (!isSanityConfigured) {
    throw new Error(
      'Sanity no está configurado. Define NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET y NEXT_PUBLIC_SANITY_API_VERSION.'
    );
  }

  if (!writeToken) {
    throw new Error(
      'Falta la variable de entorno SANITY_API_WRITE_TOKEN. Créala en Sanity (token con permiso de edición) y agrégala en .env.local y en Vercel.'
    );
  }

  if (!cachedClient) {
    cachedClient = createClient({
      projectId,
      dataset,
      apiVersion,
      token: writeToken,
      useCdn: false,
      perspective: 'published',
    });
  }

  return cachedClient;
}
