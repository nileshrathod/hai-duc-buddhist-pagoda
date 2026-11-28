import React, {useMemo, useRef, useState} from 'react';
import {
  Calendar,
  Clock,
  Edit3,
  Eye,
  MapPin,
  Plus,
  Repeat,
  Search,
  Star,
  Tag,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {useSiteData, ResolvedTempleEvent} from '../../context/SiteDataContext';
import {
  CategoryColorKey,
  EventCategoryItem,
  EventRecurrence,
  ManagedTempleEvent,
} from '../../types/cms';
import type {EventStatusLabel} from '../../data/eventsData';
import {TEMPLE_IMAGES} from '../../data/siteConfig';
import {
  CATEGORY_COLOR_OPTIONS,
  formatReginaDateLabel,
  formatTime24To12,
  getCategoryStyle,
  splitLocalIso,
} from '../../utils/categoryStyles';
import {isValidSafeUrl, validateImageFile} from '../../storage/siteStore';
import {ConfirmDialog} from '../../components/ConfirmDialog';
import {ResilientImage} from '../../components/ResilientImage';

interface AdminEventsTabProps {
  onNotify: (message: string, tone?: 'success' | 'error') => void;
}

const BUILTIN_IMAGE_CHOICES = [
  {label: 'Pagoda Hero / Courtyard', url: TEMPLE_IMAGES.heroPagoda},
  {label: 'Golden Buddha Sanctuary', url: TEMPLE_IMAGES.goldenBuddhaAltar},
  {label: 'Meditation Hall', url: TEMPLE_IMAGES.meditationHall},
  {label: 'Lotus Pond & Garden', url: TEMPLE_IMAGES.lotusGarden},
  {label: 'Festival Lanterns', url: TEMPLE_IMAGES.lanternFestival},
  {label: 'Incense & Offering', url: TEMPLE_IMAGES.incenseCeremony},
];

interface EventFormState {
  id?: string;
  slug: string;
  title: string;
  categoryId: string;
  timeframe: 'upcoming' | 'past';
  eventStatus: EventStatusLabel;
  featured: boolean;
  recurrence: EventRecurrence;
  registrationEnabled: boolean;
  registrationDeadline: string;
  externalInfoUrl: string;
  date: string;
  startTime: string;
  endTime: string;
  venue: string;
  address: string;
  summary: string;
  fullDescriptionText: string;
  whatToExpectText: string;
  preparationText: string;
  registrationRequirements: string;
  accessibilityInfo: string;
  imageUrl: string;
  imageMediaId?: string;
  imagePreviewUrl: string;
  imageAlt: string;
  isSampleDemo: boolean;
  confirmationNote: string;
}

function buildEmptyEventForm(
  defaultCategoryId: string,
  defaultVenue: string,
  defaultAddress: string
): EventFormState {
  const today = new Date();
  const future = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 14);
  const yyyy = future.getFullYear();
  const mm = String(future.getMonth() + 1).padStart(2, '0');
  const dd = String(future.getDate()).padStart(2, '0');

  return {
    slug: '',
    title: '',
    categoryId: defaultCategoryId,
    timeframe: 'upcoming',
    eventStatus: 'Registration Open',
    featured: false,
    recurrence: 'none',
    registrationEnabled: true,
    registrationDeadline: 'Please confirm attendance before the gathering',
    externalInfoUrl: '',
    date: `${yyyy}-${mm}-${dd}`,
    startTime: '10:00',
    endTime: '12:00',
    venue: defaultVenue,
    address: defaultAddress,
    summary: '',
    fullDescriptionText: '',
    whatToExpectText: 'Welcoming reception and quiet gathering in the main hall\nGuided chanting or reflection period\nTime for respectful conversation afterwards',
    preparationText: 'Please dress modestly and remove shoes before entering the sanctuary\nSilence mobile phones before entering the hall',
    registrationRequirements: 'Open to all visitors and families. Please call the pagoda for group inquiries.',
    accessibilityInfo: 'Chair seating is available upon request. Please contact the temple ahead if assistance is needed.',
    imageUrl: TEMPLE_IMAGES.lanternFestival,
    imageMediaId: undefined,
    imagePreviewUrl: TEMPLE_IMAGES.lanternFestival,
    imageAlt: '',
    isSampleDemo: false,
    confirmationNote: 'Added locally via the demonstration Admin Panel.',
  };
}

function eventToFormState(ev: ResolvedTempleEvent): EventFormState {
  const start = splitLocalIso(ev.calendarSchedule.startIsoLocal);
  const end = splitLocalIso(ev.calendarSchedule.endIsoLocal);
  return {
    id: ev.id,
    slug: ev.slug,
    title: ev.title,
    categoryId: ev.categoryId,
    timeframe: ev.timeframe,
    eventStatus: ev.eventStatus,
    featured: ev.featured,
    recurrence: ev.recurrence,
    registrationEnabled: ev.registrationEnabled,
    registrationDeadline: ev.registrationDeadline ?? '',
    externalInfoUrl: ev.externalInfoUrl ?? '',
    date: start.date,
    startTime: start.time,
    endTime: end.time,
    venue: ev.venue,
    address: ev.address,
    summary: ev.summary,
    fullDescriptionText: ev.fullDescription.join('\n\n'),
    whatToExpectText: ev.whatToExpect.join('\n'),
    preparationText: ev.preparationInstructions.join('\n'),
    registrationRequirements: ev.registrationRequirements,
    accessibilityInfo: ev.accessibilityInfo,
    imageUrl: ev.imageMediaId ? '' : ev.imageUrl ?? '',
    imageMediaId: ev.imageMediaId,
    imagePreviewUrl: ev.resolvedImageUrl || ev.imageUrl || '',
    imageAlt: ev.imageAlt ?? '',
    isSampleDemo: ev.isSampleDemo,
    confirmationNote: ev.confirmationNote,
  };
}

export function AdminEventsTab({onNotify}: AdminEventsTabProps) {
  const {
    events,
    eventCategories,
    templeInfo,
    saveEvent,
    deleteEvent,
    saveEventCategory,
    deleteEventCategory,
    uploadImageFile,
  } = useSiteData();

  const [subView, setSubView] = useState<'events' | 'categories'>('events');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCategoryId, setFilterCategoryId] = useState<string>('all');
  const [filterTimeframe, setFilterTimeframe] = useState<'all' | 'upcoming' | 'past'>('all');
  const [filterDate, setFilterDate] = useState('');

  // Event editor state
  const [editingForm, setEditingForm] = useState<EventFormState | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploadingImage, setIsUploadingImage] = useState(false);
  const [deleteTargetEvent, setDeleteTargetEvent] = useState<ResolvedTempleEvent | null>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);

  // Category editor state
  const [catName, setCatName] = useState('');
  const [catColor, setCatColor] = useState<CategoryColorKey>('gold');
  const [catDesc, setCatDesc] = useState('');
  const [editingCatId, setEditingCatId] = useState<string | null>(null);
  const [deleteTargetCat, setDeleteTargetCat] = useState<EventCategoryItem | null>(null);

  const filteredEvents = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return [...events]
      .filter((ev) => {
        if (filterCategoryId !== 'all' && ev.categoryId !== filterCategoryId) return false;
        if (filterTimeframe !== 'all' && ev.timeframe !== filterTimeframe) return false;
        if (filterDate && !ev.calendarSchedule.startIsoLocal.startsWith(filterDate)) return false;
        if (q) {
          const hay = `${ev.title} ${ev.category} ${ev.summary} ${ev.venue}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) =>
        a.calendarSchedule.startIsoLocal.localeCompare(b.calendarSchedule.startIsoLocal)
      );
  }, [events, filterCategoryId, filterTimeframe, filterDate, searchQuery]);

  const startCreateEvent = () => {
    const defaultCat = eventCategories[0]?.id ?? 'cat-festival';
    setEditingForm(
      buildEmptyEventForm(
        defaultCat,
        `Main Sanctuary Hall — ${templeInfo.name}`,
        templeInfo.address.fullSingleLine
      )
    );
    setShowPreview(false);
    setFormError(null);
  };

  const startEditEvent = (ev: ResolvedTempleEvent) => {
    setEditingForm(eventToFormState(ev));
    setShowPreview(false);
    setFormError(null);
  };

  const handleUploadEventImage = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingForm) return;
    e.target.value = '';

    const validationErr = validateImageFile(file);
    if (validationErr) {
      setFormError(validationErr);
      return;
    }

    setIsUploadingImage(true);
    setFormError(null);
    try {
      const {mediaId, objectUrl} = await uploadImageFile(file);
      setEditingForm((prev) =>
        prev
          ? {
              ...prev,
              imageMediaId: mediaId,
              imageUrl: '',
              imagePreviewUrl: objectUrl,
              imageAlt: prev.imageAlt || file.name.replace(/\.[^.]+$/, ''),
            }
          : null
      );
      onNotify('Event image uploaded to local browser storage (IndexedDB).');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to upload image.';
      setFormError(msg);
      onNotify(msg, 'error');
    } finally {
      setIsUploadingImage(false);
    }
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingForm) return;
    setFormError(null);

    if (!editingForm.title.trim()) {
      setFormError('Event title is required.');
      return;
    }
    if (!editingForm.date) {
      setFormError('Event date is required.');
      return;
    }
    if (!editingForm.startTime || !editingForm.endTime) {
      setFormError('Start and end times are required.');
      return;
    }
    if (editingForm.endTime <= editingForm.startTime) {
      setFormError('End time must be later than start time.');
      return;
    }
    if (!editingForm.summary.trim()) {
      setFormError('Please provide a short event summary.');
      return;
    }
    if (
      editingForm.externalInfoUrl.trim() &&
      !isValidSafeUrl(editingForm.externalInfoUrl.trim(), false)
    ) {
      setFormError('External info/registration link must begin with https:// or http://.');
      return;
    }

    const matchedCat =
      eventCategories.find((c) => c.id === editingForm.categoryId) ?? eventCategories[0];
    const paragraphs = editingForm.fullDescriptionText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);
    const expectList = editingForm.whatToExpectText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);
    const prepList = editingForm.preparationText
      .split('\n')
      .map((s) => s.trim())
      .filter(Boolean);

    const payload: Omit<ManagedTempleEvent, 'id' | 'updatedAt'> & {id?: string} = {
      id: editingForm.id,
      slug: editingForm.slug.trim(),
      title: editingForm.title.trim(),
      categoryId: matchedCat.id,
      category: matchedCat.name,
      timeframe: editingForm.timeframe,
      eventStatus: editingForm.eventStatus,
      featured: editingForm.featured,
      recurrence: editingForm.recurrence,
      registrationEnabled: editingForm.registrationEnabled,
      registrationDeadline: editingForm.registrationDeadline.trim() || undefined,
      externalInfoUrl: editingForm.externalInfoUrl.trim() || undefined,
      dateDisplay: formatReginaDateLabel(editingForm.date),
      startTimeDisplay: formatTime24To12(editingForm.startTime),
      endTimeDisplay: formatTime24To12(editingForm.endTime),
      venue: editingForm.venue.trim() || templeInfo.name,
      address: editingForm.address.trim() || templeInfo.address.fullSingleLine,
      summary: editingForm.summary.trim(),
      fullDescription: paragraphs.length > 0 ? paragraphs : [editingForm.summary.trim()],
      whatToExpect:
        expectList.length > 0 ? expectList : ['Respectful temple gathering open to the community.'],
      preparationInstructions:
        prepList.length > 0 ? prepList : ['Please dress modestly and silence mobile phones.'],
      registrationRequirements:
        editingForm.registrationRequirements.trim() || 'Open to visitors and families.',
      accessibilityInfo:
        editingForm.accessibilityInfo.trim() ||
        'Please telephone the pagoda ahead if seating or mobility assistance is needed.',
      imageUrl: editingForm.imageMediaId ? undefined : editingForm.imageUrl.trim() || undefined,
      imageMediaId: editingForm.imageMediaId,
      imageAlt: editingForm.imageAlt.trim() || editingForm.title.trim(),
      calendarSchedule: {
        startIsoLocal: `${editingForm.date}T${editingForm.startTime}:00`,
        endIsoLocal: `${editingForm.date}T${editingForm.endTime}:00`,
        timezone: 'America/Regina',
        isDemoSchedule: editingForm.isSampleDemo,
      },
      isSampleDemo: editingForm.isSampleDemo,
      confirmationNote:
        editingForm.confirmationNote.trim() || 'Please call the temple to confirm schedule details.',
    };

    setIsSaving(true);
    try {
      await saveEvent(payload);
      onNotify(
        editingForm.id
          ? `"${payload.title}" updated on the public calendar and events list.`
          : `"${payload.title}" created and added to the public calendar.`
      );
      setEditingForm(null);
      setShowPreview(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save event.';
      setFormError(msg);
      onNotify(msg, 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const confirmDeleteEvent = async () => {
    if (!deleteTargetEvent) return;
    try {
      await deleteEvent(deleteTargetEvent.id);
      onNotify(`Deleted "${deleteTargetEvent.title}".`);
      if (editingForm?.id === deleteTargetEvent.id) {
        setEditingForm(null);
      }
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to delete event.', 'error');
    } finally {
      setDeleteTargetEvent(null);
    }
  };

  // ---- Categories CRUD ----
  const handleSaveCategory = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = catName.trim();
    if (!trimmed) {
      onNotify('Category name is required.', 'error');
      return;
    }

    const cat: EventCategoryItem = {
      id: editingCatId || `cat-${Date.now()}-${Math.random().toString(36).slice(2, 5)}`,
      name: trimmed,
      colorKey: catColor,
      description: catDesc.trim() || undefined,
    };

    try {
      await saveEventCategory(cat);
      onNotify(editingCatId ? `Category "${trimmed}" updated.` : `Category "${trimmed}" created.`);
      setEditingCatId(null);
      setCatName('');
      setCatDesc('');
      setCatColor('gold');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to save category.', 'error');
    }
  };

  const confirmDeleteCategory = async () => {
    if (!deleteTargetCat) return;
    try {
      await deleteEventCategory(deleteTargetCat.id);
      onNotify(`Category "${deleteTargetCat.name}" deleted; existing events were reassigned.`);
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to delete category.', 'error');
    } finally {
      setDeleteTargetCat(null);
    }
  };

  const fieldCls =
    'w-full min-h-[42px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-gold)]';

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
            Events &amp; Calendar Management
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
            Temple Ceremonies &amp; Schedule
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Changes made here update both the public Monthly Calendar and the Events directory in
            this browser.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-0.5">
            <button
              type="button"
              onClick={() => setSubView('events')}
              className={`min-h-[38px] px-3.5 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                subView === 'events'
                  ? 'bg-[var(--accent-gold)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Events ({events.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setSubView('categories');
                setEditingForm(null);
              }}
              className={`min-h-[38px] px-3.5 py-1.5 rounded text-xs font-medium transition-colors cursor-pointer ${
                subView === 'categories'
                  ? 'bg-[var(--accent-gold)] text-white'
                  : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
              }`}
            >
              Categories ({eventCategories.length})
            </button>
          </div>

          {subView === 'events' && !editingForm && (
            <button
              type="button"
              onClick={startCreateEvent}
              className="inline-flex items-center gap-1.5 min-h-[42px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>New Event</span>
            </button>
          )}
        </div>
      </div>

      {/* EVENTS SUB-VIEW */}
      {subView === 'events' && (
        <>
          {editingForm ? (
            <div className="surface-card rounded-sm p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
                    {editingForm.id ? 'Edit Event' : 'Create New Event'}
                  </h2>
                  <p className="text-xs text-[var(--text-secondary)] mt-0.5">
                    All times use Regina, Saskatchewan local time (America/Regina · CST).
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowPreview((p) => !p)}
                    className={`inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                      showPreview
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--accent-gold)]'
                        : 'border-[var(--border-strong)] bg-[var(--bg-page)] text-[var(--text-primary)] hover:border-[var(--accent-gold)]'
                    }`}
                  >
                    <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{showPreview ? 'Hide Preview' : 'Preview Before Saving'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditingForm(null);
                      setFormError(null);
                    }}
                    aria-label="Close event editor"
                    className="inline-flex items-center justify-center min-h-[38px] min-w-[38px] rounded-md border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                  >
                    <X className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {formError && (
                <div
                  role="alert"
                  className="rounded-sm border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-800 dark:text-red-300"
                >
                  {formError}
                </div>
              )}

              {/* Live Preview Card */}
              {showPreview && (
                <div className="rounded-sm border border-[var(--accent-gold)]/50 bg-[var(--bg-page)] p-5 space-y-4">
                  <p className="text-xs uppercase tracking-wider font-semibold text-[var(--accent-gold)]">
                    Live Public Event Card Preview
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                    <div className="md:col-span-4 aspect-[16/10] rounded-sm overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
                      {editingForm.imagePreviewUrl ? (
                        <ResilientImage
                          src={editingForm.imagePreviewUrl}
                          alt={editingForm.imageAlt || editingForm.title || 'Event preview'}
                          fallbackTitle={editingForm.title || 'Event Preview'}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-xs text-[var(--text-tertiary)]">
                          No image selected
                        </div>
                      )}
                    </div>
                    <div className="md:col-span-8 space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        {(() => {
                          const cat = eventCategories.find((c) => c.id === editingForm.categoryId);
                          const style = getCategoryStyle(eventCategories, editingForm.categoryId);
                          return (
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border font-medium ${style.badgeClass}`}
                            >
                              <span className={`w-2 h-2 rounded-full ${style.dotClass}`} />
                              {cat?.name || 'Category'}
                            </span>
                          );
                        })()}
                        <span className="text-[var(--text-secondary)]">
                          {editingForm.eventStatus}
                        </span>
                        {editingForm.featured && (
                          <span className="inline-flex items-center gap-1 text-[var(--accent-gold)] font-medium">
                            <Star className="w-3.5 h-3.5 fill-current" /> Featured
                          </span>
                        )}
                        {editingForm.recurrence !== 'none' && (
                          <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                            <Repeat className="w-3.5 h-3.5" /> {editingForm.recurrence}
                          </span>
                        )}
                      </div>
                      <h3 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                        {editingForm.title.trim() || 'Untitled Temple Event'}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                        {editingForm.summary.trim() || 'Event summary will appear here.'}
                      </p>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-[var(--text-tertiary)]">
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                          {editingForm.date ? formatReginaDateLabel(editingForm.date) : 'No date'}
                        </span>
                        <span className="inline-flex items-center gap-1.5 tabular-nums">
                          <Clock className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                          {formatTime24To12(editingForm.startTime)} –{' '}
                          {formatTime24To12(editingForm.endTime)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[var(--accent-gold)]" />
                          {editingForm.venue || templeInfo.name}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              <form onSubmit={handleSaveEvent} noValidate className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ev-title" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Event Title *
                    </label>
                    <input
                      id="ev-title"
                      type="text"
                      value={editingForm.title}
                      onChange={(e) => setEditingForm((p) => (p ? {...p, title: e.target.value} : null))}
                      placeholder="e.g., Full Moon Chanting & Reflection"
                      className={fieldCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="ev-category" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Category *
                    </label>
                    <select
                      id="ev-category"
                      value={editingForm.categoryId}
                      onChange={(e) =>
                        setEditingForm((p) => (p ? {...p, categoryId: e.target.value} : null))
                      }
                      className={fieldCls}
                    >
                      {eventCategories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                {/* Date, Times, Recurrence */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div>
                    <label htmlFor="ev-date" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Date *
                    </label>
                    <input
                      id="ev-date"
                      type="date"
                      value={editingForm.date}
                      onChange={(e) => setEditingForm((p) => (p ? {...p, date: e.target.value} : null))}
                      className={fieldCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="ev-start" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Start Time (CST) *
                    </label>
                    <input
                      id="ev-start"
                      type="time"
                      value={editingForm.startTime}
                      onChange={(e) =>
                        setEditingForm((p) => (p ? {...p, startTime: e.target.value} : null))
                      }
                      className={fieldCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="ev-end" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      End Time (CST) *
                    </label>
                    <input
                      id="ev-end"
                      type="time"
                      value={editingForm.endTime}
                      onChange={(e) =>
                        setEditingForm((p) => (p ? {...p, endTime: e.target.value} : null))
                      }
                      className={fieldCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="ev-recurrence" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Recurrence
                    </label>
                    <select
                      id="ev-recurrence"
                      value={editingForm.recurrence}
                      onChange={(e) =>
                        setEditingForm((p) =>
                          p ? {...p, recurrence: e.target.value as EventRecurrence} : null
                        )
                      }
                      className={fieldCls}
                    >
                      <option value="none">One-time event</option>
                      <option value="weekly">Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option value="annual">Annually</option>
                    </select>
                  </div>
                </div>

                {/* Status, Timeframe, Venue */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label htmlFor="ev-status" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Status
                    </label>
                    <select
                      id="ev-status"
                      value={editingForm.eventStatus}
                      onChange={(e) =>
                        setEditingForm((p) =>
                          p ? {...p, eventStatus: e.target.value as EventStatusLabel} : null
                        )
                      }
                      className={fieldCls}
                    >
                      <option value="Registration Open">Registration Open</option>
                      <option value="Upcoming">Upcoming</option>
                      <option value="Registration Closed">Registration Closed</option>
                      <option value="Full">Full</option>
                      <option value="Past Event">Past Event</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="ev-timeframe" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Listing Group
                    </label>
                    <select
                      id="ev-timeframe"
                      value={editingForm.timeframe}
                      onChange={(e) =>
                        setEditingForm((p) =>
                          p
                            ? {
                                ...p,
                                timeframe: e.target.value === 'past' ? 'past' : 'upcoming',
                              }
                            : null
                        )
                      }
                      className={fieldCls}
                    >
                      <option value="upcoming">Upcoming</option>
                      <option value="past">Past / Archive</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="ev-venue" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Location / Hall
                    </label>
                    <input
                      id="ev-venue"
                      type="text"
                      value={editingForm.venue}
                      onChange={(e) => setEditingForm((p) => (p ? {...p, venue: e.target.value} : null))}
                      className={fieldCls}
                    />
                  </div>
                </div>

                {/* Summary & Full Description */}
                <div>
                  <label htmlFor="ev-summary" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                    Short Summary *
                  </label>
                  <textarea
                    id="ev-summary"
                    rows={2}
                    value={editingForm.summary}
                    onChange={(e) => setEditingForm((p) => (p ? {...p, summary: e.target.value} : null))}
                    placeholder="Concise description shown on calendar details and event cards."
                    className={`${fieldCls} min-h-[72px] resize-y`}
                  />
                </div>

                <div>
                  <label htmlFor="ev-full" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                    Full Description (separate paragraphs with a blank line)
                  </label>
                  <textarea
                    id="ev-full"
                    rows={4}
                    value={editingForm.fullDescriptionText}
                    onChange={(e) =>
                      setEditingForm((p) =>
                        p ? {...p, fullDescriptionText: e.target.value} : null
                      )
                    }
                    className={`${fieldCls} min-h-[110px] resize-y`}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ev-expect" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      What Attendees Can Expect (one point per line)
                    </label>
                    <textarea
                      id="ev-expect"
                      rows={3}
                      value={editingForm.whatToExpectText}
                      onChange={(e) =>
                        setEditingForm((p) => (p ? {...p, whatToExpectText: e.target.value} : null))
                      }
                      className={`${fieldCls} min-h-[90px] resize-y`}
                    />
                  </div>
                  <div>
                    <label htmlFor="ev-prep" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Preparation &amp; Etiquette (one point per line)
                    </label>
                    <textarea
                      id="ev-prep"
                      rows={3}
                      value={editingForm.preparationText}
                      onChange={(e) =>
                        setEditingForm((p) => (p ? {...p, preparationText: e.target.value} : null))
                      }
                      className={`${fieldCls} min-h-[90px] resize-y`}
                    />
                  </div>
                </div>

                {/* Image Picker & Local Upload */}
                <div className="rounded-sm border border-[var(--border-subtle)] bg-[var(--bg-page)] p-4 space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-sm font-medium text-[var(--text-primary)]">
                      Event Photograph (Optional)
                    </span>
                    <div className="flex items-center gap-2">
                      <input
                        ref={imageInputRef}
                        type="file"
                        accept="image/jpeg,image/png,image/webp,image/gif"
                        onChange={handleUploadEventImage}
                        className="sr-only"
                      />
                      <button
                        type="button"
                        disabled={isUploadingImage}
                        onClick={() => imageInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-surface)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
                      >
                        <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>{isUploadingImage ? 'Uploading…' : 'Upload from Device'}</span>
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="ev-preset-img" className="block text-xs text-[var(--text-secondary)] mb-1">
                        Or choose a built-in pagoda photograph
                      </label>
                      <select
                        id="ev-preset-img"
                        value={editingForm.imageMediaId ? '__uploaded__' : editingForm.imageUrl}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (val === '__uploaded__') return;
                          setEditingForm((p) =>
                            p
                              ? {
                                  ...p,
                                  imageMediaId: undefined,
                                  imageUrl: val,
                                  imagePreviewUrl: val,
                                }
                              : null
                          );
                        }}
                        className={fieldCls}
                      >
                        {editingForm.imageMediaId && (
                          <option value="__uploaded__">Custom Uploaded Image (IndexedDB)</option>
                        )}
                        <option value="">No photograph</option>
                        {BUILTIN_IMAGE_CHOICES.map((choice) => (
                          <option key={choice.label} value={choice.url}>
                            {choice.label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="ev-img-alt" className="block text-xs text-[var(--text-secondary)] mb-1">
                        Image Alt Text (for accessibility)
                      </label>
                      <input
                        id="ev-img-alt"
                        type="text"
                        value={editingForm.imageAlt}
                        onChange={(e) =>
                          setEditingForm((p) => (p ? {...p, imageAlt: e.target.value} : null))
                        }
                        placeholder="Describe the event photograph"
                        className={fieldCls}
                      />
                    </div>
                  </div>
                </div>

                {/* External URL & Flags */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="ev-ext-url" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Optional External Info / Registration URL
                    </label>
                    <input
                      id="ev-ext-url"
                      type="url"
                      value={editingForm.externalInfoUrl}
                      onChange={(e) =>
                        setEditingForm((p) => (p ? {...p, externalInfoUrl: e.target.value} : null))
                      }
                      placeholder="https://..."
                      className={fieldCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="ev-reg-deadline" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                      Registration Note / Deadline
                    </label>
                    <input
                      id="ev-reg-deadline"
                      type="text"
                      value={editingForm.registrationDeadline}
                      onChange={(e) =>
                        setEditingForm((p) =>
                          p ? {...p, registrationDeadline: e.target.value} : null
                        )
                      }
                      className={fieldCls}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 pt-1 text-sm text-[var(--text-secondary)]">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingForm.featured}
                      onChange={(e) =>
                        setEditingForm((p) => (p ? {...p, featured: e.target.checked} : null))
                      }
                      className="h-4 w-4 accent-[var(--accent-gold)]"
                    />
                    <span>Featured event (highlighted on Home &amp; Events pages)</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingForm.registrationEnabled}
                      onChange={(e) =>
                        setEditingForm((p) =>
                          p ? {...p, registrationEnabled: e.target.checked} : null
                        )
                      }
                      className="h-4 w-4 accent-[var(--accent-gold)]"
                    />
                    <span>Enable demo registration button</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingForm.isSampleDemo}
                      onChange={(e) =>
                        setEditingForm((p) => (p ? {...p, isSampleDemo: e.target.checked} : null))
                      }
                      className="h-4 w-4 accent-[var(--accent-gold)]"
                    />
                    <span>Label as unconfirmed demonstration example</span>
                  </label>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-[var(--border-subtle)]">
                  <button
                    type="button"
                    onClick={() => {
                      setEditingForm(null);
                      setFormError(null);
                    }}
                    className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSaving}
                    className="inline-flex items-center justify-center min-h-[42px] px-6 py-2 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] disabled:opacity-60 cursor-pointer"
                  >
                    {isSaving
                      ? 'Saving…'
                      : editingForm.id
                        ? 'Save Event Changes'
                        : 'Create Event'}
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Events Filter Bar + List */
            <div className="space-y-5">
              <div className="surface-card rounded-sm p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                <div className="relative">
                  <Search
                    className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search events by title…"
                    aria-label="Search events"
                    className={`${fieldCls} pl-9`}
                  />
                </div>
                <select
                  aria-label="Filter by category"
                  value={filterCategoryId}
                  onChange={(e) => setFilterCategoryId(e.target.value)}
                  className={fieldCls}
                >
                  <option value="all">All Categories</option>
                  {eventCategories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
                <select
                  aria-label="Filter by timeframe"
                  value={filterTimeframe}
                  onChange={(e) =>
                    setFilterTimeframe(e.target.value as 'all' | 'upcoming' | 'past')
                  }
                  className={fieldCls}
                >
                  <option value="all">All Timeframes</option>
                  <option value="upcoming">Upcoming</option>
                  <option value="past">Past / Archive</option>
                </select>
                <input
                  type="month"
                  aria-label="Filter by month"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className={fieldCls}
                />
              </div>

              {filteredEvents.length === 0 ? (
                <div className="surface-card rounded-sm p-10 text-center space-y-3">
                  <p className="font-serif text-2xl text-[var(--text-primary)]">
                    No matching events found
                  </p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    Try adjusting your search/filters or create a new temple event.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSearchQuery('');
                      setFilterCategoryId('all');
                      setFilterTimeframe('all');
                      setFilterDate('');
                    }}
                    className="inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-md border border-[var(--border-strong)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {filteredEvents.map((ev) => {
                    const style = getCategoryStyle(eventCategories, ev.categoryId, ev.category);
                    return (
                      <div
                        key={ev.id}
                        className="surface-card rounded-sm p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-4 min-w-0">
                          {ev.resolvedImageUrl && (
                            <div className="hidden sm:block w-24 h-16 rounded-sm overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shrink-0">
                              <ResilientImage
                                src={ev.resolvedImageUrl}
                                alt={ev.imageAlt || ev.title}
                                fallbackTitle={ev.title}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                          <div className="min-w-0 space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span
                                className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-sm border font-medium ${style.badgeClass}`}
                              >
                                <span className={`w-2 h-2 rounded-full ${style.dotClass}`} />
                                {ev.category}
                              </span>
                              <span className="text-[var(--text-tertiary)]">{ev.eventStatus}</span>
                              {ev.featured && (
                                <span className="inline-flex items-center gap-1 text-[var(--accent-gold)] font-medium">
                                  <Star className="w-3 h-3 fill-current" /> Featured
                                </span>
                              )}
                              {ev.recurrence !== 'none' && (
                                <span className="inline-flex items-center gap-1 text-[var(--text-secondary)]">
                                  <Repeat className="w-3 h-3" /> {ev.recurrence}
                                </span>
                              )}
                            </div>
                            <h3 className="font-serif text-xl font-medium text-[var(--text-primary)] truncate">
                              {ev.title}
                            </h3>
                            <p className="text-xs text-[var(--text-secondary)]">
                              {ev.dateDisplay} · {ev.startTimeDisplay} – {ev.endTimeDisplay} ·{' '}
                              {ev.venue}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => startEditEvent(ev)}
                            className="inline-flex items-center gap-1.5 min-h-[38px] px-3.5 py-1.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTargetEvent(ev)}
                            className="inline-flex items-center gap-1.5 min-h-[38px] px-3 py-1.5 rounded-md border border-red-300 dark:border-red-800/80 bg-[var(--bg-page)] text-xs font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Delete</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </>
      )}

      {/* CATEGORIES SUB-VIEW */}
      {subView === 'categories' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <form
            onSubmit={handleSaveCategory}
            className="lg:col-span-5 surface-card rounded-sm p-6 space-y-4"
          >
            <div className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-[var(--accent-gold)]" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                {editingCatId ? 'Edit Category' : 'Add Event Category'}
              </h2>
            </div>

            <div>
              <label htmlFor="cat-name" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                Category Name *
              </label>
              <input
                id="cat-name"
                type="text"
                value={catName}
                onChange={(e) => setCatName(e.target.value)}
                placeholder="e.g., Dharma Talks"
                className={fieldCls}
              />
            </div>

            <div>
              <span className="block text-sm font-medium text-[var(--text-primary)] mb-2">
                Accessible Color Accent
              </span>
              <div className="grid grid-cols-2 gap-2">
                {CATEGORY_COLOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.key}
                    type="button"
                    onClick={() => setCatColor(opt.key)}
                    aria-pressed={catColor === opt.key}
                    className={`flex items-center gap-2 px-3 py-2 rounded-md border text-xs font-medium cursor-pointer transition-colors ${
                      catColor === opt.key
                        ? 'border-[var(--accent-gold)] bg-[var(--accent-gold-soft)] text-[var(--text-primary)]'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full ${opt.dotClass}`} />
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label htmlFor="cat-desc" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                Short Description (Optional)
              </label>
              <input
                id="cat-desc"
                type="text"
                value={catDesc}
                onChange={(e) => setCatDesc(e.target.value)}
                placeholder="Used internally for organizing temple programs"
                className={fieldCls}
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <button
                type="submit"
                className="flex-1 inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] cursor-pointer"
              >
                {editingCatId ? 'Update Category' : 'Add Category'}
              </button>
              {editingCatId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingCatId(null);
                    setCatName('');
                    setCatDesc('');
                    setCatColor('gold');
                  }}
                  className="inline-flex items-center justify-center min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-strong)] text-sm text-[var(--text-primary)] cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </form>

          <div className="lg:col-span-7 space-y-3">
            {eventCategories.map((cat) => {
              const style = getCategoryStyle(eventCategories, cat.id);
              const count = events.filter((e) => e.categoryId === cat.id).length;
              return (
                <div
                  key={cat.id}
                  className="surface-card rounded-sm p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-sm border text-xs font-medium ${style.badgeClass}`}
                      >
                        <span className={`w-2 h-2 rounded-full ${style.dotClass}`} />
                        {cat.name}
                      </span>
                      <span className="text-xs text-[var(--text-tertiary)]">
                        {count} {count === 1 ? 'event' : 'events'}
                      </span>
                    </div>
                    {cat.description && (
                      <p className="text-xs text-[var(--text-secondary)]">{cat.description}</p>
                    )}
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingCatId(cat.id);
                        setCatName(cat.name);
                        setCatColor(cat.colorKey);
                        setCatDesc(cat.description ?? '');
                      }}
                      className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] cursor-pointer"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    {eventCategories.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setDeleteTargetCat(cat)}
                        className="inline-flex items-center gap-1 min-h-[36px] px-3 py-1 rounded-md border border-red-300 dark:border-red-800/80 bg-[var(--bg-page)] text-xs font-medium text-red-700 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Confirmation Dialogs */}
      <ConfirmDialog
        isOpen={Boolean(deleteTargetEvent)}
        title="Delete Event?"
        description={`Are you sure you want to permanently remove "${deleteTargetEvent?.title ?? ''}" from the local calendar and events list?`}
        confirmLabel="Delete Event"
        destructive
        onCancel={() => setDeleteTargetEvent(null)}
        onConfirm={confirmDeleteEvent}
      />

      <ConfirmDialog
        isOpen={Boolean(deleteTargetCat)}
        title="Delete Event Category?"
        description={`Deleting "${deleteTargetCat?.name ?? ''}" will reassign any events currently in this category to another available category.`}
        confirmLabel="Delete Category"
        destructive
        onCancel={() => setDeleteTargetCat(null)}
        onConfirm={confirmDeleteCategory}
      />
    </div>
  );
}
