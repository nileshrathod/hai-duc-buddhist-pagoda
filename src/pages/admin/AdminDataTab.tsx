import React, {useRef, useState} from 'react';
import {AlertTriangle, CheckCircle2, Download, FileJson, RotateCcw, Upload} from 'lucide-react';
import {useSiteData} from '../../context/SiteDataContext';
import {
  ImportValidationResult,
  parseAndValidateImportJson,
  triggerJsonDownload,
} from '../../storage/siteStore';
import {ConfirmDialog} from '../../components/ConfirmDialog';

interface AdminDataTabProps {
  onNotify: (message: string, tone?: 'success' | 'error') => void;
}

export function AdminDataTab({onNotify}: AdminDataTabProps) {
  const {createExportBundle, importValidatedBundle, resetAllData, galleryImages} = useSiteData();

  const [isExporting, setIsExporting] = useState(false);
  const [importResult, setImportResult] = useState<ImportValidationResult | null>(null);
  const [importFileName, setImportFileName] = useState<string>('');
  const [confirmImportOpen, setConfirmImportOpen] = useState(false);
  const [confirmResetOpen, setConfirmResetOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadedPhotoCount = galleryImages.filter((i) => Boolean(i.mediaId)).length;

  const handleExport = async (includeMedia: boolean) => {
    setIsExporting(true);
    try {
      const bundle = await createExportBundle(includeMedia);
      const stamp = new Date().toISOString().slice(0, 10);
      const filename = includeMedia
        ? `hai-duc-pagoda-full-backup-${stamp}.json`
        : `hai-duc-pagoda-content-${stamp}.json`;
      triggerJsonDownload(filename, bundle);
      onNotify(
        includeMedia
          ? 'Exported full backup JSON including locally uploaded gallery images.'
          : 'Exported structured JSON data (events, temple info, albums, settings).'
      );
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to export data.', 'error');
    } finally {
      setIsExporting(false);
    }
  };

  const handleFileSelected = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setImportFileName(file.name);
    try {
      const text = await file.text();
      const validation = parseAndValidateImportJson(text);
      setImportResult(validation);
      if (!validation.valid) {
        onNotify(validation.error || 'Selected JSON file is invalid.', 'error');
      }
    } catch {
      setImportResult({valid: false, error: 'Could not read the selected file.'});
      onNotify('Could not read the selected file.', 'error');
    }
  };

  const handleConfirmImport = async () => {
    if (!importResult?.valid || !importResult.bundle) return;
    setIsProcessing(true);
    try {
      await importValidatedBundle(importResult.bundle);
      onNotify('Backup imported successfully into local browser storage.');
      setImportResult(null);
      setImportFileName('');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to restore backup.', 'error');
    } finally {
      setIsProcessing(false);
      setConfirmImportOpen(false);
    }
  };

  const handleConfirmReset = async () => {
    setIsProcessing(true);
    try {
      await resetAllData();
      onNotify('All local admin changes and uploaded photos have been reset to initial sample data.');
    } catch (err) {
      onNotify(err instanceof Error ? err.message : 'Unable to reset local data.', 'error');
    } finally {
      setIsProcessing(false);
      setConfirmResetOpen(false);
    }
  };

  return (
    <div className="space-y-8">
      <div className="space-y-1">
        <p className="text-xs tracking-[0.16em] uppercase font-medium text-[var(--accent-gold)]">
          Data Import, Export &amp; Reset
        </p>
        <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[var(--text-primary)]">
          Local Backups &amp; Demonstration Portability
        </h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Because all changes are stored locally in this browser, export a JSON backup to save your
          demonstration edits or transfer them to another browser for client review.
        </p>
      </div>

      {/* Export Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="surface-card rounded-sm p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[var(--accent-gold)]">
              <FileJson className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                Export Structured JSON
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Downloads a lightweight JSON file containing all events, event categories, album
              metadata, temple information, contact/social links, and appearance settings (excludes
              uploaded image binary blobs).
            </p>
          </div>
          <button
            type="button"
            disabled={isExporting}
            onClick={() => handleExport(false)}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] disabled:opacity-60 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{isExporting ? 'Preparing…' : 'Export Structured JSON'}</span>
          </button>
        </div>

        <div className="surface-card rounded-sm p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[var(--accent-gold)]">
              <Download className="w-5 h-5" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
                Export Full Backup (With Photos)
              </h2>
            </div>
            <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
              Downloads a complete portable backup including all structured data plus{' '}
              <strong className="text-[var(--text-primary)]">
                {uploadedPhotoCount} locally uploaded{' '}
                {uploadedPhotoCount === 1 ? 'photograph' : 'photographs'}
              </strong>{' '}
              encoded from IndexedDB.
            </p>
          </div>
          <button
            type="button"
            disabled={isExporting}
            onClick={() => handleExport(true)}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] disabled:opacity-60 cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>{isExporting ? 'Encoding Backup…' : 'Export Full Backup JSON'}</span>
          </button>
        </div>
      </div>

      {/* Import Section */}
      <div className="surface-card rounded-sm p-6 space-y-5">
        <div className="space-y-1">
          <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
            Import Saved Backup JSON
          </h2>
          <p className="text-sm text-[var(--text-secondary)]">
            Select a previously exported JSON file. The contents will be validated and summarized
            below before any local data is replaced.
          </p>
        </div>

        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileSelected}
            className="sr-only"
          />
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 min-h-[44px] px-5 py-2.5 rounded-md border border-[var(--border-strong)] bg-[var(--bg-page)] text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent-gold)] hover:text-[var(--accent-gold)] cursor-pointer"
          >
            <Upload className="w-4 h-4" aria-hidden="true" />
            <span>Choose Backup JSON File</span>
          </button>
        </div>

        {importResult && !importResult.valid && (
          <div
            role="alert"
            className="rounded-sm border border-red-300 dark:border-red-800 bg-red-50 dark:bg-red-950/40 p-4 text-sm text-red-800 dark:text-red-300"
          >
            <strong className="font-medium">Validation Failed ({importFileName}):</strong>{' '}
            {importResult.error}
          </div>
        )}

        {importResult?.valid && importResult.summary && (
          <div className="rounded-sm border border-[var(--accent-gold)]/50 bg-[var(--bg-page)] p-5 space-y-4">
            <div className="flex items-center gap-2 text-sm font-semibold text-[var(--accent-gold)]">
              <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
              <span>Validated Backup Preview: {importFileName}</span>
            </div>
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm">
              <div>
                <dt className="text-[var(--text-tertiary)]">Temple Name</dt>
                <dd className="font-medium text-[var(--text-primary)]">
                  {importResult.summary.templeName}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-tertiary)]">Events &amp; Categories</dt>
                <dd className="font-medium text-[var(--text-primary)]">
                  {importResult.summary.eventsCount} events · {importResult.summary.categoriesCount}{' '}
                  categories
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-tertiary)]">Gallery</dt>
                <dd className="font-medium text-[var(--text-primary)]">
                  {importResult.summary.albumsCount} albums ·{' '}
                  {importResult.summary.galleryImagesCount} photos
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-tertiary)]">Embedded Media Blobs</dt>
                <dd className="font-medium text-[var(--text-primary)]">
                  {importResult.summary.includesMediaBlobs
                    ? `${importResult.summary.mediaBlobsCount} uploaded photos included`
                    : 'Metadata only (no embedded blobs)'}
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-tertiary)]">Social / Contact Links</dt>
                <dd className="font-medium text-[var(--text-primary)]">
                  {importResult.summary.linksCount} links
                </dd>
              </div>
              <div>
                <dt className="text-[var(--text-tertiary)]">Exported At</dt>
                <dd className="font-medium text-[var(--text-primary)]">
                  {new Date(importResult.summary.exportedAt).toLocaleString()}
                </dd>
              </div>
            </dl>
            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                disabled={isProcessing}
                onClick={() => setConfirmImportOpen(true)}
                className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-md bg-[var(--accent-gold)] text-white text-sm font-medium hover:bg-[var(--accent-gold-hover)] cursor-pointer"
              >
                <span>Import &amp; Replace Local Data</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setImportResult(null);
                  setImportFileName('');
                }}
                className="min-h-[42px] px-4 py-2 rounded-md border border-[var(--border-strong)] text-sm text-[var(--text-primary)] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Reset Local Data */}
      <div className="rounded-sm border border-red-300 dark:border-red-900/70 bg-red-50/50 dark:bg-red-950/20 p-6 space-y-4">
        <div className="flex items-start gap-3">
          <AlertTriangle
            className="w-5 h-5 mt-0.5 text-red-700 dark:text-red-400 shrink-0"
            aria-hidden="true"
          />
          <div className="space-y-1">
            <h2 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              Reset Local Demonstration Data
            </h2>
            <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
              Clears all local browser changes, custom events, edited temple details, and uploaded
              gallery photographs stored in IndexedDB, restoring the initial verified seed content.
            </p>
          </div>
        </div>
        <button
          type="button"
          disabled={isProcessing}
          onClick={() => setConfirmResetOpen(true)}
          className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2 rounded-md border border-red-600 dark:border-red-700 bg-red-700 text-white text-sm font-medium hover:bg-red-800 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" aria-hidden="true" />
          <span>Reset All Local Data to Defaults</span>
        </button>
      </div>

      <ConfirmDialog
        isOpen={confirmImportOpen}
        title="Replace Current Local Data?"
        description="Importing this backup will overwrite your current local events, gallery metadata, temple information, social links, and settings in this browser."
        confirmLabel="Yes, Import Backup"
        destructive
        onCancel={() => setConfirmImportOpen(false)}
        onConfirm={handleConfirmImport}
      />

      <ConfirmDialog
        isOpen={confirmResetOpen}
        title="Reset Everything to Initial Sample Data?"
        description="This will permanently erase all locally created events, edits, and uploaded gallery photographs stored in this browser. Export a full backup first if you wish to keep your work."
        confirmLabel="Yes, Reset Local Data"
        destructive
        onCancel={() => setConfirmResetOpen(false)}
        onConfirm={handleConfirmReset}
      />
    </div>
  );
}
