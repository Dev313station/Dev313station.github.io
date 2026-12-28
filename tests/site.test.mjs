import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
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

test('index.html: English default, UTF-8, RTL-ready document', () => {
  assert.match(html, /^<!DOCTYPE html>/);
  assert.match(html, /<html lang="en" dir="ltr"/);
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

test('top bar: brand, five tabs in order and language toggle', () => {
  const nav = html.match(/<nav class="site-nav"[\s\S]*?<\/nav>/)[0];
  const order = ['projects', 'books', 'gallery', 'links', 'contact'];
  for (const id of order) {
    assert.match(nav, new RegExp(`href="#${id}"`), `missing nav link for #${id}`);
  }
  const positions = order.map((id) => nav.indexOf(`href="#${id}"`));
  assert.deepEqual([...positions].sort((a, b) => a - b), positions, 'nav tabs out of order');
  assert.equal(dict.en['nav.links'], 'Links');
  assert.match(dict.ar['nav.links'], /[\u0600-\u06FF]/);
  assert.match(nav, /id="langToggle"/);
  assert.match(nav, /data-i18n-aria-label="nav\.langToggle"/);
  assert.match(nav, /data-i18n="nav\.langTarget"/);
  assert.equal(dict.en['nav.langTarget'], 'العربية');
  assert.equal(dict.ar['nav.langTarget'], 'English');
  assert.equal(api.DEFAULT_LANG, 'en');
  assert.equal(api.STORAGE_KEY, 'dev313station.lang');
  assert.equal(win.D313_I18N, dict);
});

test('every section and tab target exists', () => {
  for (const id of ['projects', 'books', 'gallery', 'links', 'contact']) {
    assert.match(html, new RegExp(`<section[^>]*id="${id}"`), `missing section #${id}`);
  }
  const galleryAt = html.indexOf('id="gallery"');
  const linksAt = html.indexOf('id="links"');
  const contactAt = html.indexOf('id="contact"');
  assert.ok(galleryAt < linksAt && linksAt < contactAt, 'links section must sit between gallery and contact');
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
  assert.ok(enKeys.length >= 40, 'expected a complete dictionary');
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
  assert.ok(keys.length > 30, 'expected translatable markup');
  for (const key of [...keys, ...ariaKeys]) {
    assert.ok(key in dict.en, `missing EN key: ${key}`);
    assert.ok(key in dict.ar, `missing AR key: ${key}`);
  }
  assert.equal(api.t('en', 'nav.projects'), 'Projects');
  assert.equal(api.t('ar', 'nav.projects'), 'المشاريع');
  assert.equal(api.t('ar', 'does.not.exist'), 'does.not.exist');
  assert.equal(api.normalize('fr'), 'en');
  assert.equal(api.normalize('ar'), 'ar');
});

test('language switch: pre-paint script, dir=rtl, persisted choice', () => {
  assert.match(html, /localStorage\.getItem\('dev313station\.lang'\)/);
  assert.match(html, /lang !== 'ar'/);
  assert.match(i18nSource, /html\.dir = next === 'ar' \? 'rtl' : 'ltr'/);
  assert.match(i18nSource, /localStorage\.setItem\(STORAGE_KEY, next\)/);
  assert.match(siteSource, /D313i18n\.toggle\(\)/);
});

test('no external resources or trackers (self-contained page)', () => {
  assert.doesNotMatch(html, /<script[^>]+src="https?:/);
  assert.doesNotMatch(html, /<link[^>]+href="https?:/);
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

test('contact section exposes the email address as a mailto link', () => {
  const email = 'Dev.station.313@protonmail.com';
  const contact = html.match(/<section[^>]*id="contact"[\s\S]*?<\/section>/)[0];
  assert.ok(contact.includes(`href="mailto:${email}"`), 'mailto link missing from contact section');
  assert.ok(contact.includes(`<span>${email}</span>`), 'visible email address missing');
  assert.match(contact, /data-i18n="contact\.emailTitle"/);
  assert.match(contact, /data-i18n="contact\.emailDesc"/);
  assert.match(dict.en['contact.intro'], /email me directly/);
  assert.match(dict.ar['contact.intro'], /البريد الإلكتروني/);
  assert.equal(dict.en['contact.emailTitle'], 'Email');
  assert.match(dict.ar['contact.emailTitle'], /[\u0600-\u06FF]/);
});

test('links section: curated external sites grouped in four categories', () => {
  const links = html.match(/<section[^>]*id="links"[\s\S]*?<\/section>/)[0];
  const hrefs = attrValues(links, 'href');
  assert.ok(hrefs.length >= 25, `expected at least 25 curated links, got ${hrefs.length}`);
  assert.equal(new Set(hrefs).size, hrefs.length, 'duplicate link URLs');
  for (const href of hrefs) {
    assert.match(href, /^https:\/\//, `link must be https: ${href}`);
  }
  assert.doesNotMatch(links, /target="_blank"/, 'external links keep plain navigation');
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
    'sindresorhus/awesome',
    'public-apis/public-apis',
    'freeCodeCamp/freeCodeCamp',
    'donnemartin/system-design-primer',
    'awesome-selfhosted/awesome-selfhosted',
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

test('books and gallery hold visible placeholders', () => {
  const books = html.match(/<section[^>]*id="books"[\s\S]*?<\/section>/)[0];
  assert.equal((books.match(/data-i18n="books\.placeholderTitle"/g) || []).length, 3);
  const gallery = html.match(/<section[^>]*id="gallery"[\s\S]*?<\/section>/)[0];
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

test('scripts are syntactically valid and site.js wires the UI', () => {
  assert.doesNotThrow(() => new Function(i18nSource));
  assert.doesNotThrow(() => new Function(siteSource));
  for (const hook of ['initHeader', 'initMenu', 'initTabs', 'initLangToggle', 'initMeteors']) {
    assert.ok(siteSource.includes(hook), `missing ${hook}`);
  }
  assert.match(siteSource, /aria-expanded/);
  assert.match(siteSource, /animationend/);
  assert.match(siteSource, /prefers-reduced-motion: reduce/);
});
