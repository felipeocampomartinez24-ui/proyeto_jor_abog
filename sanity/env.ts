const PROJECT_ID_PATTERN = /^[a-z0-9-]+$/;
const DATASET_PATTERN = /^[a-z0-9_-]+$/;
const API_VERSION_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

const PLACEHOLDER_PROJECT_IDS = new Set([
  'tu_project_id_de_sanity',
  'criterioyrumbo',
]);

const rawProjectId = (process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? '').trim();
const rawDataset = (process.env.NEXT_PUBLIC_SANITY_DATASET ?? '').trim();
const rawApiVersion = (process.env.NEXT_PUBLIC_SANITY_API_VERSION ?? '').trim();

const isValidProjectId =
  rawProjectId.length > 0 &&
  !PLACEHOLDER_PROJECT_IDS.has(rawProjectId) &&
  PROJECT_ID_PATTERN.test(rawProjectId);

const isValidDataset =
  rawDataset.length > 0 && DATASET_PATTERN.test(rawDataset);

const isValidApiVersion =
  rawApiVersion.length > 0 && API_VERSION_PATTERN.test(rawApiVersion);

export const projectId = isValidProjectId ? rawProjectId : 'criterioyrumbo';
export const dataset = isValidDataset ? rawDataset : 'production';
export const apiVersion = isValidApiVersion ? rawApiVersion : '2024-11-01';

export const isSanityConfigured =
  isValidProjectId && isValidDataset && isValidApiVersion;

if (!isSanityConfigured && process.env.NODE_ENV === 'development') {
  console.warn(
    '[sanity] Configura NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET y NEXT_PUBLIC_SANITY_API_VERSION para leer contenido remoto. Se usará el archivo editorial local.'
  );
}
