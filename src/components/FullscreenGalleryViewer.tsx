import React, {useCallback, useEffect, useRef} from 'react';
import {ChevronLeft, ChevronRight, X} from 'lucide-react';
import type {GalleryDisplayItem} from './GalleryGrid';
import {ResilientImage} from './ResilientImage';

interface FullscreenGalleryViewerProps {
  images: GalleryDisplayItem[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
  returnFocusTo?: HTMLElement | null;
}

export function FullscreenGalleryViewer({
  images,
  activeIndex,
  onClose,
  onChangeIndex,
  returnFocusTo,
}: FullscreenGalleryViewerProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < images.length;
  const currentImage = isOpen ? images[activeIndex] : null;

  const goPrev = useCallback(() => {
    if (activeIndex === null || images.length <= 1) return;
    onChangeIndex((activeIndex - 1 + images.length) % images.length);
  }, [activeIndex, images.length, onChangeIndex]);

  const goNext = useCallback(() => {
    if (activeIndex === null || images.length <= 1) return;
    onChangeIndex((activeIndex + 1) % images.length);
  }, [activeIndex, images.length, onChangeIndex]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      if (returnFocusTo && typeof returnFocusTo.focus === 'function') {
        returnFocusTo.focus();
      }
    };
  }, [isOpen, onClose, goPrev, goNext, returnFocusTo]);

  if (!isOpen || !currentImage || activeIndex === null) {
    return null;
  }

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length !== 1) return;
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const endX = e.changedTouches[0].clientX;
    const endY = e.changedTouches[0].clientY;
    const deltaX = endX - touchStartX.current;
    const deltaY = endY - touchStartY.current;

    if (Math.abs(deltaX) > 48 && Math.abs(deltaX) > Math.abs(deltaY)) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Full-screen image viewer: ${currentImage.title}`}
      className="fixed inset-0 z-50 flex flex-col bg-[var(--bg-page)]/97 text-[var(--text-primary)] backdrop-blur-md transition-opacity duration-200"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top control bar */}
      <div className="flex items-center justify-between gap-4 px-4 sm:px-6 py-3.5 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/85">
        <div className="flex items-center gap-3 text-xs sm:text-sm text-[var(--text-secondary)] min-w-0">
          <span className="tabular-nums font-medium text-[var(--text-primary)] whitespace-nowrap shrink-0">
            {activeIndex + 1} of {images.length}
          </span>
          <span aria-hidden="true" className="text-[var(--text-tertiary)]">
            ·
          </span>
          <span className="truncate">{currentImage.category}</span>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close full-screen viewer"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] min-w-[44px] px-3 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
        >
          <span className="hidden sm:inline text-xs font-medium">Close</span>
          <X className="w-5 h-5" aria-hidden="true" />
        </button>
      </div>

      {/* Main viewport stage */}
      <div
        className="relative flex-1 flex items-center justify-center px-3 sm:px-14 py-4 overflow-hidden select-none"
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        {images.length > 1 && (
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photograph"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] shadow-md hover:bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-6 h-6" aria-hidden="true" />
          </button>
        )}

        <figure className="flex flex-col items-center justify-center max-h-full max-w-full">
          <ResilientImage
            src={currentImage.resolvedUrl || currentImage.imageUrl || ''}
            alt={currentImage.alt}
            fallbackTitle={currentImage.title}
            loading="eager"
            className="max-h-[70vh] sm:max-h-[76vh] max-w-[92vw] sm:max-w-[84vw] w-auto h-auto object-contain rounded-sm shadow-2xl border border-[var(--border-subtle)]"
          />
        </figure>

        {images.length > 1 && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photograph"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-10 inline-flex items-center justify-center w-11 h-11 sm:w-12 sm:h-12 rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)]/90 text-[var(--text-primary)] shadow-md hover:bg-[var(--bg-surface)] hover:border-[var(--accent-gold)] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-6 h-6" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Caption footer */}
      <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/92 px-4 sm:px-8 py-4">
        <div className="mx-auto max-w-4xl flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div className="space-y-1">
            <h3 className="font-serif text-xl sm:text-2xl font-medium text-[var(--text-primary)]">
              {currentImage.title}
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)] max-w-2xl">
              {currentImage.caption}
            </p>
          </div>
          <div className="text-[11px] text-[var(--text-tertiary)] sm:text-right shrink-0">
            <p>{currentImage.source}</p>
            <p className="mt-0.5 hidden sm:block">Use Left / Right arrows or swipe to navigate · Esc to close</p>
          </div>
        </div>
      </div>
    </div>
  );
}
