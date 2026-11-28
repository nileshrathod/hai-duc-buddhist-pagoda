import React, {useEffect, useState} from 'react';
import {RotateCcw, Save} from 'lucide-react';
import {useSiteData} from '../../context/SiteDataContext';
import {TempleInfoData} from '../../types/cms';
import {isValidSafeUrl} from '../../storage/siteStore';

interface AdminTempleInfoTabProps {
  onNotify: (message: string, tone?: 'success' | 'error') => void;
}

function buildPhoneHref(display: string): string {
  const digits = display.replace(/[^+\d]/g, '');
  if (!digits) return 'tel:+13065650539';
  if (digits.startsWith('+')) return `tel:${digits}`;
  if (digits.length === 10) return `tel:+1${digits}`;
  return `tel:${digits}`;
}

export function AdminTempleInfoTab({onNotify}: AdminTempleInfoTabProps) {
  const {templeInfo, updateTempleInfo} = useSiteData();

  const [form, setForm] = useState<TempleInfoData>(templeInfo);
  const [aboutText, setAboutText] = useState(() => templeInfo.aboutParagraphs.join('\n\n'));
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setForm(templeInfo);
    setAboutText(templeInfo.aboutParagraphs.join('\n\n'));
  }, [templeInfo]);

  const handleResetUnsaved = () => {
    setForm(templeInfo);
    setAboutText(templeInfo.aboutParagraphs.join('\n\n'));
    setError(null);
    onNotify('Unsaved edits discarded.');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!form.name.trim()) {
      setError('Temple name is required.');
      return;
    }
    if (!form.address.street.trim() || !form.address.city.trim()) {
      setError('Street address and city are required.');
      return;
    }
    if (!form.phoneDisplay.trim()) {
      setError('Telephone number is required.');
      return;
    }
    if (form.publicEmail.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.publicEmail.trim())) {
      setError('Please enter a valid public email address or leave the field blank.');
      return;
    }
    if (form.googleMapsListingUrl.trim() && !isValidSafeUrl(form.googleMapsListingUrl.trim())) {
      setError('Google Maps listing URL must start with https:// or http://.');
      return;
    }
    if (
      form.googleMapsDirectionsUrl.trim() &&
      !isValidSafeUrl(form.googleMapsDirectionsUrl.trim())
    ) {
      setError('Google Maps directions URL must start with https:// or http://.');
      return;
    }

    const paragraphs = aboutText
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean);

    const fullSingleLine = `${form.address.street.trim()}, ${form.address.city.trim()}, ${
      form.address.provinceCode.trim() || form.address.province.trim()
    } ${form.address.postalCode.trim()}, ${form.address.country.trim()}`;

    const nextInfo: TempleInfoData = {
      ...form,
      name: form.name.trim(),
      shortName: form.shortName.trim() || form.name.trim(),
      traditionContext: form.traditionContext.trim(),
      shortIntro: form.shortIntro.trim(),
      aboutHeading: form.aboutHeading.trim(),
      aboutParagraphs: paragraphs.length > 0 ? paragraphs : [form.shortIntro.trim()],
      templeHistory: form.templeHistory.trim(),
      buddhismIntro: form.buddhismIntro.trim(),
      address: {
        street: form.address.street.trim(),
        city: form.address.city.trim(),
        province: form.address.province.trim(),
        provinceCode: form.address.provinceCode.trim(),
        postalCode: form.address.postalCode.trim(),
        country: form.address.country.trim(),
        fullSingleLine,
      },
      phoneDisplay: form.phoneDisplay.trim(),
      phoneHref: buildPhoneHref(form.phoneDisplay.trim()),
      publicEmail: form.publicEmail.trim(),
      openingHours: form.openingHours.trim(),
      googleMapsListingUrl: form.googleMapsListingUrl.trim(),
      googleMapsDirectionsUrl: form.googleMapsDirectionsUrl.trim(),
      mapsQuery: form.mapsQuery.trim() || `${form.name.trim()}, ${fullSingleLine}`,
      visitorInstructions: form.visitorInstructions.trim(),
      footerText: form.footerText.trim(),
      copyrightText: form.copyrightText.trim(),
    };

    setIsSaving(true);
    try {
      await updateTempleInfo(nextInfo);
      onNotify('Temple information saved locally and applied across public pages.');
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Unable to save temple information.';
      setError(msg);
      onNotify(msg, 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const fieldCls =
    'w-full min-h-[42px] rounded-md border border-[var(--border-subtle)] bg-[var(--bg-page)] px-3.5 py-2 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--accent-gold)]';

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
            Temple Information
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
            Identity, Address &amp; Visitor Copy
          </h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Seeded with verified public temple details. Unconfirmed fields remain blank until you
            enter official temple information.
          </p>
        </div>
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={handleResetUnsaved}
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
            <span>{isSaving ? 'Saving…' : 'Save Changes'}</span>
          </button>
        </div>
      </div>

      {error && (
        <div
          role="alert"
          className="rounded-sm border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 px-4 py-3 text-sm text-red-800 dark:text-red-300"
        >
          {error}
        </div>
      )}

      {/* Identity & Editorial Intro */}
      <div className="surface-card rounded-sm p-6 space-y-5">
        <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
          Temple Identity &amp; Editorial Copy
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ti-name" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Official Temple Name *
            </label>
            <input
              id="ti-name"
              type="text"
              value={form.name}
              onChange={(e) => setForm((p) => ({...p, name: e.target.value}))}
              className={fieldCls}
            />
          </div>
          <div>
            <label htmlFor="ti-short-name" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Short Name
            </label>
            <input
              id="ti-short-name"
              type="text"
              value={form.shortName}
              onChange={(e) => setForm((p) => ({...p, shortName: e.target.value}))}
              className={fieldCls}
            />
          </div>
        </div>

        <div>
          <label htmlFor="ti-short-intro" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Hero Short Introduction
          </label>
          <textarea
            id="ti-short-intro"
            rows={2}
            value={form.shortIntro}
            onChange={(e) => setForm((p) => ({...p, shortIntro: e.target.value}))}
            className={`${fieldCls} min-h-[76px] resize-y`}
          />
        </div>

        <div>
          <label htmlFor="ti-about-heading" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            About Us Heading
          </label>
          <input
            id="ti-about-heading"
            type="text"
            value={form.aboutHeading}
            onChange={(e) => setForm((p) => ({...p, aboutHeading: e.target.value}))}
            className={fieldCls}
          />
        </div>

        <div>
          <label htmlFor="ti-about-paragraphs" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            About Us Content (separate paragraphs with a blank line)
          </label>
          <textarea
            id="ti-about-paragraphs"
            rows={6}
            value={aboutText}
            onChange={(e) => setAboutText(e.target.value)}
            className={`${fieldCls} min-h-[150px] resize-y`}
          />
        </div>

        <div className="space-y-2.5">
          <label htmlFor="ti-history" className="block text-sm font-medium text-[var(--text-primary)]">
            Temple History (Optional — leave placeholder until temple leadership confirms)
          </label>
          <textarea
            id="ti-history"
            rows={4}
            value={form.templeHistory}
            onChange={(e) => setForm((p) => ({...p, templeHistory: e.target.value}))}
            className={`${fieldCls} min-h-[100px] resize-y`}
          />
          <label className="inline-flex items-center gap-2 text-xs text-[var(--text-secondary)] cursor-pointer">
            <input
              type="checkbox"
              checked={form.templeHistoryIsPlaceholder}
              onChange={(e) =>
                setForm((p) => ({...p, templeHistoryIsPlaceholder: e.target.checked}))
              }
              className="h-4 w-4 accent-[var(--accent-gold)]"
            />
            <span>Mark temple history as a pending placeholder awaiting leadership approval</span>
          </label>
        </div>

        <div>
          <label htmlFor="ti-buddhism-intro" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Buddhism Page Introduction
          </label>
          <textarea
            id="ti-buddhism-intro"
            rows={2}
            value={form.buddhismIntro}
            onChange={(e) => setForm((p) => ({...p, buddhismIntro: e.target.value}))}
            className={`${fieldCls} min-h-[76px] resize-y`}
          />
        </div>
      </div>

      {/* Address, Contact & Visiting Hours */}
      <div className="surface-card rounded-sm p-6 space-y-5">
        <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
          Address, Telephone, Hours &amp; Visitor Guidance
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ti-street" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Street Address *
            </label>
            <input
              id="ti-street"
              type="text"
              value={form.address.street}
              onChange={(e) =>
                setForm((p) => ({...p, address: {...p.address, street: e.target.value}}))
              }
              className={fieldCls}
            />
          </div>
          <div>
            <label htmlFor="ti-city" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              City *
            </label>
            <input
              id="ti-city"
              type="text"
              value={form.address.city}
              onChange={(e) =>
                setForm((p) => ({...p, address: {...p.address, city: e.target.value}}))
              }
              className={fieldCls}
            />
          </div>
          <div>
            <label htmlFor="ti-province" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Province
            </label>
            <input
              id="ti-province"
              type="text"
              value={form.address.province}
              onChange={(e) =>
                setForm((p) => ({...p, address: {...p.address, province: e.target.value}}))
              }
              className={fieldCls}
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="ti-prov-code" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                Province Code
              </label>
              <input
                id="ti-prov-code"
                type="text"
                value={form.address.provinceCode}
                onChange={(e) =>
                  setForm((p) => ({...p, address: {...p.address, provinceCode: e.target.value}}))
                }
                className={fieldCls}
              />
            </div>
            <div>
              <label htmlFor="ti-postal" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
                Postal Code
              </label>
              <input
                id="ti-postal"
                type="text"
                value={form.address.postalCode}
                onChange={(e) =>
                  setForm((p) => ({...p, address: {...p.address, postalCode: e.target.value}}))
                }
                className={fieldCls}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ti-phone" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Telephone Number *
            </label>
            <input
              id="ti-phone"
              type="text"
              value={form.phoneDisplay}
              onChange={(e) => setForm((p) => ({...p, phoneDisplay: e.target.value}))}
              className={fieldCls}
            />
          </div>
          <div>
            <label htmlFor="ti-email" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Official Public Email{' '}
              <span className="text-xs font-normal text-[var(--text-tertiary)]">(Optional)</span>
            </label>
            <input
              id="ti-email"
              type="email"
              value={form.publicEmail}
              onChange={(e) => setForm((p) => ({...p, publicEmail: e.target.value}))}
              placeholder="Leave blank if no official public email is confirmed"
              className={fieldCls}
            />
          </div>
        </div>

        <div>
          <label htmlFor="ti-hours" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Opening / Visiting Hours{' '}
            <span className="text-xs font-normal text-[var(--text-tertiary)]">(Optional)</span>
          </label>
          <textarea
            id="ti-hours"
            rows={2}
            value={form.openingHours}
            onChange={(e) => setForm((p) => ({...p, openingHours: e.target.value}))}
            placeholder="Leave blank to display: 'Please call 306-565-0539 to confirm current visiting hours.'"
            className={`${fieldCls} min-h-[72px] resize-y`}
          />
        </div>

        <div>
          <label htmlFor="ti-visitor-notes" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Visitor Instructions
          </label>
          <textarea
            id="ti-visitor-notes"
            rows={3}
            value={form.visitorInstructions}
            onChange={(e) => setForm((p) => ({...p, visitorInstructions: e.target.value}))}
            className={`${fieldCls} min-h-[84px] resize-y`}
          />
        </div>
      </div>

      {/* Google Maps & Footer */}
      <div className="surface-card rounded-sm p-6 space-y-5">
        <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
          Google Maps &amp; Footer Text
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="ti-maps-listing" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Google Maps Listing URL
            </label>
            <input
              id="ti-maps-listing"
              type="url"
              value={form.googleMapsListingUrl}
              onChange={(e) => setForm((p) => ({...p, googleMapsListingUrl: e.target.value}))}
              className={fieldCls}
            />
          </div>
          <div>
            <label htmlFor="ti-maps-directions" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
              Google Maps Directions URL
            </label>
            <input
              id="ti-maps-directions"
              type="url"
              value={form.googleMapsDirectionsUrl}
              onChange={(e) => setForm((p) => ({...p, googleMapsDirectionsUrl: e.target.value}))}
              className={fieldCls}
            />
          </div>
        </div>

        <div>
          <label htmlFor="ti-maps-query" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Interactive Map Geocoding Query
          </label>
          <input
            id="ti-maps-query"
            type="text"
            value={form.mapsQuery}
            onChange={(e) => setForm((p) => ({...p, mapsQuery: e.target.value}))}
            className={fieldCls}
          />
        </div>

        <div>
          <label htmlFor="ti-footer-text" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Footer Description
          </label>
          <textarea
            id="ti-footer-text"
            rows={2}
            value={form.footerText}
            onChange={(e) => setForm((p) => ({...p, footerText: e.target.value}))}
            className={`${fieldCls} min-h-[72px] resize-y`}
          />
        </div>

        <div>
          <label htmlFor="ti-copyright" className="block text-sm font-medium text-[var(--text-primary)] mb-1.5">
            Copyright Line
          </label>
          <input
            id="ti-copyright"
            type="text"
            value={form.copyrightText}
            onChange={(e) => setForm((p) => ({...p, copyrightText: e.target.value}))}
            className={fieldCls}
          />
        </div>
      </div>

      <div className="flex items-center justify-end gap-3">
        <button
          type="button"
          onClick={handleResetUnsaved}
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
          <span>{isSaving ? 'Saving…' : 'Save Temple Information'}</span>
        </button>
      </div>
    </form>
  );
}
