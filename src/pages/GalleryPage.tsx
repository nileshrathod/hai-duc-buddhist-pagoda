import {useMemo, useRef, useState} from 'react';
import {FolderOpen, Info, Search, X} from 'lucide-react';
import {PageLayout} from '../components/PageLayout';
import {GalleryGrid} from '../components/GalleryGrid';
import {FullscreenGalleryViewer} from '../components/FullscreenGalleryViewer';
import {useSiteData} from '../context/SiteDataContext';
import {UNCONFIRMED_PLACEHOLDERS} from '../data/siteConfig';

export function GalleryPage() {
  const {galleryAlbums, galleryImages, websiteSettings} = useSiteData();
  const [selectedAlbumId, setSelectedAlbumId] = useState<string>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const triggerElRef = useRef<HTMLElement | null>(null);

  const availableCategories = useMemo(() => {
    const set = new Set<string>();
    galleryImages.forEach((img) => {
      if (img.category) set.add(img.category);
    });
    return ['All', ...Array.from(set)];
  }, [galleryImages]);

  const activeAlbum = useMemo(
    () => galleryAlbums.find((alb) => alb.id === selectedAlbumId),
    [galleryAlbums, selectedAlbumId]
  );

  const filteredImages = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return galleryImages.filter((img) => {
      if (selectedAlbumId !== 'all' && img.albumId !== selectedAlbumId) return false;
      if (selectedCategory !== 'All' && img.category !== selectedCategory) return false;
      if (!q) return true;
      return `${img.title} ${img.caption} ${img.category} ${img.alt}`
        .toLowerCase()
        .includes(q);
    });
  }, [galleryImages, selectedAlbumId, selectedCategory, searchQuery]);

  const handleSelectImage = (index: number, triggerEl: HTMLElement) => {
    triggerElRef.current = triggerEl;
    setActiveIndex(index);
  };

  const hasIllustrative = galleryImages.some((i) => i.isIllustrativePlaceholder);

  return (
    <PageLayout
      title="Gallery"
      description="Explore an immersive full-screen gallery showcasing temple architecture, Buddha statues, lotus gardens, ceremonies, and community albums."
      breadcrumbs={[{label: 'Gallery'}]}
    >
      {/* Compact editorial gallery header */}
      <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-10 sm:py-14">
        <div className="w-full px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="max-w-3xl space-y-2.5">
            <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
              Full-Screen Photographic Gallery
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.1] text-[var(--text-primary)]">
              Temple Architecture, Sanctuaries &amp; Stillness
            </h1>
            <p className="text-sm sm:text-base text-[var(--text-secondary)] leading-relaxed">
              Click any photograph to enter the full-screen viewer with keyboard arrow keys and
              touch swipe navigation.
            </p>
          </div>

          {/* Album Selector */}
          {websiteSettings.galleryShowAlbumTabs && galleryAlbums.length > 0 && (
            <div className="space-y-2.5 pt-1">
              <p className="text-xs uppercase tracking-wider font-medium text-[var(--text-tertiary)] flex items-center gap-1.5">
                <FolderOpen className="w-3.5 h-3.5 text-[var(--accent-gold)]" aria-hidden="true" />
                <span>Albums</span>
              </p>
              <div
                role="group"
                aria-label="Filter gallery by album"
                className="flex flex-wrap items-center gap-2"
              >
                <button
                  type="button"
                  aria-pressed={selectedAlbumId === 'all'}
                  onClick={() => {
                    setSelectedAlbumId('all');
                    setActiveIndex(null);
                  }}
                  className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                    selectedAlbumId === 'all'
                      ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-white'
                      : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  All Albums ({galleryImages.length})
                </button>
                {galleryAlbums.map((album) => {
                  const count = galleryImages.filter((i) => i.albumId === album.id).length;
                  const active = selectedAlbumId === album.id;
                  return (
                    <button
                      key={album.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => {
                        setSelectedAlbumId(album.id);
                        setSelectedCategory('All');
                        setActiveIndex(null);
                      }}
                      className={`min-h-[38px] px-3.5 py-1.5 text-xs sm:text-sm font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[var(--accent-gold)] bg-[var(--accent-gold)] text-white'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      {album.title} ({count})
                    </button>
                  );
                })}
              </div>
              {activeAlbum && activeAlbum.description && (
                <p className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-3xl pt-1">
                  {activeAlbum.description}
                </p>
              )}
            </div>
          )}

          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 pt-2 border-t border-[var(--border-subtle)]">
            {/* Category Filter Bar */}
            <div
              role="group"
              aria-label="Filter gallery by category"
              className="flex flex-wrap items-center gap-1.5"
            >
              {availableCategories.map((cat) => {
                const isActive = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setActiveIndex(null);
                    }}
                    className={`min-h-[36px] px-3 py-1.5 text-xs font-medium rounded-md border transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            {/* Search & Count */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="relative w-full sm:w-64">
                <Search
                  className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  aria-label="Search gallery images"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setActiveIndex(null);
                  }}
                  placeholder="Search gallery…"
                  className="w-full min-h-[38px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] pl-9 pr-8 py-1.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-gold)]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear gallery search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>

              <span className="text-xs text-[var(--text-tertiary)] tabular-nums whitespace-nowrap">
                Showing {filteredImages.length} of {galleryImages.length} photographs
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Full-viewport-width uniform 4:3 gallery grid */}
      <section className="w-full px-3 sm:px-5 lg:px-6 py-8 sm:py-10 bg-[var(--bg-page)]">
        <GalleryGrid
          images={filteredImages}
          onSelectImage={handleSelectImage}
          variant="full"
          desktopColumns={websiteSettings.galleryDesktopColumns}
          showCaptions={websiteSettings.galleryShowCaptions}
        />

        {hasIllustrative && (
          <div className="mt-10 mx-auto max-w-4xl rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 sm:p-5 flex items-start gap-3 text-xs leading-relaxed text-[var(--text-secondary)]">
            <Info
              className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-gold)]"
              aria-hidden="true"
            />
            <p>
              <strong className="font-medium text-[var(--text-primary)]">
                Image Source &amp; Replacement Note:
              </strong>{' '}
              {UNCONFIRMED_PLACEHOLDERS.imageryNotice}
            </p>
          </div>
        )}
      </section>

      <FullscreenGalleryViewer
        images={filteredImages}
        activeIndex={activeIndex}
        onClose={() => setActiveIndex(null)}
        onChangeIndex={setActiveIndex}
        returnFocusTo={triggerElRef.current}
      />
    </PageLayout>
  );
}
