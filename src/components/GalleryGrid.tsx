import {Maximize2} from 'lucide-react';
import {ResilientImage} from './ResilientImage';

export interface GalleryDisplayItem {
  id: string;
  imageUrl?: string;
  thumbnailUrl?: string;
  resolvedUrl?: string;
  alt: string;
  title: string;
  caption: string;
  category: string;
  source: string;
  isIllustrativePlaceholder?: boolean;
}

interface GalleryGridProps {
  images: GalleryDisplayItem[];
  onSelectImage: (index: number, triggerEl: HTMLElement) => void;
  variant?: 'full' | 'preview';
  desktopColumns?: 3 | 4;
  showCaptions?: boolean;
}

export function GalleryGrid({
  images,
  onSelectImage,
  variant = 'full',
  desktopColumns = 4,
  showCaptions = true,
}: GalleryGridProps) {
  if (images.length === 0) {
    return (
      <div className="py-16 px-6 text-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] rounded-sm">
        <p className="font-serif text-2xl text-[var(--text-primary)]">
          No photographs match this filter
        </p>
        <p className="mt-2 text-sm text-[var(--text-secondary)]">
          Try selecting another album or category, or clearing your search query to view the full
          collection.
        </p>
      </div>
    );
  }

  if (variant === 'preview') {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {images.map((item, idx) => {
          const src = item.resolvedUrl || item.thumbnailUrl || item.imageUrl || '';
          return (
            <figure
              key={item.id}
              className="surface-card rounded-sm overflow-hidden flex flex-col"
            >
              <button
                type="button"
                onClick={(e) => onSelectImage(idx, e.currentTarget)}
                aria-label={`Open full-screen view of ${item.title}`}
                className="group relative block w-full aspect-[4/3] overflow-hidden bg-[var(--bg-elevated)] text-left focus-visible:outline-none cursor-pointer"
              >
                <ResilientImage
                  src={src}
                  alt={item.alt}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-200" />
                <div className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] tracking-wider uppercase text-[#E3C484]">
                      {item.category}
                    </p>
                    <p className="font-serif text-lg font-medium text-[#F5F0E6] mt-0.5 truncate">
                      {item.title}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-black/45 text-[#F5F0E6] border border-white/20 opacity-85 group-hover:opacity-100 group-hover:border-[#D5B16A] transition-all shrink-0"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </span>
                </div>
              </button>
            </figure>
          );
        })}
      </div>
    );
  }

  const gridClass =
    desktopColumns === 3
      ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5'
      : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5';

  return (
    <div className={gridClass}>
      {images.map((item, idx) => {
        const src = item.resolvedUrl || item.thumbnailUrl || item.imageUrl || '';
        return (
          <figure
            key={item.id}
            className="surface-card rounded-sm overflow-hidden flex flex-col h-full"
          >
            <button
              type="button"
              onClick={(e) => onSelectImage(idx, e.currentTarget)}
              aria-label={`View ${item.title} in full-screen gallery`}
              className="group relative block w-full aspect-[4/3] overflow-hidden bg-[var(--bg-elevated)] text-left cursor-pointer focus-visible:outline-none shrink-0"
            >
              <ResilientImage
                src={src}
                alt={item.alt}
                fallbackTitle={item.title}
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end justify-end p-3.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-sm bg-black/75 text-[#F5F0E6] text-xs font-medium border border-white/20">
                  <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>View Full Screen</span>
                </span>
              </div>
            </button>

            {showCaptions && (
              <figcaption className="px-4 py-3.5 border-t border-[var(--border-subtle)] flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                  <span className="text-[var(--accent-gold)] font-medium">{item.category}</span>
                  {item.isIllustrativePlaceholder && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>Illustrative</span>
                    </>
                  )}
                </div>
                <h3 className="font-serif text-lg sm:text-xl font-medium text-[var(--text-primary)] mt-1 leading-snug">
                  {item.title}
                </h3>
                {item.caption && (
                  <p className="text-xs leading-relaxed text-[var(--text-secondary)] mt-1.5 line-clamp-3">
                    {item.caption}
                  </p>
                )}
              </figcaption>
            )}
          </figure>
        );
      })}
    </div>
  );
}
