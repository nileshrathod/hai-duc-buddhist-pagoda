import {
  ArrowRight,
  Calendar,
  Database,
  Download,
  ExternalLink,
  FolderOpen,
  Image as ImageIcon,
  Info,
  Landmark,
  Share2,
  Sliders,
} from 'lucide-react';
import {Link} from 'react-router-dom';
import {useSiteData} from '../../context/SiteDataContext';
import type {AdminSectionId} from './AdminPage';

interface AdminOverviewTabProps {
  onNavigateTab: (tab: AdminSectionId) => void;
}

function formatBytes(bytes?: number): string {
  if (bytes === undefined || !Number.isFinite(bytes)) return 'Unavailable';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function AdminOverviewTab({onNavigateTab}: AdminOverviewTabProps) {
  const {
    events,
    eventCategories,
    galleryAlbums,
    galleryImages,
    contactSocialLinks,
    websiteSettings,
    storageMode,
    storageEstimate,
    templeInfo,
  } = useSiteData();

  const upcomingCount = events.filter((e) => e.timeframe === 'upcoming').length;
  const uploadedPhotoCount = galleryImages.filter((img) => Boolean(img.mediaId)).length;
  const activeLinksCount = contactSocialLinks.filter((l) => l.enabled).length;

  const stats = [
    {
      label: 'Scheduled Events',
      value: String(events.length),
      sub: `${upcomingCount} upcoming · ${eventCategories.length} categories`,
      icon: Calendar,
      tab: 'events' as AdminSectionId,
    },
    {
      label: 'Gallery Photographs',
      value: String(galleryImages.length),
      sub: `${galleryAlbums.length} albums · ${uploadedPhotoCount} uploaded locally`,
      icon: ImageIcon,
      tab: 'gallery' as AdminSectionId,
    },
    {
      label: 'Active Contact & Social Links',
      value: String(activeLinksCount),
      sub: `${contactSocialLinks.length} total configured entries`,
      icon: Share2,
      tab: 'social' as AdminSectionId,
    },
    {
      label: 'Default Site Theme',
      value:
        websiteSettings.defaultTheme.charAt(0).toUpperCase() +
        websiteSettings.defaultTheme.slice(1),
      sub: websiteSettings.announcementEnabled ? 'Announcement banner active' : 'Announcement hidden',
      icon: Sliders,
      tab: 'settings' as AdminSectionId,
    },
  ];

  const quickActions: Array<{
    title: string;
    desc: string;
    tab: AdminSectionId;
    icon: typeof Calendar;
  }> = [
    {
      title: 'Manage Events & Calendar',
      desc: 'Add, edit, or delete ceremonies, configure categories, set recurring dates, and preview cards.',
      tab: 'events',
      icon: Calendar,
    },
    {
      title: 'Upload & Organize Gallery',
      desc: 'Create photo albums, upload images from your device into IndexedDB, edit captions, and reorder.',
      tab: 'gallery',
      icon: FolderOpen,
    },
    {
      title: 'Edit Temple Information',
      desc: 'Update About Us copy, address, telephone, optional email, visiting hours, and visitor guidance.',
      tab: 'temple',
      icon: Landmark,
    },
    {
      title: 'Backup, Import & Reset',
      desc: 'Export structured JSON or a full backup with uploaded photos, import a saved snapshot, or reset.',
      tab: 'data',
      icon: Download,
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
            Dashboard Overview
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
            {templeInfo.name}
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Manage content locally in this browser for demonstration and client review.
          </p>
        </div>

        <Link
          to="/events"
          className="inline-flex items-center justify-center gap-2 min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] transition-colors whitespace-nowrap"
        >
          <span>Preview Public Calendar</span>
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.label}
              type="button"
              onClick={() => onNavigateTab(item.tab)}
              className="surface-card rounded-sm p-5 text-left hover:border-[var(--accent-gold)] transition-colors cursor-pointer space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs uppercase tracking-wider font-medium text-[var(--text-tertiary)]">
                  {item.label}
                </span>
                <Icon className="w-4 h-4 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
              </div>
              <p className="font-serif text-3xl font-medium text-[var(--text-primary)] tabular-nums">
                {item.value}
              </p>
              <p className="text-xs text-[var(--text-secondary)]">{item.sub}</p>
            </button>
          );
        })}
      </div>

      {/* Local Storage Status Banner */}
      <div className="surface-card rounded-sm p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Database className="w-5 h-5 text-[var(--accent-gold)] shrink-0" aria-hidden="true" />
            <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              Local Browser Storage Status
            </h2>
          </div>
          <span className="inline-flex items-center px-2.5 py-1 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-medium text-[var(--text-primary)]">
            {storageMode === 'indexeddb' ? 'IndexedDB Active' : 'In-Memory Fallback'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs sm:text-sm">
          <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5">
            <p className="text-xs text-[var(--text-tertiary)]">Estimated Browser Usage</p>
            <p className="mt-1 font-medium text-[var(--text-primary)] tabular-nums">
              {formatBytes(storageEstimate.usageBytes)}
              {storageEstimate.quotaBytes
                ? ` / ${formatBytes(storageEstimate.quotaBytes)}`
                : ''}
            </p>
          </div>
          <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5">
            <p className="text-xs text-[var(--text-tertiary)]">Persistence Scope</p>
            <p className="mt-1 font-medium text-[var(--text-primary)]">
              This Browser &amp; Device Only
            </p>
          </div>
          <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-3.5">
            <p className="text-xs text-[var(--text-tertiary)]">Live Public Sync</p>
            <p className="mt-1 font-medium text-[var(--text-primary)]">
              Immediate in Same Browser Tab/Profile
            </p>
          </div>
        </div>

        <div className="flex items-start gap-2.5 text-xs text-[var(--text-secondary)] leading-relaxed pt-1">
          <Info className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
          <p>
            Changes saved here survive page refreshes in this browser profile, but do{' '}
            <strong className="font-medium text-[var(--text-primary)]">not</strong> sync across
            other devices or modify the hosted static site for external visitors. Use{' '}
            <button
              type="button"
              onClick={() => onNavigateTab('data')}
              className="underline text-[var(--accent-gold)] hover:text-[var(--accent-gold-hover)] cursor-pointer"
            >
              Data Import &amp; Export
            </button>{' '}
            to share a demonstration snapshot between reviewers.
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.tab}
                type="button"
                onClick={() => onNavigateTab(action.tab)}
                className="surface-card rounded-sm p-5 text-left hover:border-[var(--accent-gold)] transition-colors cursor-pointer group flex items-start gap-4"
              >
                <div className="w-10 h-10 rounded-sm bg-[var(--accent-gold-soft)] text-[var(--accent-gold)] flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-gold)] transition-colors">
                      {action.title}
                    </h3>
                    <ArrowRight
                      className="w-4 h-4 text-[var(--text-tertiary)] group-hover:text-[var(--accent-gold)] transition-colors shrink-0"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {action.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
