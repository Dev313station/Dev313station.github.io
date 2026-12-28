# Dev313station.github.io

Personal homepage for **Dev313station** — a static, single-page site with no build step and no
external requests. English is the default; Arabic is available from the AR/EN toggle in the top bar.

Live at: https://dev313station.github.io

## What is here

| File | Purpose |
| --- | --- |
| `index.html` | The whole page: top bar (Projects · Books · Gallery · Links · Contact + EN/AR toggle), hero, sections, footer |
| `styles.css` | Theme adapted from Web Check (dark `#111211`, lime `#d6fb41`, dot grid, meteors, 3D layer stack), RTL rules |
| `i18n.js` | EN/AR dictionaries, `data-i18n` translation, `lang`/`dir` switching, `localStorage` key `dev313station.lang` |
| `site.js` | Mobile menu, active section tabs, language toggle wiring, background meteors |
| `assets/fonts/` | Locally bundled Hubot Sans, PT Mono and Noto Sans Arabic (SIL OFL) |
| `tests/site.test.mjs` | Node tests: i18n key parity, tabs/toggle/brand, no external resources, local assets, RTL, project cards |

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
```

## Publishing

GitHub Pages serves this repository from `main` / root. Pushing to `main` publishes automatically.

## Credits and license

- Theme, dot-grid/meteor background and 3D layer-stack idea adapted from
  [Web Check](https://github.com/lissy93/web-check) by Alicia Sykes (MIT).
- Fonts: Hubot Sans, PT Mono and Noto Sans Arabic (SIL Open Font License), bundled locally.

Site code and content: © 2026 Dev313station.
