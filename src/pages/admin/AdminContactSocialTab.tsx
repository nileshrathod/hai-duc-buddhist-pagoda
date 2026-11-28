import React, {useState} from 'react';
import {ArrowDown, ArrowUp, Edit3, ExternalLink, Plus, Trash2, X} from 'lucide-react';
import {useSiteData} from '../../context/SiteDataContext';
import {ContactLinkType, ContactSocialLinkItem, LinkPlacement} from '../../types/cms';
import {isValidSafeUrl} from '../../storage/siteStore';
import {ConfirmDialog} from '../../components/ConfirmDialog';

interface AdminContactSocialTabProps {
  onNotify: (message: string, tone?: 'success' | 'error') => void;
}

const LINK_TYPES: Array<{value: ContactLinkType; label: string; placeholder: string}> = [
  {value: 'google-maps', label: 'Google Maps Listing', placeholder: 'https://maps.google.com/...' },
  {value: 'google-maps-directions', label: 'Google Maps Directions', placeholder: 'https://www.google.com/maps/dir/...' },
  {value: 'instagram', label: 'Instagram', placeholder: 'https://www.instagram.com/...' },
  {value: 'facebook', label: 'Facebook', placeholder: 'https://www.facebook.com/...' },
  {value: 'youtube', label: 'YouTube', placeholder: 'https://www.youtube.com/...' },
  {value: 'phone', label: 'Phone Number', placeholder: 'tel:+13065650539' },
  {value: 'email', label: 'Email Address', placeholder: 'mailto:info@example.org' },
  {value: 'address', label: 'Address / Directions Link', placeholder: 'https://maps.google.com/...' },
  {value: 'other', label: 'Other Community Link', placeholder: 'https://...' },
];

const PLACEMENT_OPTIONS: Array<{value: LinkPlacement; label: string}> = [
  {value: 'header', label: 'Header'},
  {value: 'footer', label: 'Footer'},
  {value: 'home', label: 'Home Page'},
  {value: 'visit', label: 'Visit Page'},
  {value: 'contact', label: 'Contact Page'},
];

interface LinkFormState {
  id?: string;
  type: ContactLinkType;
  label: string;
  value: string;
  url: string;
  enabled: boolean;
  placements: LinkPlacement[];
  notes: string;
}

function emptyLinkForm(): LinkFormState {
  return {
    type: 'facebook',
    label: '',
    value: '',
    url: '',
    enabled: true,
    placements: ['footer', 'contact', 'visit'],
    notes: '',
  };
}

export function AdminContactSocialTab({onNotify}: AdminContactSocialTabProps) {
  const {contactSocialLinks, updateContactSocialLinks} = useSiteData();

  const [editing, setEditing] = useState<LinkFormState | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<ContactSocialLinkItem | null>(null);

  const togglePlacement = (placement: LinkPlacement) => {
    setEditing((prev) => {
      if (!prev) return null;
      const exists = prev.placements.includes(placement);
      return {
        ...prev,
        placements: exists
          ? prev.placements.filter((p) => p !== placement)
          : [...prev.placements, placement],
      };
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setFormError(null);

    if (!editing.label.trim()) {
      setFormError('Link label is required.');
      return;
    }

    let normalizedUrl = editing.url.trim();
    if (editing.type === 'email' && normalizedUrl && !normalizedUrl.startsWith('mailto:')) {
      normalizedUrl = `mailto:${normalizedUrl}`;
    } else if (editing.type === 'phone' && normalizedUrl && !normalizedUrl.startsWith('tel:')) {
      normalizedUrl = `tel:${normalizedUrl.replace(/\s+/g, '')}`;
    }

    if (!isValidSafeUrl(normalizedUrl, true)) {
      setFormError('Please enter a valid safe URL (https://, http://, mailto:, or tel:).');
      return;
    }

    if (editing.placements.length === 0) {
      setFormError('Select at least one placement where this link should appear.');
      return;
    }

    const existingIdx = editing.id
      ? contactSocialLinks.findIndex((l) => l.id === editing.id)
      : -1;

    const record: ContactSocialLinkItem = {
      id: editing.id || `link-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      type: editing.type,
      label: editing.label.trim(),
      value: editing.value.trim() || editing.label.trim(),
      url: normalizedUrl,
      enabled: editing.enabled,
      order: existingIdx >= 0 ? contactSocialLinks[existingIdx].order : contactSocialLinks.length,
      placements: editing.placements,
      notes: editing.notes.trim() || undefined,
    };

    const nextLinks =
      existingIdx >= 0
        ? contactSocialLinks.map((l) => (l.id === record.id ? record : l))
        : [...contactSocialLinks, record];

    try {
      await updateContactSocialLinks(nextLinks);
      onNotify(existingIdx >= 0 ? `Updated "${record.label}".` : `Added "${record.label}".`);
      setEditing(null);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to save link.', 'error');
    }
  };

  const handleToggleEnabled = async (item: ContactSocialLinkItem) => {
    const next = contactSocialLinks.map((l) =>
      l.id === item.id ? {...l, enabled: !l.enabled} : l
    );
    await updateContactSocialLinks(next);
    onNotify(`${item.label} ${item.enabled ? 'hidden from' : 'shown on'} public pages.`);
  };

  const handleMove = async (id: string, dir: -1 | 1) => {
    const idx = contactSocialLinks.findIndex((l) => l.id === id);
    const target = idx + dir;
    if (idx < 0 || target < 0 || target >= contactSocialLinks.length) return;
    const copy = [...contactSocialLinks];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    await updateContactSocialLinks(copy);
    onNotify('Contact & social link order updated.');
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    const next = contactSocialLinks.filter((l) => l.id !== deleteTarget.id);
    await updateContactSocialLinks(next);
    onNotify(`Removed "${deleteTarget.label}".`);
    setDeleteTarget(null);
  };

  const fieldCls =
    'w-full min-h-[42px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-gold)]';

  const currentTypeSpec = LINK_TYPES.find((t) => t.value === editing?.type) ?? LINK_TYPES[0];

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
            Contact &amp; Social Media Management
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
            Public Channels &amp; Placements
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Seeded with verified Google Maps and Instagram location links only. Add official
            Facebook, YouTube, email, or phone links when ready.
          </p>
        </div>

        {!editing && (
          <button
            type="button"
            onClick={() => {
              setEditing(emptyLinkForm());
              setFormError(null);
            }}
            className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Link</span>
          </button>
        )}
      </div>

      {/* Add / Edit Form */}
      {editing && (
        <form onSubmit={handleSave} noValidate className="surface-card rounded-sm p-6 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
            <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              {editing.id ? 'Edit Link' : 'Add Contact or Social Link'}
            </h2>
            <button
              type="button"
              onClick={() => setEditing(null)}
              aria-label="Close link form"
              className="p-1 text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {formError && (
            <div
              role="alert"
              className="rounded-sm border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-800 dark:text-red-300"
            >
              {formError}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="lnk-type" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                Channel Type
              </label>
              <select
                id="lnk-type"
                value={editing.type}
                onChange={(e) =>
                  setEditing((p) => (p ? {...p, type: e.target.value as ContactLinkType} : null))
                }
                className={fieldCls}
              >
                {LINK_TYPES.map((t) => (
                  <option key={t.value} value={t.value}>
                    {t.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="lnk-label" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                Display Label *
              </label>
              <input
                id="lnk-label"
                type="text"
                value={editing.label}
                onChange={(e) => setEditing((p) => (p ? {...p, label: e.target.value} : null))}
                placeholder="e.g., Official Facebook Page"
                className={fieldCls}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="lnk-url" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                URL or Contact Target *
              </label>
              <input
                id="lnk-url"
                type="text"
                value={editing.url}
                onChange={(e) => setEditing((p) => (p ? {...p, url: e.target.value} : null))}
                placeholder={currentTypeSpec.placeholder}
                className={fieldCls}
              />
            </div>
            <div>
              <label htmlFor="lnk-value" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                Short Subtitle / Handle (Optional)
              </label>
              <input
                id="lnk-value"
                type="text"
                value={editing.value}
                onChange={(e) => setEditing((p) => (p ? {...p, value: e.target.value} : null))}
                placeholder="e.g., @haiducpagoda"
                className={fieldCls}
              />
            </div>
          </div>

          <div>
            <span className="block text-sm font-medium text-[var(--text-primary)] mb-2">
              Where Should This Link Appear? *
            </span>
            <div className="flex flex-wrap gap-3">
              {PLACEMENT_OPTIONS.map((opt) => (
                <label
                  key={opt.value}
                  className="inline-flex items-center gap-2 px-3 py-2 rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] text-xs font-medium text-[var(--text-primary)] cursor-pointer"
                >
                  <input
                    type="checkbox"
                    checked={editing.placements.includes(opt.value)}
                    onChange={() => togglePlacement(opt.value)}
                    className="h-4 w-4 accent-[var(--accent-gold)]"
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </div>
          </div>

          <label className="inline-flex items-center gap-2 text-sm text-[var(--text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={editing.enabled}
              onChange={(e) => setEditing((p) => (p ? {...p, enabled: e.target.checked} : null))}
              className="h-4 w-4 accent-[var(--accent-gold)]"
            />
            <span>Enabled (visible on selected public sections)</span>
          </label>

          <div className="flex justify-end gap-2 pt-3 border-t border-[var(--border-subtle)]">
            <button
              type="button"
              onClick={() => setEditing(null)}
              className="min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-strong)] text-sm font-medium text-[var(--text-primary)] cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="min-h-[42px] px-6 py-2 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] cursor-pointer"
            >
              {editing.id ? 'Save Link' : 'Add Link'}
            </button>
          </div>
        </form>
      )}

      {/* Links List */}
      <div className="space-y-3">
        {contactSocialLinks.map((item, idx) => (
          <div
            key={item.id}
            className="surface-card rounded-sm p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="space-y-1.5 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-serif text-xl font-medium text-[var(--text-primary)]">
                  {item.label}
                </span>
                <span className="px-2 py-0.5 rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[11px] text-[var(--text-secondary)]">
                  {item.type}
                </span>
                <span
                  className={`px-2 py-0.5 rounded-sm text-[11px] font-medium ${
                    item.enabled
                      ? 'bg-[#2F7D57]/15 text-[#1E5B3D] dark:text-[#A3E4C2]'
                      : 'bg-[var(--bg-elevated)] text-[var(--text-tertiary)]'
                  }`}
                >
                  {item.enabled ? 'Visible' : 'Hidden'}
                </span>
              </div>
              <a
                href={item.url}
                target={item.url.startsWith('http') ? '_blank' : undefined}
                rel={item.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="inline-flex items-center gap-1 text-xs text-[var(--accent-gold)] hover:underline break-all"
              >
                <span>{item.url}</span>
                {item.url.startsWith('http') && <ExternalLink className="w-3 h-3 shrink-0" />}
              </a>
              <p className="text-xs text-[var(--text-tertiary)]">
                Placements:{' '}
                {item.placements.map((p) => p.charAt(0).toUpperCase() + p.slice(1)).join(', ')}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={idx === 0}
                onClick={() => handleMove(item.id, -1)}
                aria-label={`Move ${item.label} up`}
                className="p-2 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] disabled:opacity-35 cursor-pointer"
              >
                <ArrowUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                disabled={idx === contactSocialLinks.length - 1}
                onClick={() => handleMove(item.id, 1)}
                aria-label={`Move ${item.label} down`}
                className="p-2 rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:border-[var(--accent-gold)] disabled:opacity-35 cursor-pointer"
              >
                <ArrowDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => handleToggleEnabled(item)}
                className="min-h-[36px] px-3 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
              >
                {item.enabled ? 'Hide' : 'Enable'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setEditing({
                    id: item.id,
                    type: item.type,
                    label: item.label,
                    value: item.value,
                    url: item.url,
                    enabled: item.enabled,
                    placements: [...item.placements],
                    notes: item.notes ?? '',
                  });
                  setFormError(null);
                }}
                className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>Edit</span>
              </button>
              <button
                type="button"
                onClick={() => setDeleteTarget(item)}
                className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1.5 rounded-md border border-red-300 dark:border-red-800/80 bg-[var(--bg-page)] text-xs font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <ConfirmDialog
        isOpen={Boolean(deleteTarget)}
        title="Delete Link?"
        description={`Remove "${deleteTarget?.label ?? ''}" from your public contact and social channels?`}
        confirmLabel="Delete Link"
        destructive
        onCancel={() => setDeleteTarget(null)}
        onConfirm={confirmDelete}
      />
    </div>
  );
}
