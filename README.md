# Hai Duc Buddhist Pagoda Website

Official web application prototype for **Hai Duc Buddhist Pagoda** in Regina, Saskatchewan, Canada (901 Cameron Street, Regina, SK S4T 2S5 · Phone: 306-565-0539).

## Overview

This static single-page web application presents Buddhist philosophy, Vietnamese Mahayana temple traditions, sample events with dedicated detail and registration preview pages, an "Add to Calendar" export (Google Calendar, Outlook Calendar, and `.ics` download in `America/Regina` time), a uniform 4:3 photo gallery with a full-screen viewer, visiting guidance, and location links.

- **Default Theme**: Opens in Light Mode for first-time visitors, with a Dark Mode toggle persisted locally via `localStorage` (`hai-duc-theme`).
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
- `dist/404.html` generated automatically to match `VITE_BASE_PATH` for SPA deep-link routing
- `dist/.nojekyll` to ensure GitHub Pages serves all static files directly

## GitHub Repository & GitHub Pages Deployment

The repository includes `.github/workflows/deploy.yml`, which automatically detects the repository's GitHub Pages base path using `actions/configure-pages@v5` (no username or repository name is hardcoded).

### 1. Push the project to GitHub

Create a new public repository on GitHub, then push your local project to the `main` branch:

```bash
git init
git add .
git commit -m "Initial commit: Hai Duc Buddhist Pagoda website"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

*(If your default branch uses a name other than `main`, update the branch name under `on.push.branches` in `.github/workflows/deploy.yml`.)*

### 2. Configure GitHub Pages Settings

In your GitHub repository:

1. Go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Save the setting (if prompted).

### 3. Optional: Configure the Interactive Google Map

GitHub Pages hosts static browser files only and **cannot conceal private server-side secrets**. Any `VITE_*` variable is compiled into the public frontend JavaScript bundle.

- **Without an API key**: The website works cleanly out of the box and displays an address card with direct **Get Directions**, **Google Maps**, and **Call** links.
- **With an embedded Google Map**:
  1. Create a browser API key in Google Cloud Console with **Maps JavaScript API** and **Places API (New)** enabled.
  2. Restrict the key by **HTTP referrer** to your GitHub Pages domain (e.g., `https://YOUR_USERNAME.github.io/*`) and restrict API scope to those two APIs only.
  3. In GitHub, go to **Settings → Secrets and variables → Actions → Repository secrets** and add `VITE_GOOGLE_MAPS_API_KEY`.

### 4. Deploy Updates

Every push to `main` automatically runs type-checking, builds `dist/` with the exact GitHub Pages base path, and publishes the site. You can also trigger a manual build anytime from the **Actions → Deploy to GitHub Pages → Run workflow** button.

## Current Limitations & Prototype Notices

- **Demonstration Forms**: The Contact Us form, Event Registration form, and Donate preview currently run in client-side demonstration mode with no backend connected. No messages, RSVPs, or payments are transmitted or stored remotely. Connecting live submissions requires an approved backend API or form service configured separately (and any secret server credentials must live on a backend service, never in GitHub Pages frontend code).
- **Sample Events & Placeholder Photography**: Sample event schedules and illustrative Vietnamese Buddhist temple photographs are labeled transparently throughout the UI so temple leadership can replace them with confirmed schedules and authorized photographs (`src/assets/images/` and `src/data/`).
- **Unverified Channels**: Official visiting hours, an official email address, and an official Facebook page have not been invented. Optional slots exist in `src/data/siteConfig.ts` (`verifiedEmail` and `links.facebookPage`) so temple leadership can populate them once verified.
