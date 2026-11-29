# Hai Duc Buddhist Pagoda Website

Official web application prototype for **Hai Duc Buddhist Pagoda** in Regina, Saskatchewan, Canada (901 Cameron Street, Regina, SK S4T 2S5 · Phone: 306-565-0539).

## Overview

This static single-page web application presents Buddhist philosophy, Vietnamese Mahayana temple traditions, sample events with dedicated detail and registration preview pages, an "Add to Calendar" export (Google Calendar, Outlook Calendar, and `.ics` download in `America/Regina` time), a uniform 4:3 photo gallery with a full-screen viewer, visiting guidance, and location links.

- **Automatic Light & Dark Theme**: Defaults to **System** (`prefers-color-scheme`) for first-time visitors, updates live when OS theme changes, and lets visitors manually select **Light**, **Dark**, or **System** (persisted in `localStorage` under `hai-duc-visitor-theme`, separate from the admin site default `hai-duc-admin-default-theme`).
- **Interactive Calendar & Browser-Based Admin Panel (`/admin`)**: Includes a monthly public event calendar connected to a local browser-stored data layer (`IndexedDB` + `localStorage`) so temple reviewers can test adding events, uploading photos, editing temple information, configuring social links, and exporting/importing JSON backups without a backend server.
- **Routing**: Uses React Router (`BrowserRouter`) configured dynamically with Vite's `base` path and an auto-generated GitHub Pages `404.html` fallback so direct links, bookmarks, `#section` anchors, and browser refreshes work at any repository subpath.

## Technology Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite 8
- **Styling**: Tailwind CSS v4 (`@tailwindcss/vite`)
- **Routing**: React Router v7 (`react-router-dom`)
- **Icons**: `lucide-react` + inline brand SVGs
- **Interactive Map (Optional)**: `@vis.gl/react-google-maps`

## Prerequisites

- **Node.js** 20 or newer
- **npm** 10 or newer (bundled with Node.js)

## Local Development

1. Install dependencies:

   ```bash
   npm install
   ```

2. (Optional) Create a local environment file from `.env.example`:

   ```bash
   cp .env.example .env.local
   ```

3. Start the local development server on port 3000:

   ```bash
   npm run dev
   ```

4. Run TypeScript type-checking:

   ```bash
   npm run lint
   ```

## Production Build & Local Subpath Preview

Build for domain-root hosting (`/`):

```bash
npm run build
npm run preview
```

Build and test for a GitHub Pages project subpath (for example `/your-repo-name/`):

```bash
VITE_BASE_PATH="/your-repo-name/" npm run build
npm run preview
```

The production build outputs static files into `dist/`, including:

- Hashed JavaScript, CSS, and bundled photographs under `dist/assets/`
- `dist/CNAME` copied from `public/CNAME` (`pagoda.krusone.com`) for GitHub Pages custom domain binding
- `dist/404.html` generated automatically to match `VITE_BASE_PATH` for SPA deep-link routing
- `dist/.nojekyll` to ensure GitHub Pages serves all static files directly

## GitHub Repository, Custom Domain & GitHub Pages Deployment

The repository is configured for custom-domain hosting at **`https://pagoda.krusone.com/`** via `.github/workflows/deploy.yml` and `public/CNAME`. Production builds default to base path `/` for the custom domain, while preserving optional subpath override (`VITE_BASE_PATH="/hai-duc-buddhist-pagoda/"`) via local builds or manual workflow dispatch.

### 1. Push the project to GitHub

Push your changes to the `main` branch of `nileshrathod/hai-duc-buddhist-pagoda`:

```bash
git add .
git commit -m "Configure custom domain pagoda.krusone.com for GitHub Pages"
git push origin main
```

### 2. Configure DNS for `pagoda.krusone.com`

At your DNS provider for `krusone.com`, create the following DNS record:

- **Type**: `CNAME`
- **Host / Name**: `pagoda`
- **Value / Target**: `nileshrathod.github.io`
- **TTL**: Automatic / Default

### 3. Configure GitHub Pages Settings

In `nileshrathod/hai-duc-buddhist-pagoda` on GitHub:

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, confirm **GitHub Actions** is selected.
3. Under **Custom domain**, enter `pagoda.krusone.com` and click **Save**.
4. Once GitHub verifies DNS propagation and provisions the TLS certificate, enable **Enforce HTTPS**.
5. After custom domain activation, GitHub Pages automatically redirects `https://nileshrathod.github.io/hai-duc-buddhist-pagoda/` traffic to `https://pagoda.krusone.com/`.

### 4. Optional: Configure the Interactive Google Map

GitHub Pages hosts static browser files only and **cannot conceal private server-side secrets**. Any `VITE_*` variable is compiled into the public frontend JavaScript bundle.

- **Without an API key**: The website works cleanly out of the box and displays an address card with direct **Get Directions**, **Google Maps**, and **Call** links.
- **With an embedded Google Map**:
  1. Create a browser API key in Google Cloud Console with **Maps JavaScript API** and **Places API (New)** enabled.
  2. Restrict the key by **HTTP referrer** to allow `https://pagoda.krusone.com/*` (and `https://nileshrathod.github.io/*` if needed) and restrict API scope to those two APIs only.
  3. In GitHub, go to **Settings → Secrets and variables → Actions → Repository secrets** and add `VITE_GOOGLE_MAPS_API_KEY`.

### 5. Deploy Updates

Every push to `main` automatically runs type-checking, builds `dist/` with base path `/` for `pagoda.krusone.com`, and publishes the site. You can also trigger a manual build anytime from **Actions → Deploy to GitHub Pages → Run workflow** (with an optional `base_path` input).

## Browser-Based Admin Panel (`/admin`) & Local Persistence

The website includes a dedicated client-demonstration Admin Panel accessible directly at `/admin` (intentionally omitted from public visitor navigation and footer links).

### Capabilities Included

- **Dashboard Overview**: Live counts of events, categories, albums, photos, social channels, and estimated browser storage usage.
- **Events & Calendar Management**: Create, edit, search, filter, preview, and delete events (including weekly/monthly/annual recurrence, featured highlights, optional image upload, and configurable Buddhist event categories). Changes immediately update both the public Monthly Calendar and Event List in the same browser.
- **Gallery & Album Management**: Create/edit/delete albums, upload multiple photos (JPEG, PNG, WebP, GIF up to 8 MB each) stored as Blobs in browser IndexedDB, edit titles/captions/alt text, reorder photos, and choose album cover photos.
- **Temple Information**: Edit temple name, About Us text, temple history, Buddhism intro, address, phone, optional public email, optional visiting hours, Google Maps URLs, visitor guidance, and footer copy.
- **Contact & Social Media Management**: Add, edit, enable/disable, reorder, and assign placements (`header`, `footer`, `home`, `visit`, `contact`) for verified and future temple channels.
- **Appearance & Settings**: Set the site default theme (`System`, `Light`, `Dark`) without overwriting a visitor's personal manual theme override; configure an optional site-wide announcement banner; adjust gallery columns/captions and calendar defaults.
- **Data Import, Export & Reset**: Export lightweight structured JSON or a full portable JSON backup including base64-encoded IndexedDB gallery photos, validate & preview before importing, or reset local storage back to initial verified seed data.

### Browser-Local Storage Scope & Limitations

- **Single-Browser Persistence**: Structured site data and uploaded photo Blobs are stored locally inside the visitor's browser using **IndexedDB** (`hai_duc_pagoda_cms_v1`) and lightweight theme keys in **`localStorage`**.
- **No Cross-Device Sync or Public Publishing**: Edits survive page refreshes in the same browser profile on the same device, but **do not sync across devices** and **do not change the deployed website for other visitors**. Clearing browser site data removes local edits and uploaded photos.
- **Demonstration Access Gate Only**: The `/admin` access screen uses a session-only demonstration entry button (`sessionStorage`) rather than fake client-side passwords. It is **not** production authentication.

## Current Limitations & Future Production Upgrade Checklist

- **Demonstration Forms**: The Contact Us form, Event Registration form, and Donate preview run in client-side demonstration mode with no backend connected.
- **Sample Events & Placeholder Photography**: Sample event schedules and illustrative Vietnamese Buddhist temple photographs are labeled transparently so temple leadership can replace them with confirmed schedules and authorized photographs.
- **Unverified Channels**: Official visiting hours, an official email address, and official Facebook/YouTube channels have not been invented and remain blank/optional until entered by temple leadership.
- **Requirements for Production Launch**:
  1. **Backend API & Persistent Database** (e.g., PostgreSQL / Cloud SQL or Firestore) replacing the browser repository in `src/storage/siteStore.ts`.
  2. **Real Server-Side Authentication & Role-Based Access Control (RBAC)** protecting `/admin` and all write APIs with server-verified sessions/tokens.
  3. **Cloud Object Storage & CDN** (e.g., Cloud Storage / S3 / R2) with server-side image resizing, MIME validation, and virus/content scanning for gallery uploads.
  4. **Server-Side Form & Email Delivery** with spam/rate-limit protection for Contact inquiries and Event Registrations.
  5. **Automated Backups & Audit Logging** for temple administrators.
