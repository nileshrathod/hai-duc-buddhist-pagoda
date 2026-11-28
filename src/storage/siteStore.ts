import {
  CMS_SCHEMA_VERSION,
  ContactSocialLinkItem,
  EventCategoryItem,
  GalleryAlbum,
  ManagedGalleryImage,
  ManagedTempleEvent,
  SerializedMediaEntry,
  SiteDataSnapshot,
  SiteExportBundle,
  StoredMediaRecord,
  TempleInfoData,
  ThemePreference,
  WebsiteSettingsData,
} from '../types/cms';
import {
  getBrowserStorageEstimate,
  idbClearAllRecords,
  idbClearMedia,
  idbDeleteMedia,
  idbGetAllMedia,
  idbGetMedia,
  idbGetRecord,
  idbPutMedia,
  idbSetRecord,
  isIndexedDbSupported,
  StorageUsageEstimate,
} from './indexedDb';
import {createSeedSiteData} from './seedData';

const SNAPSHOT_RECORD_KEY = 'site_data_snapshot_v1';
export const ADMIN_DEFAULT_THEME_KEY = 'hai-duc-admin-default-theme';

export const ALLOWED_IMAGE_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);
export const MAX_IMAGE_FILE_BYTES = 8 * 1024 * 1024; // 8 MB per image

export interface LoadSiteDataResult {
  snapshot: SiteDataSnapshot;
  storageMode: 'indexeddb' | 'memory-fallback';
  warning?: string;
}

export function syncAdminDefaultThemeMirror(defaultTheme: ThemePreference): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(ADMIN_DEFAULT_THEME_KEY, defaultTheme);
  } catch {
    // Ignore restricted storage environments
  }
}

export function isValidSafeUrl(raw: string, allowTelAndMailto = true): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return true;
    }
    if (allowTelAndMailto && (parsed.protocol === 'tel:' || parsed.protocol === 'mailto:')) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export function slugifyTitle(title: string): string {
  const base = title
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
  return base || `event-${Date.now()}`;
}

function mergeWithSeedSafely(stored: Partial<SiteDataSnapshot> | undefined): SiteDataSnapshot {
  const seed = createSeedSiteData();
  if (!stored || typeof stored !== 'object') {
    return seed;
  }

  return {
    schemaVersion: CMS_SCHEMA_VERSION,
    events: Array.isArray(stored.events) ? stored.events : seed.events,
    eventCategories:
      Array.isArray(stored.eventCategories) && stored.eventCategories.length > 0
        ? stored.eventCategories
        : seed.eventCategories,
    galleryAlbums: Array.isArray(stored.galleryAlbums) ? stored.galleryAlbums : seed.galleryAlbums,
    galleryImages: Array.isArray(stored.galleryImages) ? stored.galleryImages : seed.galleryImages,
    templeInfo:
      stored.templeInfo && typeof stored.templeInfo === 'object'
        ? {
            ...seed.templeInfo,
            ...stored.templeInfo,
            address: {
              ...seed.templeInfo.address,
              ...(stored.templeInfo.address ?? {}),
            },
          }
        : seed.templeInfo,
    contactSocialLinks: Array.isArray(stored.contactSocialLinks)
      ? stored.contactSocialLinks
      : seed.contactSocialLinks,
    websiteSettings:
      stored.websiteSettings && typeof stored.websiteSettings === 'object'
        ? {
            ...seed.websiteSettings,
            ...stored.websiteSettings,
          }
        : seed.websiteSettings,
  };
}

/**
 * Centralized data-access repository.
 * Currently backed by browser IndexedDB + localStorage mirror.
 * Replace these async functions with authenticated REST/RPC calls in production.
 */
export async function loadAllSiteData(): Promise<LoadSiteDataResult> {
  const seed = createSeedSiteData();

  if (!isIndexedDbSupported()) {
    syncAdminDefaultThemeMirror(seed.websiteSettings.defaultTheme);
    return {
      snapshot: seed,
      storageMode: 'memory-fallback',
      warning:
        'IndexedDB is unavailable in this browser mode. Changes will stay active only until the page is refreshed.',
    };
  }

  try {
    const existing = await idbGetRecord<Partial<SiteDataSnapshot>>(SNAPSHOT_RECORD_KEY);
    if (!existing) {
      await idbSetRecord(SNAPSHOT_RECORD_KEY, seed);
      syncAdminDefaultThemeMirror(seed.websiteSettings.defaultTheme);
      return {snapshot: seed, storageMode: 'indexeddb'};
    }

    const merged = mergeWithSeedSafely(existing);
    syncAdminDefaultThemeMirror(merged.websiteSettings.defaultTheme);
    return {snapshot: merged, storageMode: 'indexeddb'};
  } catch (err) {
    syncAdminDefaultThemeMirror(seed.websiteSettings.defaultTheme);
    return {
      snapshot: seed,
      storageMode: 'memory-fallback',
      warning:
        err instanceof Error
          ? `Browser storage could not be accessed (${err.message}). Running in temporary session memory.`
          : 'Browser storage could not be accessed. Running in temporary session memory.',
    };
  }
}

export async function persistSiteSnapshot(snapshot: SiteDataSnapshot): Promise<void> {
  syncAdminDefaultThemeMirror(snapshot.websiteSettings.defaultTheme);
  if (!isIndexedDbSupported()) {
    return;
  }
  await idbSetRecord(SNAPSHOT_RECORD_KEY, {
    ...snapshot,
    schemaVersion: CMS_SCHEMA_VERSION,
  });
}

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_MIME_TYPES.has(file.type)) {
    return `"${file.name}" has an unsupported format (${file.type || 'unknown'}). Supported types: JPEG, PNG, WebP, or GIF.`;
  }
  if (file.size > MAX_IMAGE_FILE_BYTES) {
    const mb = (file.size / (1024 * 1024)).toFixed(1);
    return `"${file.name}" is ${mb} MB, which exceeds the 8 MB per-image browser storage limit.`;
  }
  if (file.size === 0) {
    return `"${file.name}" appears to be an empty file.`;
  }
  return null;
}

export async function saveUploadedImageBlob(file: File): Promise<StoredMediaRecord> {
  const validationError = validateImageFile(file);
  if (validationError) {
    throw new Error(validationError);
  }
  const id = `media-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const record: StoredMediaRecord = {
    id,
    fileName: file.name,
    mimeType: file.type,
    size: file.size,
    blob: file,
    createdAt: new Date().toISOString(),
  };

  if (isIndexedDbSupported()) {
    await idbPutMedia(record);
  }
  return record;
}

export async function loadAllMediaBlobs(): Promise<StoredMediaRecord[]> {
  if (!isIndexedDbSupported()) {
    return [];
  }
  try {
    return await idbGetAllMedia();
  } catch {
    return [];
  }
}

export async function loadSingleMediaBlob(id: string): Promise<StoredMediaRecord | undefined> {
  if (!isIndexedDbSupported()) return undefined;
  return idbGetMedia(id);
}

export async function removeMediaBlob(id: string): Promise<void> {
  if (!isIndexedDbSupported()) return;
  try {
    await idbDeleteMedia(id);
  } catch {
    // Non-fatal cleanup
  }
}

export async function resetAllSiteDataToSeed(): Promise<SiteDataSnapshot> {
  const seed = createSeedSiteData();
  if (isIndexedDbSupported()) {
    await idbClearAllRecords();
    await idbSetRecord(SNAPSHOT_RECORD_KEY, seed);
  }
  syncAdminDefaultThemeMirror(seed.websiteSettings.defaultTheme);
  return seed;
}

export async function fetchStorageEstimate(): Promise<StorageUsageEstimate> {
  return getBrowserStorageEstimate();
}

function blobToDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to encode image file for backup export.'));
    reader.readAsDataURL(blob);
  });
}

async function dataUrlToBlob(dataUrl: string, fallbackMime: string): Promise<Blob> {
  if (!dataUrl.startsWith('data:image/')) {
    throw new Error('Invalid image backup payload (expected data:image/*).');
  }
  const [header, base64] = dataUrl.split(',');
  if (!header || !base64) {
    throw new Error('Malformed encoded image entry.');
  }
  const mimeMatch = header.match(/^data:([^;]+);base64$/);
  const mimeType = mimeMatch?.[1] || fallbackMime;
  if (!ALLOWED_IMAGE_MIME_TYPES.has(mimeType)) {
    throw new Error(`Unsupported image MIME type in backup: ${mimeType}`);
  }
  const binaryString = window.atob(base64);
  const len = binaryString.length;
  const bytes = new Uint8Array(len);
  for (let i = 0; i < len; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return new Blob([bytes], {type: mimeType});
}

export async function buildSiteExportBundle(
  snapshot: SiteDataSnapshot,
  includeMediaBlobs: boolean
): Promise<SiteExportBundle> {
  let media: SerializedMediaEntry[] | undefined;

  if (includeMediaBlobs) {
    const storedMedia = await loadAllMediaBlobs();
    media = [];
    for (const item of storedMedia) {
      const dataUrl = await blobToDataUrl(item.blob);
      media.push({
        id: item.id,
        fileName: item.fileName,
        mimeType: item.mimeType,
        size: item.size,
        dataUrl,
        createdAt: item.createdAt,
      });
    }
  }

  return {
    format: 'hai-duc-pagoda-site-export',
    schemaVersion: CMS_SCHEMA_VERSION,
    exportedAt: new Date().toISOString(),
    includesMediaBlobs: includeMediaBlobs,
    data: snapshot,
    ...(media ? {media} : {}),
  };
}

export function triggerJsonDownload(filename: string, payload: unknown): void {
  const json = JSON.stringify(payload, null, 2);
  const blob = new Blob([json], {type: 'application/json;charset=utf-8'});
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export interface ImportValidationResult {
  valid: boolean;
  error?: string;
  bundle?: SiteExportBundle;
  summary?: {
    exportedAt: string;
    includesMediaBlobs: boolean;
    eventsCount: number;
    categoriesCount: number;
    albumsCount: number;
    galleryImagesCount: number;
    mediaBlobsCount: number;
    linksCount: number;
    templeName: string;
  };
}

export function parseAndValidateImportJson(rawText: string): ImportValidationResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText);
  } catch {
    return {valid: false, error: 'The selected file is not valid JSON.'};
  }

  if (!parsed || typeof parsed !== 'object') {
    return {valid: false, error: 'Invalid backup file structure.'};
  }

  const candidate = parsed as Partial<SiteExportBundle>;
  if (candidate.format !== 'hai-duc-pagoda-site-export') {
    return {
      valid: false,
      error:
        'Unrecognized file format. Please choose a JSON file exported from the Hai Duc Buddhist Pagoda Admin Panel.',
    };
  }

  if (!candidate.data || typeof candidate.data !== 'object') {
    return {valid: false, error: 'The backup file is missing its structured data section.'};
  }

  const data = candidate.data as Partial<SiteDataSnapshot>;
  if (!Array.isArray(data.events) || !Array.isArray(data.galleryAlbums) || !Array.isArray(data.galleryImages)) {
    return {
      valid: false,
      error: 'The backup file is incomplete (missing events, albums, or gallery images arrays).',
    };
  }

  // Validate any embedded links for safe URL protocols
  if (Array.isArray(data.contactSocialLinks)) {
    for (const link of data.contactSocialLinks) {
      if (link.url && !isValidSafeUrl(link.url, true)) {
        return {
          valid: false,
          error: `Blocked unsafe URL in contact/social link "${link.label || link.id}".`,
        };
      }
    }
  }

  // Validate embedded media blobs if present
  const mediaList = Array.isArray(candidate.media) ? candidate.media : [];
  for (const m of mediaList) {
    if (!m.id || !m.dataUrl || !m.dataUrl.startsWith('data:image/')) {
      return {
        valid: false,
        error: `Malformed embedded image entry "${m.fileName || m.id || 'unknown'}".`,
      };
    }
  }

  const normalizedSnapshot = mergeWithSeedSafely(data);
  const bundle: SiteExportBundle = {
    format: 'hai-duc-pagoda-site-export',
    schemaVersion: CMS_SCHEMA_VERSION,
    exportedAt: typeof candidate.exportedAt === 'string' ? candidate.exportedAt : new Date().toISOString(),
    includesMediaBlobs: Boolean(candidate.includesMediaBlobs && mediaList.length > 0),
    data: normalizedSnapshot,
    media: mediaList.length > 0 ? mediaList : undefined,
  };

  return {
    valid: true,
    bundle,
    summary: {
      exportedAt: bundle.exportedAt,
      includesMediaBlobs: bundle.includesMediaBlobs,
      eventsCount: normalizedSnapshot.events.length,
      categoriesCount: normalizedSnapshot.eventCategories.length,
      albumsCount: normalizedSnapshot.galleryAlbums.length,
      galleryImagesCount: normalizedSnapshot.galleryImages.length,
      mediaBlobsCount: mediaList.length,
      linksCount: normalizedSnapshot.contactSocialLinks.length,
      templeName: normalizedSnapshot.templeInfo.name,
    },
  };
}

export async function restoreFromValidatedBundle(
  bundle: SiteExportBundle
): Promise<{snapshot: SiteDataSnapshot; restoredMedia: StoredMediaRecord[]}> {
  const restoredMedia: StoredMediaRecord[] = [];

  if (bundle.media && bundle.media.length > 0) {
    if (isIndexedDbSupported()) {
      await idbClearMedia();
    }
    for (const entry of bundle.media) {
      const blob = await dataUrlToBlob(entry.dataUrl, entry.mimeType);
      const record: StoredMediaRecord = {
        id: entry.id,
        fileName: entry.fileName,
        mimeType: entry.mimeType,
        size: blob.size,
        blob,
        createdAt: entry.createdAt,
      };
      if (isIndexedDbSupported()) {
        await idbPutMedia(record);
      }
      restoredMedia.push(record);
    }
  } else if (isIndexedDbSupported()) {
    // Keep existing local blobs if importing metadata-only JSON?
    // Actually keep existing blobs so existing mediaId references still resolve when possible.
    const existing = await loadAllMediaBlobs();
    restoredMedia.push(...existing);
  }

  await persistSiteSnapshot(bundle.data);
  return {snapshot: bundle.data, restoredMedia};
}

export type {
  ContactSocialLinkItem,
  EventCategoryItem,
  GalleryAlbum,
  ManagedGalleryImage,
  ManagedTempleEvent,
  TempleInfoData,
  WebsiteSettingsData,
};
