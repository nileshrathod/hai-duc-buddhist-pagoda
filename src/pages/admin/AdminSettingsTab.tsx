import React, {useEffect, useState} from 'react';
import {Info, Monitor, Moon, RotateCcw, Save, Sun} from 'lucide-react';
import {useSiteData} from '../../context/SiteDataContext';
import {useTheme} from '../../context/ThemeContext';
import {ThemePreference, WebsiteSettingsData} from '../../types/cms';

interface AdminSettingsTabProps {
  onNotify: (message: string, tone?: 'success' | 'error') => void;
}

export function AdminSettingsTab({onNotify}: AdminSettingsTabProps) {
  const {websiteSettings, updateWebsiteSettings} = useSiteData();
  const {preference: visitorPreference, hasVisitorOverride, clearVisitorOverride} = useTheme();

  const [form, setForm] = useState<WebsiteSettingsData>(websiteSettings);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    setForm(websiteSettings);
  }, [websiteSettings]);

  const handleCancel = () => {
    setForm(websiteSettings);
    onNotify('Unsaved settings reverted.');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      await updateWebsiteSettings({
        ...form,
        announcementTitle: form.announcementTitle.trim(),
        announcementText: form.announcementText.trim(),
        announcementLinkLabel: form.announcementLinkLabel.trim(),
        announcementLinkTo: form.announcementLinkTo.trim() || '/events',
      });
      onNotify('Website appearance & display settings saved.');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to save settings.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const fieldCls =
    'w-full min-h-[42px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-gold)]';

  const themeOptions: Array<{
    value: ThemePreference;
    label: string;
    desc: string;
    icon: typeof Monitor;
  }> = [
    {
      value: 'system',
      label: 'System (Recommended)',
      desc: 'Automatically follows each visitor’s device light or dark mode setting.',
      icon: Monitor,
    },
    {
      value: 'light',
      label: 'Light',
      desc: 'Opens in warm parchment light mode by default unless a visitor overrides it.',
      icon: Sun,
    },
    {
      value: 'dark',
      label: 'Dark',
      desc: 'Opens in calm charcoal dark mode by default unless a visitor overrides it.',
      icon: Moon,
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
            Website Appearance &amp; Settings
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
            Theme, Announcements &amp; Display
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Configure the site default theme, optional announcement banner, and gallery/calendar
            display preferences.
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleCancel}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" aria-hidden="true" />
            <span>Cancel</span>
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-5 py-2 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] disabled:opacity-60 cursor-pointer"
          >
            <Save className="w-4 h-4" aria-hidden="true" />
            <span>{isSaving ? 'Saving…' : 'Save Settings'}</span>
          </button>
        </div>
      </div>

      {/* Default Site Theme */}
      <div className="surface-card rounded-sm p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            Default Website Theme
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Applies to new visitors who have not manually chosen a theme in the header switcher.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {themeOptions.map((opt) => {
            const Icon = opt.icon;
            const selected = form.defaultTheme === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setForm((p) => ({...p, defaultTheme: opt.value}))}
                aria-pressed={selected}
                className={`rounded-sm border p-4 text-left transition-colors cursor-pointer space-y-2 ${
                  selected
                    ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)]'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-page)] hover:border-[var(--border-strong)]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {opt.label}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--text-secondary)]">{opt.desc}</p>
              </button>
            );
          })}
        </div>

        <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[var(--text-secondary)]">
          <div className="flex items-start gap-2.5">
            <Info className="w-4 h-4 mt-0.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
            <p>
              Visitor personal theme choices are stored separately so changing the site default never
              overwrites a visitor’s manual choice.{' '}
              {hasVisitorOverride ? (
                <>
                  Your browser currently has a personal override set to{' '}
                  <strong className="text-[var(--text-primary)]">{visitorPreference}</strong>.
                </>
              ) : (
                <>Your browser is currently following the site default theme.</>
              )}
            </p>
          </div>
          {hasVisitorOverride && (
            <button
              type="button"
              onClick={() => {
                clearVisitorOverride();
                onNotify('Cleared your browser’s manual theme override to follow the site default.');
              }}
              className="shrink-0 inline-flex items-center justify-center min-h-[34px] px-3 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
            >
              Clear My Override
            </button>
          )}
        </div>
      </div>

      {/* Temple Announcement Banner */}
      <div className="surface-card rounded-sm p-6 space-y-5">
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              Site-Wide Temple Announcement Banner
            </h2>
            <p className="text-sm text-[var(--text-secondary)]">
              Display a calm announcement bar beneath the navigation header on all public pages.
            </p>
          </div>
          <label className="inline-flex items-center gap-2.5 text-sm font-medium text-[var(--text-primary)] cursor-pointer">
            <input
              type="checkbox"
              checked={form.announcementEnabled}
              onChange={(e) => setForm((p) => ({...p, announcementEnabled: e.target.checked}))}
              className="h-4 w-4 accent-[var(--accent-gold)]"
            />
            <span>Show Banner</span>
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="set-ann-title" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Announcement Heading
            </label>
            <input
              id="set-ann-title"
              type="text"
              value={form.announcementTitle}
              onChange={(e) => setForm((p) => ({...p, announcementTitle: e.target.value}))}
              placeholder="e.g., Vesak Day Observance Notice"
              className={fieldCls}
            />
          </div>
          <div>
            <label htmlFor="set-ann-link-label" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Optional Link Label
            </label>
            <input
              id="set-ann-link-label"
              type="text"
              value={form.announcementLinkLabel}
              onChange={(e) => setForm((p) => ({...p, announcementLinkLabel: e.target.value}))}
              placeholder="e.g., View Events"
              className={fieldCls}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label htmlFor="set-ann-text" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Announcement Message
            </label>
            <input
              id="set-ann-text"
              type="text"
              value={form.announcementText}
              onChange={(e) => setForm((p) => ({...p, announcementText: e.target.value}))}
              placeholder="Share a concise notice about upcoming ceremonies or visiting hours."
              className={fieldCls}
            />
          </div>
          <div>
            <label htmlFor="set-ann-link-to" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Destination Page
            </label>
            <select
              id="set-ann-link-to"
              value={form.announcementLinkTo}
              onChange={(e) => setForm((p) => ({...p, announcementLinkTo: e.target.value}))}
              className={fieldCls}
            >
              <option value="/events">Events &amp; Calendar (/events)</option>
              <option value="/visit">Plan Your Visit (/visit)</option>
              <option value="/gallery">Gallery (/gallery)</option>
              <option value="/contact">Contact Us (/contact)</option>
              <option value="/about">About Us (/about)</option>
              <option value="/buddhism">Buddhism (/buddhism)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Gallery & Calendar Display Preferences */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="surface-card rounded-sm p-6 space-y-4">
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            Gallery Display Preferences
          </h2>

          <div>
            <label htmlFor="set-gal-cols" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Desktop Grid Columns
            </label>
            <select
              id="set-gal-cols"
              value={form.galleryDesktopColumns}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  galleryDesktopColumns: Number(e.target.value) === 3 ? 3 : 4,
                }))
              }
              className={fieldCls}
            >
              <option value={4}>4 Columns on Wide Desktop (Default)</option>
              <option value={3}>3 Columns on Desktop</option>
            </select>
          </div>

          <label className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={form.galleryShowCaptions}
              onChange={(e) => setForm((p) => ({...p, galleryShowCaptions: e.target.checked}))}
              className="mt-1 h-4 w-4 accent-[var(--accent-gold)]"
            />
            <span>Show captions on hover and inside the fullscreen viewer</span>
          </label>

          <label className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={form.galleryShowAlbumTabs}
              onChange={(e) => setForm((p) => ({...p, galleryShowAlbumTabs: e.target.checked}))}
              className="mt-1 h-4 w-4 accent-[var(--accent-gold)]"
            />
            <span>Display album filter tabs on the public Gallery page</span>
          </label>
        </div>

        <div className="surface-card rounded-sm p-6 space-y-4">
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            Calendar &amp; Footer Preferences
          </h2>

          <div>
            <label htmlFor="set-cal-view" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Default Public Events View
            </label>
            <select
              id="set-cal-view"
              value={form.calendarDefaultView}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  calendarDefaultView: e.target.value === 'list' ? 'list' : 'month',
                }))
              }
              className={fieldCls}
            >
              <option value="month">Interactive Monthly Calendar (Default)</option>
              <option value="list">Event Cards List View</option>
            </select>
          </div>

          <div>
            <label htmlFor="set-cal-week" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Calendar Week Starts On
            </label>
            <select
              id="set-cal-week"
              value={form.calendarWeekStartsOn}
              onChange={(e) =>
                setForm((p) => ({
                  ...p,
                  calendarWeekStartsOn: Number(e.target.value) === 1 ? 1 : 0,
                }))
              }
              className={fieldCls}
            >
              <option value={0}>Sunday</option>
              <option value={1}>Monday</option>
            </select>
          </div>

          <label className="flex items-start gap-2.5 text-sm text-[var(--text-secondary)] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={form.showPrototypeFooterNotice}
              onChange={(e) =>
                setForm((p) => ({...p, showPrototypeFooterNotice: e.target.checked}))
              }
              className="mt-1 h-4 w-4 accent-[var(--accent-gold)]"
            />
            <span>Show demonstration prototype notice in the public website footer</span>
          </label>
        </div>
      </div>
    </form>
  );
}
