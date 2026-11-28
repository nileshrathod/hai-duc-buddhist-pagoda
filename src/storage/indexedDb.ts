import type {StoredMediaRecord} from '../types/cms';

const DB_NAME = 'hai_duc_pagoda_cms_v1';
const DB_VERSION = 1;
const STORE_RECORDS = 'records';
const STORE_MEDIA = 'media_blobs';

let dbPromise: Promise<IDBDatabase> | null = null;

export function isIndexedDbSupported(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openDatabase(): Promise<IDBDatabase> {
  if (!isIndexedDbSupported()) {
    return Promise.reject(new Error('IndexedDB is not supported in this browser environment.'));
  }

  if (dbPromise) {
    return dbPromise;
  }

  dbPromise = new Promise((resolve, reject) => {
    try {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_RECORDS)) {
          db.createObjectStore(STORE_RECORDS);
        }
        if (!db.objectStoreNames.contains(STORE_MEDIA)) {
          db.createObjectStore(STORE_MEDIA, {keyPath: 'id'});
        }
      };

      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          db.close();
          dbPromise = null;
        };
        resolve(db);
      };

      request.onerror = () => {
        dbPromise = null;
        reject(request.error ?? new Error('Unable to open browser IndexedDB storage.'));
      };
    } catch (err) {
      dbPromise = null;
      reject(err instanceof Error ? err : new Error('Failed to initialize IndexedDB.'));
    }
  });

  return dbPromise;
}

export async function idbGetRecord<T>(key: string): Promise<T | undefined> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RECORDS, 'readonly');
    const store = tx.objectStore(STORE_RECORDS);
    const req = store.get(key);
    req.onsuccess = () => resolve(req.result as T | undefined);
    req.onerror = () => reject(req.error ?? new Error(`Failed to read record "${key}".`));
  });
}

export async function idbSetRecord<T>(key: string, value: T): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_RECORDS, 'readwrite');
    const store = tx.objectStore(STORE_RECORDS);
    store.put(value, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(normalizeStorageError(tx.error));
    tx.onabort = () => reject(normalizeStorageError(tx.error));
  });
}

export async function idbClearAllRecords(): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction([STORE_RECORDS, STORE_MEDIA], 'readwrite');
    tx.objectStore(STORE_RECORDS).clear();
    tx.objectStore(STORE_MEDIA).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(normalizeStorageError(tx.error));
    tx.onabort = () => reject(normalizeStorageError(tx.error));
  });
}

export async function idbPutMedia(record: StoredMediaRecord): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readwrite');
    const store = tx.objectStore(STORE_MEDIA);
    store.put(record);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(normalizeStorageError(tx.error));
    tx.onabort = () => reject(normalizeStorageError(tx.error));
  });
}

export async function idbGetMedia(id: string): Promise<StoredMediaRecord | undefined> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readonly');
    const store = tx.objectStore(STORE_MEDIA);
    const req = store.get(id);
    req.onsuccess = () => resolve(req.result as StoredMediaRecord | undefined);
    req.onerror = () => reject(req.error ?? new Error(`Failed to load image "${id}".`));
  });
}

export async function idbGetAllMedia(): Promise<StoredMediaRecord[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readonly');
    const store = tx.objectStore(STORE_MEDIA);
    const req = store.getAll();
    req.onsuccess = () => resolve((req.result as StoredMediaRecord[]) ?? []);
    req.onerror = () => reject(req.error ?? new Error('Failed to load stored media items.'));
  });
}

export async function idbDeleteMedia(id: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readwrite');
    tx.objectStore(STORE_MEDIA).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(normalizeStorageError(tx.error));
  });
}

export async function idbClearMedia(): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_MEDIA, 'readwrite');
    tx.objectStore(STORE_MEDIA).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(normalizeStorageError(tx.error));
  });
}

export interface StorageUsageEstimate {
  usageBytes?: number;
  quotaBytes?: number;
  percentUsed?: number;
}

export async function getBrowserStorageEstimate(): Promise<StorageUsageEstimate> {
  if (typeof navigator === 'undefined' || !navigator.storage?.estimate) {
    return {};
  }
  try {
    const est = await navigator.storage.estimate();
    const usage = est.usage ?? undefined;
    const quota = est.quota ?? undefined;
    const percentUsed =
      typeof usage === 'number' && typeof quota === 'number' && quota > 0
        ? Math.min(100, Math.round((usage / quota) * 1000) / 10)
        : undefined;
    return {usageBytes: usage, quotaBytes: quota, percentUsed};
  } catch {
    return {};
  }
}

export function normalizeStorageError(err: DOMException | Error | null | undefined): Error {
  if (!err) {
    return new Error('Browser storage operation could not be completed.');
  }
  if (err.name === 'QuotaExceededError' || err.message?.toLowerCase().includes('quota')) {
    return new Error(
      'Browser storage quota exceeded. Try removing large uploaded images, compressing photos before upload, or exporting a backup and clearing older local items.'
    );
  }
  return err instanceof Error ? err : new Error(String(err));
}
