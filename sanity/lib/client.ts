import { createClient } from 'next-sanity';
import { apiVersion, dataset, projectId } from '../env';

export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  // Lectura directa (sin CDN) para que la revalidación del panel editorial
  // muestre los cambios de inmediato en la web pública.
  useCdn: false,
});
