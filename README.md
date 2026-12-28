# Dev313station.github.io

Personal homepage for **Dev313station** — a static, single-page site with no build step and no
external requests. English is the default; Arabic is available from the AR/EN toggle in the top bar
(and is auto-selected when the browser language is Arabic).

Live at: https://dev313station.github.io

## What is here

| File | Purpose |
| --- | --- |
| `index.html` | The whole page: top bar (Projects · Books · Gallery · Links · Awesome · Localhosting · Contact + theme, command-palette and EN/AR controls), hero, sections, footer, palette, toast |
| `styles.css` | Theme adapted from Web Check (dark `#111211`, lime `#d6fb41`, dot grid, meteors, 3D layer stack) plus a light theme, RTL rules |
| `i18n.js` | EN/AR dictionaries, `data-i18n` translation (text, aria-label, title, placeholder), `lang`/`dir` switching, `localStorage` key `dev313station.lang` |
| `site.js` | Mobile menu, active section tabs, language toggle, theme toggle, instant link filters, Ctrl+K command palette, copy-email button, scroll progress, back-to-top, service worker |
| `assets/fonts/` | Locally bundled Hubot Sans, PT Mono and Noto Sans Arabic (SIL OFL) |
| `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` | PWA support: installable app metadata and an offline cache-first service worker |
| `og-image.png` | 1200×630 social preview image (Open Graph / Twitter card) |
| `robots.txt`, `sitemap.xml` | Search-engine metadata |
| `tests/site.test.mjs` | Node tests: i18n key parity, 7 tabs, external-link policy, link sections and uniqueness, filters, theme, palette, favorites, share/QR, 404, print, compact view, link checker, `?lang=`, PWA, SEO, no external resources, RTL, project cards |
| `404.html` | Custom not-found page (same theme, bilingual, searches the site via `/?q=`) |
| `assets/qr-home.png` | Local QR code for https://dev313station.github.io/ (shown by the share dialog) |
| `scripts/check-links.mjs` | Node link checker for every external URL in `index.html` (fails loudly on dead links) |
| `.github/workflows/link-check.yml` | Weekly + manual GitHub Actions run of `node scripts/check-links.mjs` |

## Features

- **55 curated links** across three sections (Links 27, Awesome 12, Localhosting 16), each with a
  live instant filter (or press `/` to focus the first one).
- **Every external link opens in a new tab** (`target="_blank" rel="noopener noreferrer"`); internal
  anchors and `mailto:` links stay in the current tab.
- **Light / dark theme** toggle (`localStorage` key `dev313station.theme`).
- **Command palette** with `Ctrl+K` / `⌘K`: jump to sections, open links, toggle theme or language,
  copy the email address (arrow keys + Enter/Esc supported). Type `>` for commands only (theme,
  language, share, QR, print, compact view), `@` for sections only; the palette remembers the last
  links you opened (`dev313station.palette.recent`).
- **Share button + QR dialog** in the hero: uses the Web Share API when available, otherwise opens a
  local QR code with a copy-link button.
- **Personal favorites**: a star on every link card (`dev313station.favorites` in `localStorage`)
  plus a "Favorites only" toggle in each of the three link sections.
- **Compact view** (`dev313station.density`): smaller cards with one-line descriptions, toggled from
  the palette.
- **Print / PDF** stylesheet: hides navigation and controls, prints cards with their full URLs
  (also available from the palette).
- **Shareable language**: `?lang=ar` / `?lang=en` plus `hreflang` alternates; switching language
  updates the query string.
- **Custom 404 page** with the same theme, a search form (`/?q=…`) and quick links to sections; the
  home page applies `?q=` to all three link filters.
- **Link checker** (`node scripts/check-links.mjs`) scans `index.html` and exits non-zero on real
  failures; GitHub Actions runs it weekly and on demand.
- **Copy email** button on the contact card with a toast confirmation.
- Scroll progress bar, back-to-top button, hero link counter and a "last updated" line in the footer.

## Editing content

- **Books / Gallery:** replace the placeholder cards in `index.html` and drop real images into
  `assets/` (the gallery tiles currently show `assets/gallery-N.*` captions as a guide).
- **Text:** change the English string and its Arabic pair in `i18n.js` (keys must exist in both
  dictionaries; the test enforces this).
- **Add a project:** copy one `<article class="card">` block; use a real GitHub link or the
  `projects.soon` badge for unpublished projects.

## Local preview and tests

```bash
python3 -m http.server 8000 --bind 127.0.0.1
node --test tests/site.test.mjs
node scripts/check-links.mjs
```

## Publishing

GitHub Pages serves this repository from `main` / root. Pushing to `main` publishes automatically.

## Credits and license

- Theme, dot-grid/meteor background and 3D layer-stack idea adapted from
  [Web Check](https://github.com/lissy93/web-check) by Alicia Sykes (MIT).
- Fonts: Hubot Sans, PT Mono and Noto Sans Arabic (SIL Open Font License), bundled locally.

Site code and content: © 2026 Dev313station.
