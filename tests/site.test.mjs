import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(join(root, file), 'utf8');

const html = read('index.html');
const css = read('styles.css');
const i18nSource = read('i18n.js');
const siteSource = read('site.js');
const readme = read('README.md');

/** Load the browser i18n script with stubbed globals and return its exports. */
function loadI18n() {
  const win = {};
  const undefinedDocument = undefined;
  const factory = new Function(
    'window',
    'document',
    `${i18nSource}\nreturn { dict: window.D313_I18N, api: window.D313i18n, win: window };`,
  );
  return factory(win, undefinedDocument);
}

const { dict, api, win } = loadI18n();

function attrValues(source, attr) {
  const re = new RegExp(`${attr}="([^"]+)"`, 'g');
  const found = [];
  let match;
  while ((match = re.exec(source))) found.push(match[1]);
  return found;
}

function anchorTags(source) {
  return source.match(/<a\b[^>]*>/g) || [];
}

function section(id) {
  return html.match(new RegExp(`<section[^>]*id="${id}"[\\s\\S]*?<\\/section>`))[0];
}

function assertExternalLinks(sectionHtml, name) {
  for (const tag of anchorTags(sectionHtml)) {
    const href = (tag.match(/href="([^"]+)"/) || [])[1] || '';
    if (!/^https:\/\//.test(href)) continue;
    assert.match(tag, /target="_blank"/, `${name}: missing target="_blank" for ${href}`);
    assert.match(tag, /rel="noopener noreferrer"/, `${name}: missing rel for ${href}`);
  }
}

test('index.html: English default, UTF-8, RTL-ready document', () => {
  assert.match(html, /^<!DOCTYPE html>/);
  assert.match(html, /<html lang="en" dir="ltr" data-theme="dark"/);
  assert.match(html, /<meta charset="UTF-8"/);
  assert.match(html, /<meta name="viewport"/);
  assert.match(read('favicon.svg'), /^<svg [^>]*xmlns="http:\/\/www\.w3\.org\/2000\/svg"/);
  assert.ok(existsSync(join(root, '.nojekyll')), '.nojekyll must exist for GitHub Pages');
});

test('brand is consistently Dev313station everywhere', () => {
  const email = 'Dev.station.313@protonmail.com';
  const files = ['index.html', 'styles.css', 'i18n.js', 'site.js', 'README.md', 'favicon.svg'];
  for (const file of files) {
    const content = read(file).split(email).join('EMAIL');
    assert.doesNotMatch(content, /Dev313-station/, `${file} must not use Dev313-station`);
    assert.doesNotMatch(content, /Dev\.station\.313/, `${file} must not use Dev.station.313`);
  }
  assert.match(html, /Dev313station/);
  assert.match(html, /<span class="brand-dev">Dev<\/span><span class="brand-313">313station<\/span>/);
  assert.equal(dict.en['footer.rights'], '© 2026 Dev313station');
});

test('top bar: brand, seven tabs in order and controls', () => {
  const nav = html.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)[0];
  const order = ['projects', 'books', 'gallery', 'links', 'awesome', 'localhosting', 'contact'];
  for (const id of order) {
    assert.match(nav, new RegExp(`href="#${id}"`), `missing nav link for #${id}`);
  }
  const positions = order.map((id) => nav.indexOf(`href="#${id}"`));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'nav tabs out of order');
  assert.equal(dict.en['nav.links'], 'Links');
  assert.match(dict.ar['nav.links'], /[\u0600-\u06FF]/);
  assert.equal(dict.en['nav.awesome'], 'Awesome');
  assert.match(dict.ar['nav.awesome'], /[\u0600-\u06FF]/);
  assert.equal(dict.en['nav.localhosting'], 'Localhosting');
  assert.match(dict.ar['nav.localhosting'], /[\u0600-\u06FF]/);
  assert.match(nav, /id="langToggle"/);
  assert.match(nav, /data-i18n-aria-label="nav\.langToggle"/);
  assert.match(nav, /data-i18n="nav\.langTarget"/);
  assert.match(nav, /id="themeToggle"/);
  assert.match(nav, /data-i18n-aria-label="nav\.theme"/);
  const header = html.match(/<header class="site-header"[\s\S]*?<\/header>/)[0];
  assert.doesNotMatch(nav, /id="paletteButton"/);
  assert.match(header, /id="paletteButton"/);
  assert.match(header, /class="header-search"/);
  assert.match(header, /data-i18n-aria-label="palette\.open"/);
  assert.match(header, /data-i18n="palette\.trigger"/);
  assert.match(header, /class="header-search-kbd"/);
  const brandPos = header.indexOf('class="brand"');
  const searchPos = header.indexOf('id="paletteButton"');
  const navPos = header.indexOf('class="site-nav"');
  assert.ok(brandPos < searchPos && searchPos < navPos, 'search button sits between brand and nav');
  assert.equal(dict.en['palette.trigger'], 'Search links…');
  assert.match(dict.ar['palette.trigger'], /[\u0600-\u06FF]/);
  assert.match(css, /\.header-search\s*\{/);
  assert.equal(dict.en['nav.langTarget'], 'العربية');
  assert.equal(dict.ar['nav.langTarget'], 'English');
  assert.equal(api.DEFAULT_LANG, 'en');
  assert.equal(api.STORAGE_KEY, 'dev313station.lang');
  assert.equal(win.D313_I18N, dict);
});

test('every section and tab target exists in order', () => {
  for (const id of ['projects', 'books', 'gallery', 'links', 'awesome', 'localhosting', 'contact']) {
    assert.match(html, new RegExp(`<section[^>]*id="${id}"`), `missing section #${id}`);
  }
  const order = ['gallery', 'links', 'awesome', 'localhosting', 'contact'];
  const positions = order.map((id) => html.indexOf(`id="${id}"`));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'sections out of order');
  assert.match(html, /<main id="main">/);
  const ids = attrValues(html, 'id');
  assert.equal(new Set(ids).size, ids.length, 'duplicate ids found');
  for (const anchor of attrValues(html, 'href').filter((href) => href.startsWith('#'))) {
    assert.ok(ids.includes(anchor.slice(1)), `broken internal anchor ${anchor}`);
  }
  for (const label of attrValues(html, 'aria-labelledby')) {
    assert.ok(ids.includes(label), `aria-labelledby points to missing id ${label}`);
  }
});

test('i18n dictionaries: EN and AR have identical, non-empty keys', () => {
  const enKeys = Object.keys(dict.en).sort();
  const arKeys = Object.keys(dict.ar).sort();
  assert.deepEqual(arKeys, enKeys);
  assert.ok(enKeys.length >= 120, 'expected a complete dictionary');
  for (const key of enKeys) {
    assert.equal(typeof dict.en[key], 'string');
    assert.equal(typeof dict.ar[key], 'string');
    assert.ok(dict.en[key].trim().length > 0, `empty EN value for ${key}`);
    assert.ok(dict.ar[key].trim().length > 0, `empty AR value for ${key}`);
  }
  for (const key of ['nav.projects', 'nav.books', 'hero.headline', 'projects.soon', 'footer.arabic']) {
    assert.match(dict.ar[key], /[\u0600-\u06FF]/, `${key} AR value must contain Arabic`);
  }
});

test('every data-i18n key in the markup is translated', () => {
  const keys = attrValues(html, 'data-i18n');
  const ariaKeys = attrValues(html, 'data-i18n-aria-label');
  const placeholderKeys = attrValues(html, 'data-i18n-placeholder');
  assert.ok(keys.length > 60, 'expected translatable markup');
  assert.ok(placeholderKeys.length >= 4, 'expected translated placeholders');
  for (const key of [...keys, ...ariaKeys, ...placeholderKeys]) {
    assert.ok(key in dict.en, `missing EN key: ${key}`);
    assert.ok(key in dict.ar, `missing AR key: ${key}`);
  }
  assert.equal(api.t('en', 'nav.projects'), 'Projects');
  assert.equal(api.t('ar', 'nav.projects'), 'المشاريع');
  assert.equal(api.t('ar', 'does.not.exist'), 'does.not.exist');
  assert.equal(api.normalize('fr'), 'en');
  assert.equal(api.normalize('ar'), 'ar');
  assert.match(i18nSource, /data-i18n-placeholder/);
});

test('language switch: pre-paint script, dir=rtl, persisted choice', () => {
  assert.match(html, /localStorage\.getItem\('dev313station\.lang'\)/);
  assert.match(html, /lang !== 'ar'/);
  assert.match(html, /navigator\.language/);
  assert.match(i18nSource, /navigator\.language/);
  assert.match(i18nSource, /html\.dir = next === 'ar' \? 'rtl' : 'ltr'/);
  assert.match(i18nSource, /localStorage\.setItem\(STORAGE_KEY, next\)/);
  assert.match(siteSource, /D313i18n\.toggle\(\)/);
});

test('no external resources or trackers (self-contained page)', () => {
  assert.doesNotMatch(html, /<script[^>]+src="https?:/);
  assert.doesNotMatch(html, /<link(?![^>]*\brel="alternate")[^>]+href="https?:/);
  assert.doesNotMatch(html, /<img[^>]+src="https?:/);
  assert.doesNotMatch(html, /@import/);
  assert.doesNotMatch(html, /fonts\.googleapis|cdn\.|unpkg|jsdelivr|plausible|analytics/i);
  assert.doesNotMatch(css, /url\(\s*['"]?https?:/);
  assert.doesNotMatch(css, /@import/);
  assert.doesNotMatch(i18nSource, /fetch\(|XMLHttpRequest|sendBeacon/);
  assert.doesNotMatch(siteSource, /fetch\(|XMLHttpRequest|sendBeacon/);
  assert.doesNotMatch(html, /\son[a-z]+="/, 'no inline event handlers');
});

test('local assets referenced by HTML and CSS exist', () => {
  const files = new Set();
  for (const attr of ['src', 'href']) {
    for (const value of attrValues(html, attr)) {
      if (/^(https?:|#|mailto:)/.test(value)) continue;
      files.add(value);
    }
  }
  const urlRe = /url\(\s*['"]?([^'")]+)['"]?\s*\)/g;
  let match;
  while ((match = urlRe.exec(css))) {
    if (!match[1].startsWith('data:')) files.add(match[1]);
  }
  assert.ok(files.has('styles.css'));
  assert.ok(files.has('i18n.js'));
  assert.ok(files.has('site.js'));
  assert.ok(files.has('favicon.svg'));
  assert.ok(files.has('manifest.webmanifest'));
  for (const file of files) {
    assert.ok(existsSync(join(root, file)), `missing local asset: ${file}`);
  }
});

test('project cards: English names, links and unpublished Web Analysis', () => {
  assert.match(html, /<h3>Defense Panel<\/h3>/);
  assert.match(html, /<h3>Cloak Panel<\/h3>/);
  assert.match(html, /<h3>Web Analysis<\/h3>/);
  assert.match(html, /href="https:\/\/github\.com\/Dev313station\/Defense-Panel"/);
  assert.match(html, /href="https:\/\/github\.com\/Dev313station\/Cloak-Panel"/);
  const webAnalysisCard = html
    .split('<article')
    .find((chunk) => chunk.includes('<h3>Web Analysis</h3>'));
  assert.ok(webAnalysisCard, 'Web Analysis card missing');
  assert.match(webAnalysisCard, /data-i18n="projects\.soon"/);
  assert.doesNotMatch(webAnalysisCard, /card-link-card|href="https?:/, 'unpublished project must not link out');
  assert.match(html, /data-i18n="projects\.arabicNote"/);
  assert.match(dict.en['projects.arabicNote'], /Arabic UI is supported inside each project/);
});

test('contact section exposes the email address, mailto link and copy button', () => {
  const email = 'Dev.station.313@protonmail.com';
  const contact = section('contact');
  assert.ok(contact.includes(`href="mailto:${email}"`), 'mailto link missing from contact section');
  assert.ok(contact.includes(`<span>${email}</span>`), 'visible email address missing');
  assert.match(contact, /data-i18n="contact\.emailTitle"/);
  assert.match(contact, /data-i18n="contact\.emailDesc"/);
  assert.match(contact, new RegExp(`data-copy-email="${email.replace(/\./g, '\\.')}"`));
  assert.match(contact, /data-i18n="contact\.copyEmail"/);
  assert.match(html, /id="toast"/);
  assert.match(html, /role="status"/);
  assert.match(html, /data-i18n="contact\.emailCopied"/);
  assert.match(dict.en['contact.intro'], /email me directly/);
  assert.match(dict.ar['contact.intro'], /البريد الإلكتروني/);
  assert.equal(dict.en['contact.emailTitle'], 'Email');
  assert.match(dict.ar['contact.emailTitle'], /[\u0600-\u06FF]/);
  assert.equal(dict.en['contact.emailCopied'], 'Email copied to clipboard');
  assert.match(siteSource, /navigator\.clipboard/);
  assert.match(siteSource, /data-copy-email/);
});

test('links section: curated external sites grouped in four categories', () => {
  const links = section('links');
  const hrefs = attrValues(links, 'href');
  assert.ok(hrefs.length >= 25, `expected at least 25 curated links, got ${hrefs.length}`);
  assert.equal(new Set(hrefs).size, hrefs.length, 'duplicate link URLs');
  for (const href of hrefs) {
    assert.match(href, /^https:\/\//, `link must be https: ${href}`);
  }
  assertExternalLinks(links, 'links');
  const cards = links.match(/class="link-card"/g) || [];
  assert.equal(cards.length, hrefs.length, 'every link is a link-card');
  for (const [slug, key] of [
    ['openSource', 'links.openSource'],
    ['ai', 'links.ai'],
    ['security', 'links.security'],
    ['github', 'links.github'],
  ]) {
    assert.match(links, new RegExp(`data-i18n="${key.replace('.', '\\.')}"`), `missing group ${slug}`);
    assert.ok(dict.en[key] && dict.ar[key], `missing translation for ${key}`);
  }
  for (const domain of [
    'https://distrowatch.com/',
    'https://openrouter.ai/',
    'https://huggingface.co/',
    'https://thehackernews.com/',
    'https://git.hiwiki.org/en',
    'https://owasp.org/',
    'https://attack.mitre.org/',
    'https://nvd.nist.gov/',
  ]) {
    assert.ok(hrefs.includes(domain), `missing curated site ${domain}`);
  }
  for (const repo of [
    'codecrafters-io/build-your-own-x',
    'public-apis/public-apis',
    'freeCodeCamp/freeCodeCamp',
    'donnemartin/system-design-primer',
    'torvalds/linux',
  ]) {
    assert.ok(
      hrefs.includes(`https://github.com/${repo}`),
      `missing starred repository ${repo}`,
    );
  }
  const descKeys = attrValues(links, 'data-i18n').filter((key) => key.endsWith('.desc'));
  assert.ok(descKeys.length >= 25, 'each link card should have a translated description');
});

test('awesome section: curated awesome lists', () => {
  const awesome = section('awesome');
  const hrefs = attrValues(awesome, 'href');
  assert.ok(hrefs.length >= 10, `expected at least 10 awesome lists, got ${hrefs.length}`);
  assert.equal(new Set(hrefs).size, hrefs.length, 'duplicate awesome URLs');
  for (const href of hrefs) {
    assert.match(href, /^https:\/\//, `link must be https: ${href}`);
  }
  assertExternalLinks(awesome, 'awesome');
  assert.equal((awesome.match(/class="link-card"/g) || []).length, hrefs.length);
  for (const repo of [
    'sindresorhus/awesome',
    'vinta/awesome-python',
    'trimstray/the-book-of-secret-knowledge',
    'avelino/awesome-go',
    'Hack-with-Github/Awesome-Hacking',
    'enaqx/awesome-react',
    'rust-unofficial/awesome-rust',
  ]) {
    assert.ok(hrefs.includes(`https://github.com/${repo}`), `missing awesome list ${repo}`);
  }
  assert.equal((awesome.match(/class="link-stars"/g) || []).length, hrefs.length, 'every card shows stars');
  for (const key of ['awesome.eyebrow', 'awesome.title', 'awesome.intro', 'awesome.group', 'awesome.groupDesc', 'awesome.note']) {
    assert.ok(dict.en[key] && dict.ar[key], `missing translation for ${key}`);
  }
  const descKeys = attrValues(awesome, 'data-i18n').filter((key) => key.endsWith('.desc'));
  assert.ok(descKeys.length >= hrefs.length, 'each awesome card should have a translated description');
});

test('localhosting section: free self-hosted services run locally', () => {
  const local = section('localhosting');
  const hrefs = attrValues(local, 'href');
  assert.ok(hrefs.length >= 14, `expected at least 14 self-hosted apps, got ${hrefs.length}`);
  assert.equal(new Set(hrefs).size, hrefs.length, 'duplicate localhosting URLs');
  for (const href of hrefs) {
    assert.match(href, /^https:\/\//, `link must be https: ${href}`);
  }
  assertExternalLinks(local, 'localhosting');
  assert.equal((local.match(/class="link-card"/g) || []).length, hrefs.length);
  for (const repo of [
    'awesome-selfhosted/awesome-selfhosted',
    'open-webui/open-webui',
    'immich-app/immich',
    'louislam/uptime-kuma',
    'coollabsio/coolify',
    'dani-garcia/vaultwarden',
    'pi-hole/pi-hole',
    'jellyfin/jellyfin',
    'go-gitea/gitea',
    'paperless-ngx/paperless-ngx',
    'nextcloud/server',
    'home-assistant/core',
    'Stirling-Tools/Stirling-PDF',
    'n8n-io/n8n',
  ]) {
    assert.ok(hrefs.includes(`https://github.com/${repo}`), `missing self-hosted app ${repo}`);
  }
  assert.equal((local.match(/class="link-stars"/g) || []).length, hrefs.length, 'every card shows stars');
  for (const key of [
    'localhosting.eyebrow',
    'localhosting.title',
    'localhosting.intro',
    'localhosting.group',
    'localhosting.groupDesc',
    'localhosting.note',
  ]) {
    assert.ok(dict.en[key] && dict.ar[key], `missing translation for ${key}`);
  }
  const descKeys = attrValues(local, 'data-i18n').filter((key) => key.endsWith('.desc'));
  assert.ok(descKeys.length >= hrefs.length, 'each localhosting card should have a translated description');
});

test('no duplicate curated links across the three link sections', () => {
  const hrefs = ['links', 'awesome', 'localhosting'].flatMap((id) => attrValues(section(id), 'href'));
  assert.equal(new Set(hrefs).size, hrefs.length, 'duplicate link URLs across sections');
});

test('every external link opens in a new tab; internal links and mailto stay', () => {
  let external = 0;
  for (const tag of anchorTags(html)) {
    const href = (tag.match(/href="([^"]+)"/) || [])[1] || '';
    if (/^https:\/\//.test(href)) {
      external++;
      assert.match(tag, /target="_blank"/, `external link missing target="_blank": ${href}`);
      assert.match(tag, /rel="noopener noreferrer"/, `external link missing rel: ${href}`);
    } else if (/^(#|mailto:)/.test(href)) {
      assert.doesNotMatch(tag, /target="_blank"/, `internal link must stay in tab: ${href}`);
    }
  }
  assert.ok(external >= 45, `expected many external links, got ${external}`);
});

test('filter controls: instant search in every link section', () => {
  for (const id of ['links', 'awesome', 'localhosting']) {
    const sec = section(id);
    assert.match(sec, /data-filter-input/, `${id} missing filter input`);
    assert.match(sec, /data-i18n-placeholder="links\.filterPlaceholder"/, `${id} missing placeholder`);
    assert.match(sec, /data-i18n-aria-label="links\.filterLabel"/, `${id} missing aria label`);
    assert.match(sec, /class="filter-empty"/, `${id} missing empty state`);
  }
  assert.ok(dict.en['links.filterPlaceholder'] && dict.ar['links.filterPlaceholder']);
  assert.ok(dict.en['links.filterLabel'] && dict.ar['links.filterLabel']);
  assert.ok(dict.en['links.filterEmpty'] && dict.ar['links.filterEmpty']);
  assert.match(siteSource, /initFilters/);
  assert.match(siteSource, /data-filter-input/);
});

test('theme toggle: light and dark with persisted choice', () => {
  assert.match(html, /data-theme="dark"/);
  assert.match(html, /dev313station\.theme/);
  assert.match(css, /html\[data-theme='light'\]/);
  assert.match(css, /color-scheme:\s*light/);
  assert.ok(dict.en['nav.theme'] && dict.ar['nav.theme']);
  assert.match(siteSource, /initTheme/);
  assert.match(siteSource, /dev313station\.theme/);
});

test('command palette: Ctrl+K dialog with keyboard controls', () => {
  assert.match(html, /id="palette"/);
  assert.match(html, /aria-modal="true"/);
  assert.match(html, /id="paletteInput"/);
  assert.match(html, /id="paletteList"/);
  assert.match(html, /id="paletteButton"/);
  assert.match(html, /data-i18n-placeholder="palette\.placeholder"/);
  for (const key of ['palette.placeholder', 'palette.empty', 'palette.hint', 'palette.open']) {
    assert.ok(dict.en[key] && dict.ar[key], `missing ${key}`);
  }
  for (const hook of ['initPalette', 'ArrowDown', 'ArrowUp', 'Escape', 'ctrlKey', 'metaKey']) {
    assert.ok(siteSource.includes(hook), `palette script missing ${hook}`);
  }
});

test('scroll progress, back-to-top, language detection, stats and updated date', () => {
  assert.match(html, /id="scrollProgress"/);
  assert.match(html, /id="backToTop"/);
  assert.match(html, /data-i18n-aria-label="a11y\.backToTop"/);
  assert.match(siteSource, /initScrollProgress/);
  assert.match(siteSource, /initBackToTop/);
  assert.match(html, /data-i18n="hero\.stat4Label"/);
  assert.match(html, /data-i18n="hero\.stat4Value"/);
  const totalLinks = (html.match(/class="link-card"/g) || []).length;
  assert.equal(dict.en['hero.stat4Value'], String(totalLinks));
  assert.equal(dict.ar['hero.stat4Value'], String(totalLinks));
  assert.match(html, /data-i18n="footer\.updated"/);
  assert.match(dict.en['footer.updated'], /2026/);
  assert.match(dict.ar['footer.updated'], /[\u0600-\u06FF]/);
});

test('PWA: manifest, icons and offline service worker', () => {
  assert.match(html, /<link rel="manifest" href="manifest\.webmanifest"/);
  const manifest = JSON.parse(read('manifest.webmanifest'));
  assert.equal(manifest.short_name, 'Dev313station');
  assert.equal(manifest.display, 'standalone');
  assert.equal(manifest.start_url, '/');
  assert.ok(manifest.icons.some((icon) => icon.sizes === '192x192'));
  assert.ok(manifest.icons.some((icon) => icon.sizes === '512x512'));
  for (const icon of manifest.icons) {
    assert.ok(existsSync(join(root, icon.src)), `missing icon ${icon.src}`);
  }
  assert.ok(existsSync(join(root, 'sw.js')));
  const sw = read('sw.js');
  assert.match(sw, /caches\.open/);
  assert.match(sw, /addEventListener\('fetch'/);
  assert.match(siteSource, /serviceWorker\.register\(/);
  assert.match(siteSource, /initServiceWorker/);
});

test('SEO: Open Graph image, structured data, sitemap and robots', () => {
  assert.match(
    html,
    /property="og:image" content="https:\/\/dev313station\.github\.io\/og-image\.png"/,
  );
  assert.match(html, /property="og:url" content="https:\/\/dev313station\.github\.io\/"/);
  assert.match(html, /name="twitter:card" content="summary_large_image"/);
  const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
  assert.ok(ld, 'JSON-LD script missing');
  assert.doesNotThrow(() => JSON.parse(ld[1]), 'JSON-LD must be valid JSON');
  assert.ok(existsSync(join(root, 'og-image.png')));
  assert.ok(statSync(join(root, 'og-image.png')).size > 5000, 'og-image.png looks empty');
  const sitemap = read('sitemap.xml');
  assert.match(sitemap, /<loc>https:\/\/dev313station\.github\.io\/<\/loc>/);
  const robots = read('robots.txt');
  assert.match(robots, /Sitemap: https:\/\/dev313station\.github\.io\/sitemap\.xml/);
});

test('books and gallery hold visible placeholders', () => {
  const books = section('books');
  assert.equal((books.match(/data-i18n="books\.placeholderTitle"/g) || []).length, 3);
  const gallery = section('gallery');
  assert.equal((gallery.match(/class="gallery-tile"/g) || []).length, 6);
});

test('theme tokens copied from Web Check', () => {
  for (const token of ['#d6fb41', '#111211', '#171717', '#242524', '--font-mono', '--font-sans']) {
    assert.ok(css.includes(token), `missing theme token ${token}`);
  }
  assert.match(css, /@font-face[\s\S]*Hubot Sans/);
  assert.match(css, /Noto Sans Arabic/);
  assert.match(css, /\.layer-stack/);
  assert.match(css, /@keyframes stack-scan/);
  assert.match(css, /\.meteor/);
  assert.match(css, /prefers-reduced-motion/);
});

test('RTL and Arabic typography are handled in CSS', () => {
  assert.match(css, /html\[lang='ar'\]/);
  for (const logical of ['margin-inline', 'padding-inline', 'inset-inline']) {
    assert.ok(css.includes(logical), `expected logical property ${logical}`);
  }
  assert.match(css, /text-align:\s*start/);
  assert.match(css, /scaleX\(-1\)/, 'card arrows should flip in RTL');
});

test('footer credits the Web Check theme (MIT)', () => {
  assert.match(html, /data-i18n="footer\.theme"/);
  assert.match(dict.en['footer.theme'], /Web Check by Alicia Sykes \(MIT\)/);
  assert.match(dict.ar['footer.theme'], /Web Check/);
  assert.match(html, /href="https:\/\/github\.com\/lissy93\/web-check"/);
  assert.match(readme, /lissy93\/web-check/);
  assert.match(readme, /MIT/);
});

test('J: command palette supports > commands, @ sections and recent history', () => {
  assert.match(siteSource, /dev313station\.palette\.recent/);
  assert.match(siteSource, /startsWith\('>'\)/);
  assert.match(siteSource, /startsWith\('@'\)/);
  for (const key of ['palette.recent', 'palette.share', 'palette.print', 'palette.density', 'palette.qr']) {
    assert.ok(dict.en[key] && dict.ar[key], `missing ${key}`);
  }
});

test('K: share button, QR dialog and local QR asset', () => {
  assert.match(html, /id="shareButton"/);
  assert.match(html, /data-i18n="hero\.ctaShare"/);
  assert.match(html, /id="qrDialog"/);
  assert.match(html, /id="qrDialog"[^>]*aria-modal="true"|aria-modal="true"[^>]*id="qrDialog"/);
  assert.match(html, /id="qrCopyLink"/);
  assert.match(html, /id="qrClose"/);
  assert.match(html, /<img[^>]+src="assets\/qr-home\.png"/);
  assert.ok(existsSync(join(root, 'assets/qr-home.png')));
  assert.ok(statSync(join(root, 'assets/qr-home.png')).size > 1000, 'qr image looks empty');
  assert.match(siteSource, /navigator\.share/);
  assert.match(siteSource, /qrDialog/);
  assert.match(css, /\.qr-panel\s*\{/);
  for (const key of ['hero.ctaShare', 'share.copied', 'share.qrTitle', 'share.copyLink', 'share.close']) {
    assert.ok(dict.en[key] && dict.ar[key], `missing ${key}`);
  }
});

test('L: favorites star per card, filters and favorites-only toggle', () => {
  assert.match(siteSource, /dev313station\.favorites/);
  assert.match(siteSource, /data-fav/);
  assert.match(css, /\.fav-btn\s*\{/);
  assert.match(css, /\.link-item\s*\{/);
  assert.match(css, /\.fav-filter\s*\{/);
  for (const id of ['links', 'awesome', 'localhosting']) {
    const sec = section(id);
    assert.match(sec, /data-fav-filter/, `${id} missing favorites toggle`);
    assert.match(sec, /data-i18n="fav\.filter"/, `${id} missing favorites label`);
  }
  for (const key of ['fav.add', 'fav.remove', 'fav.filter']) {
    assert.ok(dict.en[key] && dict.ar[key], `missing ${key}`);
  }
});

test('M: 404 page uses the theme, search and bilingual keys; ?q= drives the filter', () => {
  const notFound = read('404.html');
  assert.match(notFound, /^<!DOCTYPE html>/);
  assert.match(notFound, /href="styles\.css"/);
  assert.match(notFound, /src="i18n\.js"/);
  assert.match(notFound, /data-i18n="notfound\.title"/);
  assert.match(notFound, /action="\/"/);
  assert.match(notFound, /name="q"/);
  assert.match(notFound, /href="\/#links"/);
  assert.match(css, /\.nf-page\s*\{/);
  assert.match(siteSource, /URLSearchParams/);
  for (const key of [
    'notfound.eyebrow',
    'notfound.title',
    'notfound.desc',
    'notfound.search',
    'notfound.home',
    'notfound.links',
  ]) {
    assert.ok(dict.en[key] && dict.ar[key], `missing ${key}`);
    assert.match(notFound, new RegExp(`data-i18n="${key.replace('.', '\\.')}"`), `missing ${key} markup`);
  }
});

test('N: link checker script and scheduled GitHub Actions workflow', () => {
  assert.ok(existsSync(join(root, 'scripts/check-links.mjs')));
  const script = read('scripts/check-links.mjs');
  assert.match(script, /index\.html/);
  assert.match(script, /fetch\(/);
  assert.match(script, /process\.exitCode/);
  const workflow = read('.github/workflows/link-check.yml');
  assert.match(workflow, /node scripts\/check-links\.mjs/);
  assert.match(workflow, /schedule:/);
  assert.match(workflow, /workflow_dispatch:/);
});

test('O: print stylesheet and print action', () => {
  assert.match(css, /@media print\s*\{/);
  assert.match(css, /@media print[\s\S]*\.site-header/);
  assert.match(siteSource, /window\.print\(/);
  assert.ok(dict.en['palette.print'] && dict.ar['palette.print']);
});

test('P: compact view mode with persisted preference', () => {
  assert.match(css, /data-density='compact'/);
  assert.match(siteSource, /dev313station\.density/);
  assert.match(siteSource, /dataset\.density/);
  assert.ok(dict.en['palette.density'] && dict.ar['palette.density']);
});

test('Q: shareable language via ?lang= and hreflang alternates', () => {
  assert.match(html, /hreflang="en"/);
  assert.match(html, /hreflang="ar"/);
  assert.match(html, /hreflang="x-default"/);
  assert.match(html, /rel="alternate"[^>]*href="https:\/\/dev313station\.github\.io\/\?lang=ar"/);
  assert.match(i18nSource, /URLSearchParams/);
  assert.match(i18nSource, /get\('lang'\)/);
  assert.match(html, /location\.search/);
});

test('T: template switcher markup, pre-paint and local assets', () => {
  assert.doesNotMatch(html, /<html[^>]*data-template=/, 'template attribute is applied at runtime');
  assert.match(html, /<link rel="stylesheet" href="styles\.css" \/>/);
  assert.match(html, /<link rel="stylesheet" href="classic\.css" \/>/);
  assert.match(html, /<script src="classic\.js" defer><\/script>/);
  assert.match(html, /localStorage\.getItem\('dev313station\.template'\)/);
  assert.match(html, /dataset\.template\s*=/);
  assert.match(html, /get\('template'\)/);
  const nav = html.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)[0];
  assert.match(nav, /id="templateToggle"/);
  assert.match(nav, /data-i18n-aria-label="nav\.template"/);
  assert.ok(
    nav.indexOf('id="langToggle"') < nav.indexOf('id="templateToggle"'),
    'template toggle sits after lang toggle',
  );
  for (const key of ['nav.template', 'nav.templateClassic', 'nav.templateModern']) {
    assert.ok(dict.en[key] && dict.ar[key], `missing ${key}`);
  }
  for (const file of ['classic.css', 'classic.js']) {
    assert.ok(existsSync(join(root, file)), `missing ${file}`);
  }
  const sw = read('sw.js');
  assert.ok(sw.includes('classic.css') && sw.includes('classic.js'), 'service worker caches classic');
  assert.ok(
    sw.includes('assets/fonts/notebook/Caveat-400-latin.woff2'),
    'service worker caches classic fonts',
  );
});

test('U: classic skin stays scoped, self-contained and covers the key parts', () => {
  const classicCss = read('classic.css');
  const classicJs = read('classic.js');
  assert.doesNotThrow(() => new Function(classicJs));
  assert.match(classicJs, /dev313station\.template/);
  assert.match(classicJs, /dataset\.template/);
  assert.match(classicJs, /templateToggle/);
  assert.match(classicJs, /d313:langchange/);
  assert.doesNotMatch(classicCss, /@import/);
  assert.doesNotMatch(classicCss, /url\(\s*['"]?https?:/);
  assert.doesNotMatch(classicCss, /\son[a-z]+="/);
  const withoutComments = classicCss.replace(/\/\*[\s\S]*?\*\//g, '');
  const selectorBlocks = [...withoutComments.matchAll(/([^{}]+)\{/g)]
    .map((m) => m[1].trim())
    .filter((sel) => sel && !sel.startsWith('@'));
  assert.ok(selectorBlocks.length > 40, 'expected a full classic skin');
  for (const block of selectorBlocks) {
    for (const part of block.split(',')) {
      const sel = part.trim();
      if (!sel) continue;
      assert.ok(
        sel.startsWith("html[data-template='classic']"),
        `unscoped classic selector: ${sel}`,
      );
    }
  }
  for (const part of [
    "html[data-template='classic'] body",
    '.site-header',
    '.hero',
    '.card',
    '.link-card',
    '.gallery-tile',
    '.site-footer',
    '.palette-panel',
    '.qr-panel',
    '.toast',
    '.fav-btn',
    '.template-toggle',
    'body::before',
    '@media print',
  ]) {
    assert.ok(classicCss.includes(part), `classic.css missing ${part}`);
  }
  const fonts = [
    'assets/fonts/notebook/Caveat-400-latin.woff2',
    'assets/fonts/notebook/Kalam-400-latin.woff2',
    'assets/fonts/notebook/Kalam-700-latin.woff2',
    'assets/fonts/notebook/Marhey-400-arabic.woff2',
    'assets/fonts/notebook/Marhey-400-latin.woff2',
    'assets/fonts/notebook/Katibeh-400-arabic.woff2',
  ];
  for (const font of fonts) {
    assert.ok(classicCss.includes(font), `classic.css missing font ${font}`);
    assert.ok(existsSync(join(root, font)), `missing font file ${font}`);
  }
});

test('scripts are syntactically valid and site.js wires the UI', () => {
  assert.doesNotThrow(() => new Function(i18nSource));
  assert.doesNotThrow(() => new Function(siteSource));
  for (const hook of [
    'initHeader',
    'initMenu',
    'initTabs',
    'initLangToggle',
    'initMeteors',
    'initFilters',
    'initTheme',
    'initPalette',
    'initCopyEmail',
    'initScrollProgress',
    'initBackToTop',
    'initServiceWorker',
  ]) {
    assert.ok(siteSource.includes(hook), `missing ${hook}`);
  }
  assert.match(siteSource, /aria-expanded/);
  assert.match(siteSource, /animationend/);
  assert.match(siteSource, /prefers-reduced-motion: reduce/);
});
