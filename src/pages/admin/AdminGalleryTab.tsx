import React, {useEffect, useMemo, useRef, useState} from 'react';
import {
  ArrowDown,
  ArrowUp,
  Check,
  Edit3,
  FolderPlus,
  Image as ImageIcon,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {useSiteData, ResolvedGalleryImage} from '../../context/SiteDataContext';
import {GalleryAlbum, ManagedGalleryImage} from '../../types/cms';
import {validateImageFile} from '../../storage/siteStore';
import {ConfirmDialog} from '../../components/ConfirmDialog';
import {ResilientImage} from '../../components/ResilientImage';

interface AdminGalleryTabProps {
  onNotify: (message: string, tone?: 'success' | 'error') => void;
}

interface PendingUploadItem {
  tempId: string;
  file: File;
  previewUrl: string;
  title: string;
  caption: string;
  alt: string;
  category: string;
  aspect: 'landscape' | 'portrait';
}

export function AdminGalleryTab({onNotify}: AdminGalleryTabProps) {
  const {
    galleryAlbums,
    galleryImages,
    saveAlbum,
    deleteAlbum,
    uploadImageFile,
    addGalleryImages,
    updateGalleryImage,
    deleteGalleryImage,
    reorderGalleryImages,
    setAlbumCoverImage,
  } = useSiteData();

  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('all');
  const [uploadAlbumId, setUploadAlbumId] = useState<string>(galleryAlbums[0]?.id ?? '');

  // Album editor state
  const [albumFormOpen, setAlbumFormOpen] = useState(false);
  const [editingAlbumId, setEditingAlbumId] = useState<string | null>(null);
  const [albumTitle, setAlbumTitle] = useState('');
  const [albumDesc, setAlbumDesc] = useState('');
  const [deleteTargetAlbum, setDeleteTargetAlbum] = useState<GalleryAlbum | null>(null);

  // Multi-image pre-save upload queue
  const [pendingUploads, setPendingUploads] = useState<PendingUploadItem[]>([]);
  const [uploadErrors, setUploadErrors] = useState<string[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isCommittingUploads, setIsCommittingUploads] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Individual photo editor
  const [editingImage, setEditingImage] = useState<ManagedGalleryImage | null>(null);
  const [deleteTargetImage, setDeleteTargetImage] = useState<ResolvedGalleryImage | null>(null);

  useEffect(() => {
    if (!uploadAlbumId && galleryAlbums.length > 0) {
      setUploadAlbumId(galleryAlbums[0].id);
    } else if (uploadAlbumId && !galleryAlbums.some((a) => a.id === uploadAlbumId)) {
      setUploadAlbumId(galleryAlbums[0]?.id ?? '');
    }
  }, [galleryAlbums, uploadAlbumId]);

  // Revoke pending preview URLs on unmount
  const pendingRef = useRef<PendingUploadItem[]>([]);
  pendingRef.current = pendingUploads;
  useEffect(() => {
    return () => {
      pendingRef.current.forEach((item) => URL.revokeObjectURL(item.previewUrl));
    };
  }, []);

  const displayedImages = useMemo(() => {
    if (selectedAlbumId === 'all') return galleryImages;
    return galleryImages.filter((img) => img.albumId === selectedAlbumId);
  }, [galleryImages, selectedAlbumId]);

  const handleQueueFiles = (fileList: FileList | File[]) => {
    const files = Array.from(fileList);
    if (files.length === 0) return;

    const errs: string[] = [];
    const accepted: PendingUploadItem[] = [];

    for (const file of files) {
      const err = validateImageFile(file);
      if (err) {
        errs.push(err);
        continue;
      }
      const cleanBase = file.name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ').trim();
      const title = cleanBase ? cleanBase.charAt(0).toUpperCase() + cleanBase.slice(1) : 'Temple Photo';
      accepted.push({
        tempId: `pending-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: URL.createObjectURL(file),
        title,
        caption: '',
        alt: title,
        category: 'Sanctuary & Grounds',
        aspect: 'landscape',
      });
    }

    setUploadErrors(errs);
    if (accepted.length > 0) {
      setPendingUploads((prev) => [...prev, ...accepted]);
    }
  };

  const removePendingItem = (tempId: string) => {
    setPendingUploads((prev) => {
      const target = prev.find((p) => p.tempId === tempId);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.tempId !== tempId);
    });
  };

  const handleCommitUploads = async () => {
    if (pendingUploads.length === 0) return;
    const targetAlbumId = uploadAlbumId || galleryAlbums[0]?.id;
    if (!targetAlbumId) {
      onNotify('Please create an album first before saving photos.', 'error');
      return;
    }

    setIsCommittingUploads(true);
    setUploadErrors([]);

    const savedRecords: Omit<ManagedGalleryImage, 'createdAt'>[] = [];
    const failedMessages: string[] = [];
    const baseOrder = galleryImages.length;

    for (let i = 0; i < pendingUploads.length; i++) {
      const item = pendingUploads[i];
      try {
        const {mediaId} = await uploadImageFile(item.file);
        savedRecords.push({
          id: `img-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 6)}`,
          albumId: targetAlbumId,
          mediaId,
          title: item.title.trim() || 'Temple Photograph',
          caption: item.caption.trim() || item.title.trim() || 'Uploaded locally in Admin Panel.',
          alt: item.alt.trim() || item.title.trim() || 'Hai Duc Buddhist Pagoda photograph',
          category: item.category.trim() || 'Sanctuary & Grounds',
          aspect: item.aspect,
          order: baseOrder + i,
          source: 'Uploaded locally in browser (IndexedDB)',
          licensingStatus: 'Local demonstration upload',
          isIllustrativePlaceholder: false,
        });
      } catch (err) {
        failedMessages.push(
          err instanceof Error ? err.message : `Could not store "${item.file.name}".`
        );
      }
    }

    try {
      if (savedRecords.length > 0) {
        await addGalleryImages(savedRecords);
        onNotify(
          `Saved ${savedRecords.length} ${savedRecords.length === 1 ? 'photograph' : 'photographs'} to local browser storage (IndexedDB).`
        );
      }
      if (failedMessages.length > 0) {
        setUploadErrors(failedMessages);
        onNotify(failedMessages[0], 'error');
      }
      // Clear successfully uploaded items
      pendingUploads.forEach((p) => URL.revokeObjectURL(p.previewUrl));
      setPendingUploads([]);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save gallery images.';
      setUploadErrors([msg]);
      onNotify(msg, 'error');
    } finally {
      setIsCommittingUploads(false);
    }
  };

  // ---- Album CRUD ----
  const handleSaveAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!albumTitle.trim()) {
      onNotify('Album title is required.', 'error');
      return;
    }
    try {
      const existing = editingAlbumId
        ? galleryAlbums.find((a) => a.id === editingAlbumId)
        : undefined;
      const saved = await saveAlbum({
        id: editingAlbumId ?? undefined,
        title: albumTitle.trim(),
        description: albumDesc.trim(),
        coverImageId: existing?.coverImageId,
        order: existing?.order ?? galleryAlbums.length,
      });
      setUploadAlbumId(saved.id);
      setAlbumFormOpen(false);
      setEditingAlbumId(null);
      setAlbumTitle('');
      setAlbumDesc('');
      onNotify(editingAlbumId ? `Album "${saved.title}" updated.` : `Album "${saved.title}" created.`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to save album.', 'error');
    }
  };

  const confirmDeleteAlbum = async () => {
    if (!deleteTargetAlbum) return;
    try {
      await deleteAlbum(deleteTargetAlbum.id);
      if (selectedAlbumId === deleteTargetAlbum.id) {
        setSelectedAlbumId('all');
      }
      onNotify(`Deleted album "${deleteTargetAlbum.title}" and its photos.`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to delete album.', 'error');
    } finally {
      setDeleteTargetAlbum(null);
    }
  };

  // ---- Reorder & Edit Images ----
  const handleMoveImage = async (imageId: string, direction: -1 | 1) => {
    const ids = galleryImages.map((img) => img.id);
    const idx = ids.indexOf(imageId);
    const targetIdx = idx + direction;
    if (idx < 0 || targetIdx < 0 || targetIdx >= ids.length) return;
    const copy = [...ids];
    [copy[idx], copy[targetIdx]] = [copy[targetIdx], copy[idx]];
    await reorderGalleryImages(copy);
    onNotify('Gallery photo order updated.');
  };

  const handleSaveImageEdits = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingImage) return;
    if (!editingImage.title.trim()) {
      onNotify('Image title is required.', 'error');
      return;
    }
    try {
      await updateGalleryImage({
        ...editingImage,
        title: editingImage.title.trim(),
        caption: editingImage.caption.trim(),
        alt: editingImage.alt.trim() || editingImage.title.trim(),
        category: editingImage.category.trim() || 'Sanctuary & Grounds',
      });
      onNotify(`Updated "${editingImage.title.trim()}".`);
      setEditingImage(null);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to update photo.', 'error');
    }
  };

  const confirmDeleteImage = async () => {
    if (!deleteTargetImage) return;
    try {
      await deleteGalleryImage(deleteTargetImage.id);
      onNotify(`Removed "${deleteTargetImage.title}" from the gallery.`);
      if (editingImage?.id === deleteTargetImage.id) setEditingImage(null);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to delete photo.', 'error');
    } finally {
      setDeleteTargetImage(null);
    }
  };

  const fieldCls =
    'w-full min-h-[40px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-gold)]';

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
            Gallery &amp; Album Management
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
            Temple Photographs &amp; Albums
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Upload photographs from desktop, tablet, or mobile devices into local IndexedDB storage
            and organize them into albums.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            setEditingAlbumId(null);
            setAlbumTitle('');
            setAlbumDesc('');
            setAlbumFormOpen(true);
          }}
          className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
        >
          <FolderPlus className="w-4 h-4" aria-hidden="true" />
          <span>New Album</span>
        </button>
      </div>

      {/* Album Create/Edit Form */}
      {albumFormOpen && (
        <form
          onSubmit={handleSaveAlbum}
          className="surface-card rounded-sm p-6 space-y-4 border-[var(--accent-gold)]/50"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              {editingAlbumId ? 'Edit Album' : 'Create Photo Album'}
            </h2>
            <button
              type="button"
              onClick={() => setAlbumFormOpen(false)}
              aria-label="Close album form"
              className="p-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="alb-title" className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                Album Title *
              </label>
              <input
                id="alb-title"
                type="text"
                value={albumTitle}
                onChange={(e) => setAlbumTitle(e.target.value)}
                placeholder="e.g., Vesak Festival 2027"
                className={fieldCls}
              />
            </div>
            <div>
              <label htmlFor="alb-desc" className="block text-sm font-medium text-[var(--text-primary)] mb-1">
                Description
              </label>
              <input
                id="alb-desc"
                type="text"
                value={albumDesc}
                onChange={(e) => setAlbumDesc(e.target.value)}
                placeholder="Short description of this album"
                className={fieldCls}
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setAlbumFormOpen(false)}
              className="min-h-[40px] px-4 py-2 rounded-md border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[40px] px-5 py-2 rounded-md bg-[var(--accent-gold)] text-white text-xs font-medium hover:bg-[var(--accent-gold-hover)] cursor-pointer"
            >
              {editingAlbumId ? 'Save Album' : 'Create Album'}
            </button>
          </div>
        </form>
      )}

      {/* Albums Overview Row */}
      <div className="space-y-3">
        <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
          Albums ({galleryAlbums.length})
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {galleryAlbums.map((alb) => {
            const albumPhotos = galleryImages.filter((i) => i.albumId === alb.id);
            const cover =
              albumPhotos.find((i) => i.id === alb.coverImageId) ?? albumPhotos[0] ?? null;
            return (
              <div
                key={alb.id}
                className="surface-card rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div className="aspect-[16/9] bg-[var(--bg-elevated)] overflow-hidden border-b border-[var(--border-subtle)]">
                  {cover?.resolvedUrl ? (
                    <ResilientImage
                      src={cover.resolvedUrl}
                      alt={cover.alt}
                      fallbackTitle={alb.title}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-tertiary)] gap-1.5">
                      <ImageIcon className="w-4 h-4" /> Empty Album
                    </div>
                  )}
                </div>
                <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-serif text-xl font-medium text-[var(--text-primary)]">
                        {alb.title}
                      </h3>
                      <span className="text-xs text-[var(--text-tertiary)]">
                        {albumPhotos.length} photos
                      </span>
                    </div>
                    {alb.description && (
                      <p className="text-xs text-[var(--text-secondary)] mt-1 leading-relaxed">
                        {alb.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
                    <button
                      type="button"
                      onClick={() => setSelectedAlbumId(alb.id)}
                      className="text-xs font-medium text-[var(--accent-gold)] hover:underline cursor-pointer"
                    >
                      View Photos
                    </button>
                    <span className="text-[var(--border-strong)]">·</span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingAlbumId(alb.id);
                        setAlbumTitle(alb.title);
                        setAlbumDesc(alb.description);
                        setAlbumFormOpen(true);
                      }}
                      className="text-xs text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                    >
                      Edit
                    </button>
                    {galleryAlbums.length > 1 && (
                      <>
                        <span className="text-[var(--border-strong)]">·</span>
                        <button
                          type="button"
                          onClick={() => setDeleteTargetAlbum(alb)}
                          className="text-xs text-red-700 dark:text-red-400 hover:underline cursor-pointer"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Multi-Image Upload Dropzone */}
      <div className="surface-card rounded-sm p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              Upload Photographs
            </h2>
            <p className="text-xs text-[var(--text-secondary)]">
              Supports JPEG, PNG, WebP, and GIF up to 8 MB per image. Stored locally in IndexedDB.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <label htmlFor="upload-album-select" className="text-xs text-[var(--text-secondary)]">
              Target Album:
            </label>
            <select
              id="upload-album-select"
              value={uploadAlbumId}
              onChange={(e) => setUploadAlbumId(e.target.value)}
              className="min-h-[38px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3 py-1.5 text-xs text-[var(--text-primary)]"
            >
              {galleryAlbums.map((alb) => (
                <option key={alb.id} value={alb.id}>
                  {alb.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={(e) => {
            e.preventDefault();
            setIsDragging(false);
            if (e.dataTransfer.files) handleQueueFiles(e.dataTransfer.files);
          }}
          className={`rounded-sm border-2 border-dashed p-8 text-center transition-colors ${
            isDragging
              ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)]'
              : 'border-[var(--border-strong)] bg-[var(--bg-page)]'
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/jpeg,image/png,image/webp,image/gif"
            onChange={(e) => {
              if (e.target.files) handleQueueFiles(e.target.files);
              e.target.value = '';
            }}
            className="sr-only"
          />
          <Upload className="w-7 h-7 mx-auto text-[var(--accent-gold)] mb-3" aria-hidden="true" />
          <p className="text-sm font-medium text-[var(--text-primary)]">
            Drag &amp; drop photographs here, or choose files from your device
          </p>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            You can select multiple photos at once and review titles, captions, and alt text before
            saving.
          </p>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="mt-4 inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] cursor-pointer"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Select Photographs</span>
          </button>
        </div>

        {uploadErrors.length > 0 && (
          <div
            role="alert"
            className="rounded-sm border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 p-3.5 text-xs text-red-800 dark:text-red-300 space-y-1"
          >
            {uploadErrors.map((err, i) => (
              <p key={i}>{err}</p>
            ))}
          </div>
        )}

        {/* Pre-save Review Queue */}
        {pendingUploads.length > 0 && (
          <div className="space-y-4 pt-3 border-t border-[var(--border-subtle)]">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-medium text-[var(--text-primary)]">
                Ready to Save ({pendingUploads.length}{' '}
                {pendingUploads.length === 1 ? 'photo' : 'photos'}) — Edit details before saving:
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    pendingUploads.forEach((p) => URL.revokeObjectURL(p.previewUrl));
                    setPendingUploads([]);
                  }}
                  className="min-h-[38px] px-3.5 py-1.5 rounded-md border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                >
                  Clear Queue
                </button>
                <button
                  type="button"
                  disabled={isCommittingUploads}
                  onClick={handleCommitUploads}
                  className="inline-flex items-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-md bg-[var(--accent-gold)] text-white text-xs font-medium hover:bg-[var(--accent-gold-hover)] disabled:opacity-60 cursor-pointer"
                >
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {isCommittingUploads
                      ? 'Saving to IndexedDB…'
                      : `Save ${pendingUploads.length} Photo${pendingUploads.length === 1 ? '' : 's'} to Gallery`}
                  </span>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {pendingUploads.map((item) => (
                <div
                  key={item.tempId}
                  className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5 flex gap-3.5 items-start"
                >
                  <img
                    src={item.previewUrl}
                    alt={item.alt || item.title}
                    className="w-24 h-24 rounded-sm object-cover border border-[var(--border-subtle)] shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[var(--text-tertiary)] truncate">
                        {item.file.name} ({(item.file.size / 1024).toFixed(0)} KB)
                      </span>
                      <button
                        type="button"
                        onClick={() => removePendingItem(item.tempId)}
                        aria-label={`Remove ${item.file.name} from queue`}
                        className="p-1 text-[var(--text-tertiary)] hover:text-red-600 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) =>
                        setPendingUploads((prev) =>
                          prev.map((p) =>
                            p.tempId === item.tempId ? {...p, title: e.target.value} : p
                          )
                        )
                      }
                      placeholder="Photo title"
                      aria-label="Photo title"
                      className={fieldCls}
                    />
                    <input
                      type="text"
                      value={item.caption}
                      onChange={(e) =>
                        setPendingUploads((prev) =>
                          prev.map((p) =>
                            p.tempId === item.tempId ? {...p, caption: e.target.value} : p
                          )
                        )
                      }
                      placeholder="Caption (optional)"
                      aria-label="Photo caption"
                      className={fieldCls}
                    />
                    <input
                      type="text"
                      value={item.alt}
                      onChange={(e) =>
                        setPendingUploads((prev) =>
                          prev.map((p) =>
                            p.tempId === item.tempId ? {...p, alt: e.target.value} : p
                          )
                        )
                      }
                      placeholder="Accessible alt text"
                      aria-label="Accessible alt text"
                      className={fieldCls}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Existing Photos List & Editor */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            Manage Photographs ({displayedImages.length})
          </h2>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setSelectedAlbumId('all')}
              className={`min-h-[36px] px-3 py-1 rounded-md border text-xs font-medium cursor-pointer ${
                selectedAlbumId === 'all'
                  ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-white'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
              }`}
            >
              All Albums ({galleryImages.length})
            </button>
            {galleryAlbums.map((alb) => (
              <button
                key={alb.id}
                type="button"
                onClick={() => setSelectedAlbumId(alb.id)}
                className={`min-h-[36px] px-3 py-1 rounded-md border text-xs font-medium cursor-pointer ${
                  selectedAlbumId === alb.id
                    ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-white'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                {alb.title}
              </button>
            ))}
          </div>
        </div>

        {/* Inline Edit Photo Drawer */}
        {editingImage && (
          <form
            onSubmit={handleSaveImageEdits}
            className="surface-card rounded-sm p-5 space-y-4 border-[var(--accent-gold)]/50"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                Edit Photo Details
              </h3>
              <button
                type="button"
                onClick={() => setEditingImage(null)}
                aria-label="Close photo editor"
                className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="ed-img-title" className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  Title *
                </label>
                <input
                  id="ed-img-title"
                  type="text"
                  value={editingImage.title}
                  onChange={(e) =>
                    setEditingImage((p) => (p ? {...p, title: e.target.value} : null))
                  }
                  className={fieldCls}
                />
              </div>
              <div>
                <label htmlFor="ed-img-album" className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  Album
                </label>
                <select
                  id="ed-img-album"
                  value={editingImage.albumId}
                  onChange={(e) =>
                    setEditingImage((p) => (p ? {...p, albumId: e.target.value} : null))
                  }
                  className={fieldCls}
                >
                  {galleryAlbums.map((alb) => (
                    <option key={alb.id} value={alb.id}>
                      {alb.title}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="ed-img-caption" className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  Caption
                </label>
                <input
                  id="ed-img-caption"
                  type="text"
                  value={editingImage.caption}
                  onChange={(e) =>
                    setEditingImage((p) => (p ? {...p, caption: e.target.value} : null))
                  }
                  className={fieldCls}
                />
              </div>
              <div>
                <label htmlFor="ed-img-alt" className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  Alt Text (Accessibility)
                </label>
                <input
                  id="ed-img-alt"
                  type="text"
                  value={editingImage.alt}
                  onChange={(e) =>
                    setEditingImage((p) => (p ? {...p, alt: e.target.value} : null))
                  }
                  className={fieldCls}
                />
              </div>
              <div>
                <label htmlFor="ed-img-cat" className="block text-xs font-medium text-[var(--text-primary)] mb-1">
                  Category Tag
                </label>
                <input
                  id="ed-img-cat"
                  type="text"
                  value={editingImage.category}
                  onChange={(e) =>
                    setEditingImage((p) => (p ? {...p, category: e.target.value} : null))
                  }
                  className={fieldCls}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingImage(null)}
                className="min-h-[38px] px-4 py-1.5 rounded-md border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="min-h-[38px] px-5 py-1.5 rounded-md bg-[var(--accent-gold)] text-white text-xs font-medium hover:bg-[var(--accent-gold-hover)] cursor-pointer"
              >
                Save Photo Details
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {displayedImages.map((img) => {
            const album = galleryAlbums.find((a) => a.id === img.albumId);
            const isCover = album?.coverImageId === img.id;
            const globalIndex = galleryImages.findIndex((g) => g.id === img.id);

            return (
              <div
                key={img.id}
                className="surface-card rounded-sm overflow-hidden flex flex-col justify-between"
              >
                <div className="relative aspect-[4/3] bg-[var(--bg-elevated)] overflow-hidden">
                  <ResilientImage
                    src={img.resolvedUrl}
                    alt={img.alt}
                    fallbackTitle={img.title}
                    className="w-full h-full object-cover"
                  />
                  {isCover && (
                    <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-sm bg-[#161310]/85 text-[#E3C484] text-[11px] font-medium">
                      <Star className="w-3 h-3 fill-current" /> Album Cover
                    </span>
                  )}
                  {img.mediaId && (
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-sm bg-[#161310]/80 text-[#FAF8F2] text-[10px]">
                      Local Upload
                    </span>
                  )}
                </div>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <p className="text-[11px] uppercase tracking-wider text-[var(--accent-gold)] font-medium">
                      {album?.title ?? 'Unassigned'} · {img.category}
                    </p>
                    <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] leading-snug">
                      {img.title}
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)] line-clamp-2">
                      {img.caption}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-[var(--border-subtle)]">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={globalIndex <= 0}
                        onClick={() => handleMoveImage(img.id, -1)}
                        aria-label={`Move ${img.title} earlier`}
                        className="p-1.5 rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={globalIndex >= galleryImages.length - 1}
                        onClick={() => handleMoveImage(img.id, 1)}
                        aria-label={`Move ${img.title} later`}
                        className="p-1.5 rounded border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] disabled:opacity-35 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                      {album && !isCover && (
                        <button
                          type="button"
                          onClick={async () => {
                            await setAlbumCoverImage(album.id, img.id);
                            onNotify(`Set "${img.title}" as cover for "${album.title}".`);
                          }}
                          className="ml-1 px-2 py-1 rounded border border-[var(--border-subtle)] text-[11px] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
                        >
                          Set Cover
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingImage(img)}
                        aria-label={`Edit ${img.title}`}
                        className="p-1.5 rounded border border-[var(--border-strong)] text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setDeleteTargetImage(img)}
                        aria-label={`Delete ${img.title}`}
                        className="p-1.5 rounded border border-red-300 dark:border-red-800/80 text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <ConfirmDialog
        isOpen={Boolean(deleteTargetAlbum)}
        title="Delete Album and Photos?"
        description={`Deleting "${deleteTargetAlbum?.title ?? ''}" will also delete all photographs inside this album from local browser storage.`}
        confirmLabel="Delete Album"
        destructive
        onCancel={() => setDeleteTargetAlbum(null)}
        onConfirm={confirmDeleteAlbum}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTargetImage)}
        title="Delete Photograph?"
        description={`Remove "${deleteTargetImage?.title ?? ''}" from the gallery? Locally uploaded blobs will be freed from browser storage.`}
        confirmLabel="Delete Photo"
        destructive
        onCancel={() => setDeleteTargetImage(null)}
        onConfirm={confirmDeleteImage}
      />
    </div>
  );
}
