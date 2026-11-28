import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  ContactSocialLinkItem,
  EventCategoryItem,
  GalleryAlbum,
  ManagedGalleryImage,
  ManagedTempleEvent,
  SiteDataSnapshot,
  SiteExportBundle,
  TempleInfoData,
  WebsiteSettingsData,
} from '../types/cms';
import {createSeedSiteData} from '../storage/seedData';
import {
  buildSiteExportBundle,
  fetchStorageEstimate,
  loadAllMediaBlobs,
  loadAllSiteData,
  persistSiteSnapshot,
  removeMediaBlob,
  resetAllSiteDataToSeed,
  restoreFromValidatedBundle,
  saveUploadedImageBlob,
  slugifyTitle,
} from '../storage/siteStore';
import type {StorageUsageEstimate} from '../storage/indexedDb';

export interface ResolvedGalleryImage extends ManagedGalleryImage {
  resolvedUrl: string;
}

export interface ResolvedTempleEvent extends ManagedTempleEvent {
  resolvedImageUrl?: string;
}

interface SiteDataContextValue {
  isReady: boolean;
  storageMode: 'indexeddb' | 'memory-fallback';
  storageWarning: string | null;
  storageEstimate: StorageUsageEstimate;
  snapshot: SiteDataSnapshot;
  events: ResolvedTempleEvent[];
  eventCategories: EventCategoryItem[];
  galleryAlbums: GalleryAlbum[];
  galleryImages: ResolvedGalleryImage[];
  templeInfo: TempleInfoData;
  contactSocialLinks: ContactSocialLinkItem[];
  websiteSettings: WebsiteSettingsData;
  getEventBySlug: (slug: string | undefined) => ResolvedTempleEvent | undefined;
  refreshStorageEstimate: () => Promise<void>;

  // Event & Category CRUD
  saveEvent: (event: Omit<ManagedTempleEvent, 'id' | 'updatedAt'> & {id?: string}) => Promise<ManagedTempleEvent>;
  deleteEvent: (eventId: string) => Promise<void>;
  saveEventCategory: (category: EventCategoryItem) => Promise<void>;
  deleteEventCategory: (categoryId: string, reassignToCategoryId?: string) => Promise<void>;

  // Gallery Album & Photo CRUD
  saveAlbum: (album: Omit<GalleryAlbum, 'id' | 'createdAt' | 'updatedAt'> & {id?: string}) => Promise<GalleryAlbum>;
  deleteAlbum: (albumId: string) => Promise<void>;
  uploadImageFile: (file: File) => Promise<{mediaId: string; objectUrl: string; size: number}>;
  addGalleryImages: (items: Omit<ManagedGalleryImage, 'createdAt'>[]) => Promise<void>;
  updateGalleryImage: (image: ManagedGalleryImage) => Promise<void>;
  deleteGalleryImage: (imageId: string) => Promise<void>;
  reorderGalleryImages: (orderedIds: string[]) => Promise<void>;
  setAlbumCoverImage: (albumId: string, imageId: string) => Promise<void>;

  // Temple Info, Contact/Social, Settings
  updateTempleInfo: (next: TempleInfoData) => Promise<void>;
  updateContactSocialLinks: (links: ContactSocialLinkItem[]) => Promise<void>;
  updateWebsiteSettings: (next: WebsiteSettingsData) => Promise<void>;

  // Backup, Import & Reset
  createExportBundle: (includeMediaBlobs: boolean) => Promise<SiteExportBundle>;
  importValidatedBundle: (bundle: SiteExportBundle) => Promise<void>;
  resetAllData: () => Promise<void>;
}

const SiteDataContext = createContext<SiteDataContextValue | undefined>(undefined);

export function SiteDataProvider({children}: {children: React.ReactNode}) {
  const [snapshot, setSnapshot] = useState<SiteDataSnapshot>(() => createSeedSiteData());
  const [isReady, setIsReady] = useState(false);
  const [storageMode, setStorageMode] = useState<'indexeddb' | 'memory-fallback'>('indexeddb');
  const [storageWarning, setStorageWarning] = useState<string | null>(null);
  const [storageEstimate, setStorageEstimate] = useState<StorageUsageEstimate>({});
  const [mediaUrls, setMediaUrls] = useState<Record<string, string>>({});

  // Track created object URLs for deterministic cleanup
  const mediaUrlsRef = useRef<Record<string, string>>({});
  const snapshotRef = useRef<SiteDataSnapshot>(snapshot);
  snapshotRef.current = snapshot;

  const revokeAllObjectUrls = useCallback(() => {
    Object.values(mediaUrlsRef.current).forEach((url) => {
      try {
        URL.revokeObjectURL(url);
      } catch {
        // Ignore already-revoked URLs
      }
    });
    mediaUrlsRef.current = {};
  }, []);

  const refreshStorageEstimate = useCallback(async () => {
    const est = await fetchStorageEstimate();
    setStorageEstimate(est);
  }, []);

  useEffect(() => {
    let active = true;

    async function hydrate() {
      const [{snapshot: loaded, storageMode: mode, warning}, blobs] = await Promise.all([
        loadAllSiteData(),
        loadAllMediaBlobs(),
      ]);

      if (!active) return;

      const nextUrls: Record<string, string> = {};
      for (const record of blobs) {
        nextUrls[record.id] = URL.createObjectURL(record.blob);
      }

      revokeAllObjectUrls();
      mediaUrlsRef.current = nextUrls;
      setMediaUrls(nextUrls);
      setSnapshot(loaded);
      setStorageMode(mode);
      setStorageWarning(warning ?? null);
      setIsReady(true);

      const est = await fetchStorageEstimate();
      if (active) setStorageEstimate(est);
    }

    hydrate();

    return () => {
      active = false;
      revokeAllObjectUrls();
    };
  }, [revokeAllObjectUrls]);

  const commitSnapshot = useCallback(
    async (updater: (prev: SiteDataSnapshot) => SiteDataSnapshot): Promise<SiteDataSnapshot> => {
      const next = updater(snapshotRef.current);
      await persistSiteSnapshot(next);
      snapshotRef.current = next;
      setSnapshot(next);
      await refreshStorageEstimate();
      return next;
    },
    [refreshStorageEstimate]
  );

  // ---- Events & Categories ----
  const saveEvent = useCallback(
    async (
      input: Omit<ManagedTempleEvent, 'id' | 'updatedAt'> & {id?: string}
    ): Promise<ManagedTempleEvent> => {
      const now = new Date().toISOString();
      const id = input.id || `evt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;

      const existingOthers = snapshotRef.current.events.filter((e) => e.id !== id);
      const baseSlug = slugifyTitle(input.slug || input.title);
      let uniqueSlug = baseSlug;
      let counter = 2;
      while (existingOthers.some((e) => e.slug === uniqueSlug)) {
        uniqueSlug = `${baseSlug}-${counter++}`;
      }

      const matchedCat = snapshotRef.current.eventCategories.find(
        (c) => c.id === input.categoryId
      );

      const saved: ManagedTempleEvent = {
        ...input,
        id,
        slug: uniqueSlug,
        category: matchedCat?.name ?? input.category,
        updatedAt: now,
      };

      await commitSnapshot((prev) => {
        const exists = prev.events.some((e) => e.id === id);
        return {
          ...prev,
          events: exists
            ? prev.events.map((e) => (e.id === id ? saved : e))
            : [saved, ...prev.events],
        };
      });

      return saved;
    },
    [commitSnapshot]
  );

  const deleteEvent = useCallback(
    async (eventId: string) => {
      const target = snapshotRef.current.events.find((e) => e.id === eventId);
      await commitSnapshot((prev) => ({
        ...prev,
        events: prev.events.filter((e) => e.id !== eventId),
      }));
      if (target?.imageMediaId) {
        const stillUsed = snapshotRef.current.galleryImages.some(
          (img) => img.mediaId === target.imageMediaId
        );
        if (!stillUsed) {
          await removeMediaBlob(target.imageMediaId);
          const url = mediaUrlsRef.current[target.imageMediaId];
          if (url) {
            URL.revokeObjectURL(url);
            const nextMap = {...mediaUrlsRef.current};
            delete nextMap[target.imageMediaId];
            mediaUrlsRef.current = nextMap;
            setMediaUrls(nextMap);
          }
        }
      }
    },
    [commitSnapshot]
  );

  const saveEventCategory = useCallback(
    async (category: EventCategoryItem) => {
      await commitSnapshot((prev) => {
        const exists = prev.eventCategories.some((c) => c.id === category.id);
        const nextCategories = exists
          ? prev.eventCategories.map((c) => (c.id === category.id ? category : c))
          : [...prev.eventCategories, category];
        // Synchronize denormalized category names on events
        const nextEvents = prev.events.map((e) =>
          e.categoryId === category.id ? {...e, category: category.name} : e
        );
        return {
          ...prev,
          eventCategories: nextCategories,
          events: nextEvents,
        };
      });
    },
    [commitSnapshot]
  );

  const deleteEventCategory = useCallback(
    async (categoryId: string, reassignToCategoryId?: string) => {
      await commitSnapshot((prev) => {
        const remaining = prev.eventCategories.filter((c) => c.id !== categoryId);
        if (remaining.length === 0) return prev;
        const fallback =
          remaining.find((c) => c.id === reassignToCategoryId) ??
          remaining.find((c) => c.id === 'cat-other') ??
          remaining[0];
        const nextEvents = prev.events.map((e) =>
          e.categoryId === categoryId
            ? {...e, categoryId: fallback.id, category: fallback.name}
            : e
        );
        return {
          ...prev,
          eventCategories: remaining,
          events: nextEvents,
        };
      });
    },
    [commitSnapshot]
  );

  // ---- Gallery Albums & Images ----
  const saveAlbum = useCallback(
    async (
      input: Omit<GalleryAlbum, 'id' | 'createdAt' | 'updatedAt'> & {id?: string}
    ): Promise<GalleryAlbum> => {
      const now = new Date().toISOString();
      const existing = input.id
        ? snapshotRef.current.galleryAlbums.find((a) => a.id === input.id)
        : undefined;
      const saved: GalleryAlbum = {
        ...input,
        id: existing?.id ?? input.id ?? `alb-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        createdAt: existing?.createdAt ?? now,
        updatedAt: now,
      };
      await commitSnapshot((prev) => ({
        ...prev,
        galleryAlbums: existing
          ? prev.galleryAlbums.map((a) => (a.id === saved.id ? saved : a))
          : [...prev.galleryAlbums, saved],
      }));
      return saved;
    },
    [commitSnapshot]
  );

  const deleteAlbum = useCallback(
    async (albumId: string) => {
      const imagesInAlbum = snapshotRef.current.galleryImages.filter((i) => i.albumId === albumId);
      await commitSnapshot((prev) => ({
        ...prev,
        galleryAlbums: prev.galleryAlbums.filter((a) => a.id !== albumId),
        galleryImages: prev.galleryImages.filter((i) => i.albumId !== albumId),
      }));

      for (const img of imagesInAlbum) {
        if (img.mediaId) {
          await removeMediaBlob(img.mediaId);
          const url = mediaUrlsRef.current[img.mediaId];
          if (url) {
            URL.revokeObjectURL(url);
            const nextMap = {...mediaUrlsRef.current};
            delete nextMap[img.mediaId];
            mediaUrlsRef.current = nextMap;
            setMediaUrls(nextMap);
          }
        }
      }
      await refreshStorageEstimate();
    },
    [commitSnapshot, refreshStorageEstimate]
  );

  const uploadImageFile = useCallback(
    async (file: File): Promise<{mediaId: string; objectUrl: string; size: number}> => {
      const record = await saveUploadedImageBlob(file);
      const objectUrl = URL.createObjectURL(record.blob);
      const nextMap = {...mediaUrlsRef.current, [record.id]: objectUrl};
      mediaUrlsRef.current = nextMap;
      setMediaUrls(nextMap);
      await refreshStorageEstimate();
      return {mediaId: record.id, objectUrl, size: record.size};
    },
    [refreshStorageEstimate]
  );

  const addGalleryImages = useCallback(
    async (items: Omit<ManagedGalleryImage, 'createdAt'>[]) => {
      const now = new Date().toISOString();
      const newRecords: ManagedGalleryImage[] = items.map((item) => ({
        ...item,
        createdAt: now,
      }));
      await commitSnapshot((prev) => {
        const nextImages = [...prev.galleryImages, ...newRecords];
        // If an album had no cover image yet, set the first newly added image as cover
        const nextAlbums = prev.galleryAlbums.map((alb) => {
          if (alb.coverImageId) return alb;
          const firstForAlbum = newRecords.find((r) => r.albumId === alb.id);
          return firstForAlbum ? {...alb, coverImageId: firstForAlbum.id, updatedAt: now} : alb;
        });
        return {
          ...prev,
          galleryAlbums: nextAlbums,
          galleryImages: nextImages,
        };
      });
    },
    [commitSnapshot]
  );

  const updateGalleryImage = useCallback(
    async (image: ManagedGalleryImage) => {
      await commitSnapshot((prev) => ({
        ...prev,
        galleryImages: prev.galleryImages.map((img) => (img.id === image.id ? image : img)),
      }));
    },
    [commitSnapshot]
  );

  const deleteGalleryImage = useCallback(
    async (imageId: string) => {
      const target = snapshotRef.current.galleryImages.find((i) => i.id === imageId);
      await commitSnapshot((prev) => {
        const remainingImages = prev.galleryImages.filter((i) => i.id !== imageId);
        const nextAlbums = prev.galleryAlbums.map((alb) => {
          if (alb.coverImageId !== imageId) return alb;
          const replacement = remainingImages.find((i) => i.albumId === alb.id);
          return {...alb, coverImageId: replacement?.id};
        });
        return {
          ...prev,
          galleryAlbums: nextAlbums,
          galleryImages: remainingImages,
        };
      });

      if (target?.mediaId) {
        await removeMediaBlob(target.mediaId);
        const url = mediaUrlsRef.current[target.mediaId];
        if (url) {
          URL.revokeObjectURL(url);
          const nextMap = {...mediaUrlsRef.current};
          delete nextMap[target.mediaId];
          mediaUrlsRef.current = nextMap;
          setMediaUrls(nextMap);
        }
        await refreshStorageEstimate();
      }
    },
    [commitSnapshot, refreshStorageEstimate]
  );

  const reorderGalleryImages = useCallback(
    async (orderedIds: string[]) => {
      const rank = new Map(orderedIds.map((id, idx) => [id, idx]));
      await commitSnapshot((prev) => ({
        ...prev,
        galleryImages: prev.galleryImages
          .map((img) => ({
            ...img,
            order: rank.has(img.id) ? (rank.get(img.id) as number) : img.order + orderedIds.length,
          }))
          .sort((a, b) => a.order - b.order),
      }));
    },
    [commitSnapshot]
  );

  const setAlbumCoverImage = useCallback(
    async (albumId: string, imageId: string) => {
      const now = new Date().toISOString();
      await commitSnapshot((prev) => ({
        ...prev,
        galleryAlbums: prev.galleryAlbums.map((alb) =>
          alb.id === albumId ? {...alb, coverImageId: imageId, updatedAt: now} : alb
        ),
      }));
    },
    [commitSnapshot]
  );

  // ---- Temple Info, Contact/Social, Settings ----
  const updateTempleInfo = useCallback(
    async (next: TempleInfoData) => {
      await commitSnapshot((prev) => ({
        ...prev,
        templeInfo: {...next, updatedAt: new Date().toISOString()},
      }));
    },
    [commitSnapshot]
  );

  const updateContactSocialLinks = useCallback(
    async (links: ContactSocialLinkItem[]) => {
      const normalized = links.map((l, idx) => ({...l, order: idx}));
      await commitSnapshot((prev) => ({
        ...prev,
        contactSocialLinks: normalized,
      }));
    },
    [commitSnapshot]
  );

  const updateWebsiteSettings = useCallback(
    async (next: WebsiteSettingsData) => {
      await commitSnapshot((prev) => ({
        ...prev,
        websiteSettings: {...next, updatedAt: new Date().toISOString()},
      }));
    },
    [commitSnapshot]
  );

  // ---- Backup, Import & Reset ----
  const createExportBundle = useCallback(async (includeMediaBlobs: boolean) => {
    return buildSiteExportBundle(snapshotRef.current, includeMediaBlobs);
  }, []);

  const importValidatedBundle = useCallback(
    async (bundle: SiteExportBundle) => {
      const {snapshot: restoredSnapshot, restoredMedia} = await restoreFromValidatedBundle(bundle);
      revokeAllObjectUrls();
      const nextUrls: Record<string, string> = {};
      for (const rec of restoredMedia) {
        nextUrls[rec.id] = URL.createObjectURL(rec.blob);
      }
      mediaUrlsRef.current = nextUrls;
      setMediaUrls(nextUrls);
      snapshotRef.current = restoredSnapshot;
      setSnapshot(restoredSnapshot);
      await refreshStorageEstimate();
    },
    [refreshStorageEstimate, revokeAllObjectUrls]
  );

  const resetAllData = useCallback(async () => {
    const seed = await resetAllSiteDataToSeed();
    revokeAllObjectUrls();
    setMediaUrls({});
    snapshotRef.current = seed;
    setSnapshot(seed);
    await refreshStorageEstimate();
  }, [refreshStorageEstimate, revokeAllObjectUrls]);

  // ---- Resolved Derived Collections ----
  const resolvedEvents = useMemo<ResolvedTempleEvent[]>(() => {
    return snapshot.events.map((evt) => ({
      ...evt,
      resolvedImageUrl: evt.imageMediaId ? mediaUrls[evt.imageMediaId] || evt.imageUrl : evt.imageUrl,
      imageUrl: evt.imageMediaId ? mediaUrls[evt.imageMediaId] || evt.imageUrl : evt.imageUrl,
    }));
  }, [snapshot.events, mediaUrls]);

  const resolvedGalleryImages = useMemo<ResolvedGalleryImage[]>(() => {
    return [...snapshot.galleryImages]
      .sort((a, b) => a.order - b.order)
      .map((img) => {
        const resolvedUrl = img.mediaId ? mediaUrls[img.mediaId] || img.imageUrl || '' : img.imageUrl || '';
        return {
          ...img,
          resolvedUrl,
          imageUrl: resolvedUrl,
          thumbnailUrl: resolvedUrl,
        };
      });
  }, [snapshot.galleryImages, mediaUrls]);

  const sortedAlbums = useMemo(
    () => [...snapshot.galleryAlbums].sort((a, b) => a.order - b.order),
    [snapshot.galleryAlbums]
  );

  const sortedLinks = useMemo(
    () => [...snapshot.contactSocialLinks].sort((a, b) => a.order - b.order),
    [snapshot.contactSocialLinks]
  );

  const getEventBySlug = useCallback(
    (slug: string | undefined) => {
      if (!slug) return undefined;
      return resolvedEvents.find((e) => e.slug === slug || e.id === slug);
    },
    [resolvedEvents]
  );

  const value = useMemo<SiteDataContextValue>(
    () => ({
      isReady,
      storageMode,
      storageWarning,
      storageEstimate,
      snapshot,
      events: resolvedEvents,
      eventCategories: snapshot.eventCategories,
      galleryAlbums: sortedAlbums,
      galleryImages: resolvedGalleryImages,
      templeInfo: snapshot.templeInfo,
      contactSocialLinks: sortedLinks,
      websiteSettings: snapshot.websiteSettings,
      getEventBySlug,
      refreshStorageEstimate,
      saveEvent,
      deleteEvent,
      saveEventCategory,
      deleteEventCategory,
      saveAlbum,
      deleteAlbum,
      uploadImageFile,
      addGalleryImages,
      updateGalleryImage,
      deleteGalleryImage,
      reorderGalleryImages,
      setAlbumCoverImage,
      updateTempleInfo,
      updateContactSocialLinks,
      updateWebsiteSettings,
      createExportBundle,
      importValidatedBundle,
      resetAllData,
    }),
    [
      isReady,
      storageMode,
      storageWarning,
      storageEstimate,
      snapshot,
      resolvedEvents,
      sortedAlbums,
      resolvedGalleryImages,
      sortedLinks,
      getEventBySlug,
      refreshStorageEstimate,
      saveEvent,
      deleteEvent,
      saveEventCategory,
      deleteEventCategory,
      saveAlbum,
      deleteAlbum,
      uploadImageFile,
      addGalleryImages,
      updateGalleryImage,
      deleteGalleryImage,
      reorderGalleryImages,
      setAlbumCoverImage,
      updateTempleInfo,
      updateContactSocialLinks,
      updateWebsiteSettings,
      createExportBundle,
      importValidatedBundle,
      resetAllData,
    ]
  );

  return <SiteDataContext.Provider value={value}>{children}</SiteDataContext.Provider>;
}

export function useSiteData(): SiteDataContextValue {
  const ctx = useContext(SiteDataContext);
  if (!ctx) {
    throw new Error('useSiteData must be used within SiteDataProvider');
  }
  return ctx;
}
