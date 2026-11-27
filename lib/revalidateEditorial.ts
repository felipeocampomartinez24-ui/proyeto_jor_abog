import { revalidatePath } from 'next/cache';

const CATEGORY_PATHS = [
  '/noticias-juridicas',
  '/bitacora-de-viaje',
  '/cuspides-e-historias',
];

/**
 * Invalida la portada, las secciones y las notas afectadas para que los
 * cambios del panel editorial se reflejen de inmediato en la web pública.
 */
export function revalidateEditorialPaths(
  slugs: Array<string | null | undefined> = []
): void {
  revalidatePath('/');

  CATEGORY_PATHS.forEach((path) => revalidatePath(path));

  const uniqueSlugs = new Set(
    slugs.filter((slug): slug is string => Boolean(slug))
  );
  uniqueSlugs.forEach((slug) => revalidatePath(`/articulo/${slug}`));
}
