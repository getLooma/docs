#!/usr/bin/env node
// Built-site checks for `just check` (openspec change docs-site, docs-discoverability spec):
// semantic HTML, metadata, JSON-LD, Markdown copies, llms.txt, sitemap, robots.txt, edit links,
// the client JavaScript budget, the optional support chat embed and the brand (docs-brand spec).
// Usage: check-site.mjs [dist] [root]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { parse as parseHtml, valid as validMarkup } from 'node-html-parser';
import { site as defaultSite } from '../src/sections.mjs';
import { frontmatter, markdownOf, readPages } from './lib/pages.mjs';
import {
  FEED_LIMIT,
  FEED_PATH,
  changelogDir,
  groupByDate,
  readEntries,
  slugOf,
  sortNewestFirst,
} from '../src/lib/changelog.mjs';
import { CSP_FILE, cspCaddy, supportChatConfig } from '../src/lib/support-chat.mjs';
import { brandFileErrors, contrastErrors, pngSize } from './lib/brand.mjs';

export const REQUIRED_CRAWLERS = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-User',
  'Claude-SearchBot',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
  'Bingbot',
];

const htmlFile = (dist, route) => path.join(dist, route, 'index.html');

/** Heading levels must never skip (h2 → h4); the page title is the only h1. */
export function headingErrors(root, route) {
  const errors = [];
  const h1 = root.querySelectorAll('h1');
  if (h1.length !== 1) errors.push(`${route}: ${h1.length} h1 elements, expected exactly 1`);
  const content = root.querySelector('.sl-markdown-content');
  let previous = 1;
  for (const h of content?.querySelectorAll('h2, h3, h4, h5, h6') ?? []) {
    const level = Number(h.tagName.slice(1));
    if (level > previous + 1) {
      errors.push(
        `${route}: heading "${h.text.trim()}" (h${level}) skips a level after h${previous}`
      );
    }
    previous = level;
  }
  return errors;
}

export function imageErrors(root, route) {
  const errors = [];
  const content = root.querySelector('main');
  for (const img of content?.querySelectorAll('img') ?? []) {
    const alt = img.getAttribute('alt');
    const decorative = img.getAttribute('role') === 'presentation';
    if (alt === undefined || (alt.trim() === '' && !decorative)) {
      errors.push(`${route}: image ${img.getAttribute('src')} has no alt text`);
    }
  }
  return errors;
}

function metaContent(root, attr, name) {
  return root.querySelector(`meta[${attr}="${name}"]`)?.getAttribute('content');
}

function jsonLdErrors(root, route, page, siteUrl, source) {
  const errors = [];
  const graph = [];
  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    try {
      const data = JSON.parse(s.text);
      graph.push(...(data['@graph'] ?? [data]));
    } catch {
      errors.push(`${route}: JSON-LD block does not parse`);
    }
  }
  const byType = (t) => graph.find((n) => n['@type'] === t);
  if (!byType('Organization')) errors.push(`${route}: JSON-LD has no Organization`);
  const crumbs = byType('BreadcrumbList');
  const segments = route.split('/').filter(Boolean);
  if (!crumbs) errors.push(`${route}: JSON-LD has no BreadcrumbList`);
  else {
    const items = crumbs.itemListElement ?? [];
    if (items.length !== segments.length + 1) {
      errors.push(
        `${route}: BreadcrumbList has ${items.length} items, expected ${segments.length + 1}`
      );
    }
    const last = items.at(-1)?.item;
    if (last !== new URL(route, siteUrl).href) {
      errors.push(`${route}: BreadcrumbList ends at ${last}, expected the page URL`);
    }
  }
  if (route !== '/') {
    const article = byType('TechArticle');
    if (!article) errors.push(`${route}: JSON-LD has no TechArticle`);
    else if (article.headline !== page.title) {
      errors.push(`${route}: TechArticle headline "${article.headline}" differs from the title`);
    }
  }
  const faq = frontmatter(source).faq;
  if (Array.isArray(faq) && faq.length) {
    const node = byType('FAQPage');
    const questions = (node?.mainEntity ?? []).map((q) => q.name);
    if (JSON.stringify(questions) !== JSON.stringify(faq.map((f) => f.question))) {
      errors.push(`${route}: FAQPage questions do not match the faq frontmatter`);
    }
  }
  return errors;
}

/** The header wordmark, the icon links and the Organization logo (docs-brand spec). */
export function brandPageErrors(root, route, dist, siteUrl) {
  const errors = [];
  const title = root.querySelector('.site-title');
  const logos = title?.querySelectorAll('img') ?? [];
  const names = logos.map((img) => path.basename(img.getAttribute('src') ?? ''));
  for (const want of ['looma-logo-ink-v1', 'looma-logo-paper-v1']) {
    const img = logos[names.findIndex((n) => n.startsWith(want))];
    if (!img) errors.push(`${route}: header has no ${want} wordmark`);
    else if (img.getAttribute('alt') !== 'Looma')
      errors.push(`${route}: header ${want} wordmark's alt is not "Looma"`);
    else if (!img.getAttribute('src').startsWith('/'))
      errors.push(`${route}: header ${want} wordmark is not served by the site`);
  }
  const visible = title?.childNodes
    .filter((n) => !n.classList?.contains('sr-only'))
    .map((n) => n.text)
    .join('');
  if (visible && /looma/i.test(visible)) errors.push(`${route}: header shows the text "Looma"`);

  const link = (rel) =>
    root
      .querySelectorAll('link[rel]')
      .find((l) => l.getAttribute('rel').split(/\s+/).includes(rel))
      ?.getAttribute('href');
  for (const [rel, want] of [
    ['icon', '/favicon.svg'],
    ['apple-touch-icon', '/apple-touch-icon.png'],
  ]) {
    const href = link(rel);
    if (href !== want) errors.push(`${route}: rel="${rel}" is ${href}, expected ${want}`);
    else if (!fs.existsSync(path.join(dist, want))) errors.push(`${route}: ${want} not built`);
  }

  for (const s of root.querySelectorAll('script[type="application/ld+json"]')) {
    let graph;
    try {
      const data = JSON.parse(s.text);
      graph = data['@graph'] ?? [data];
    } catch {
      continue; // jsonLdErrors reports it
    }
    const org = graph.find((n) => n['@type'] === 'Organization');
    if (!org) continue;
    const logo = new URL(org.logo ?? '', siteUrl);
    const file = path.join(dist, logo.pathname);
    const size = fs.existsSync(file) ? pngSize(fs.readFileSync(file)) : null;
    if (logo.origin !== new URL(siteUrl).origin || !size) {
      errors.push(`${route}: Organization logo ${org.logo} is not a PNG on the docs site`);
    } else if (size.width !== size.height || size.width < 112) {
      errors.push(
        `${route}: Organization logo is ${size.width}x${size.height}, expected square, >= 112`
      );
    }
  }
  return errors;
}

const remote = (url, siteUrl) =>
  /^(https?:)?\/\//i.test(url ?? '') && new URL(url, siteUrl).origin !== new URL(siteUrl).origin;

/** No font, stylesheet or image from another origin (docs-brand spec). */
export function sameOriginErrors(root, route, siteUrl) {
  const errors = [];
  for (const l of root.querySelectorAll('link[rel~="stylesheet"], link[rel="preload"]')) {
    if (remote(l.getAttribute('href'), siteUrl))
      errors.push(`${route}: loads ${l.getAttribute('href')} from another origin`);
  }
  for (const img of root.querySelectorAll('img')) {
    if (remote(img.getAttribute('src'), siteUrl))
      errors.push(`${route}: image ${img.getAttribute('src')} from another origin`);
  }
  for (const style of root.querySelectorAll('style'))
    errors.push(...cssUrlErrors(style.text, route, siteUrl));
  return errors;
}

export function cssUrlErrors(css, where, siteUrl) {
  const errors = [];
  for (const m of css.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)|@import\s+['"]([^'"]+)['"]/g)) {
    const url = m[1] ?? m[2];
    if (remote(url, siteUrl)) errors.push(`${where}: CSS loads ${url} from another origin`);
  }
  return errors;
}

function scriptBytes(root, dist) {
  let total = 0;
  for (const s of root.querySelectorAll('script')) {
    const type = s.getAttribute('type');
    if (type === 'application/ld+json') continue;
    const src = s.getAttribute('src');
    if (src) {
      const file = path.join(dist, src.split('?')[0]);
      if (fs.existsSync(file)) total += fs.statSync(file).size;
    } else total += Buffer.byteLength(s.text);
  }
  return total;
}

function sitemapLocs(dist) {
  const index = path.join(dist, 'sitemap-index.xml');
  if (!fs.existsSync(index)) return null;
  const locs = (xml) => [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  return locs(fs.readFileSync(index, 'utf8')).flatMap((url) => {
    const file = path.join(dist, new URL(url).pathname);
    return fs.existsSync(file) ? locs(fs.readFileSync(file, 'utf8')) : [];
  });
}

/**
 * The built changelog (docs-changelog spec): each entry's anchor once, dates newest first, the
 * Atom alternate link, a well-formed feed listing every entry (up to FEED_LIMIT), and every title
 * in the Markdown copy and llms-full.txt.
 * @param {{ id: string, date: string, title: string }[]} entries
 */
export function changelogSiteErrors(dist, entries, site) {
  const errors = [];
  const sorted = sortNewestFirst(entries);
  const file = htmlFile(dist, '/changelog/');
  if (!fs.existsSync(file)) return ['/changelog/: not built'];
  const html = parseHtml(fs.readFileSync(file, 'utf8'));
  for (const e of sorted) {
    const slug = slugOf(e.id);
    const n = html.querySelectorAll(`h3[id="${slug}"]`).length;
    if (n !== 1) errors.push(`/changelog/: #${slug} appears ${n} times, expected once`);
  }
  const dates = html
    .querySelectorAll('h2')
    .map((h) => h.getAttribute('id') ?? '')
    .filter((id) => /^\d{4}-\d{2}-\d{2}$/.test(id));
  if (JSON.stringify(dates) !== JSON.stringify(groupByDate(sorted).map((g) => g.date))) {
    errors.push(`/changelog/: dates are not newest first, one heading each (${dates.join(', ')})`);
  }
  const alternate = html.querySelector('link[rel="alternate"][type="application/atom+xml"]');
  if (alternate?.getAttribute('href') !== FEED_PATH) {
    errors.push(`/changelog/: no Atom alternate link to ${FEED_PATH}`);
  }
  const feedFile = path.join(dist, FEED_PATH);
  if (!fs.existsSync(feedFile)) errors.push(`${FEED_PATH} missing`);
  else {
    const xml = fs.readFileSync(feedFile, 'utf8');
    if (!xml.startsWith('<?xml') || !validMarkup(xml)) errors.push(`${FEED_PATH}: not well formed`);
    const ids = parseHtml(xml)
      .querySelectorAll('entry')
      .map((n) => n.querySelector('id')?.text);
    const expected = sorted
      .slice(0, FEED_LIMIT)
      .map((e) => `tag:${new URL(site).host},${e.date}:${slugOf(e.id)}`);
    if (ids.length !== expected.length) {
      errors.push(`${FEED_PATH}: feed lists ${ids.length} entries, expected ${expected.length}`);
    } else if (JSON.stringify(ids) !== JSON.stringify(expected)) {
      errors.push(`${FEED_PATH}: entry ids differ from the entries`);
    }
  }
  for (const rel of ['changelog.md', 'llms-full.txt']) {
    const f = path.join(dist, rel);
    const text = fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : '';
    for (const e of sorted) if (!text.includes(e.title)) errors.push(`${rel}: no "${e.title}"`);
  }
  return errors;
}

const contentLinks = (html) =>
  html
    .querySelectorAll('.sl-markdown-content a:not(.sl-anchor-link)')
    .map((a) => a.getAttribute('href') ?? '');

const SETUP = '/getting-started/setup-wizard/';
const CHAT_WIDGET = '/integrations/add-the-chat-widget/';

/** The home page links the starting guides and a page of every section (docs-site spec). */
export function homeErrors(html, pages) {
  const links = contentLinks(html);
  const errors = [SETUP, CHAT_WIDGET]
    .filter((href) => !links.includes(href))
    .map((href) => `/: no link to ${href}`);
  for (const section of new Set(pages.map((p) => p.section).filter(Boolean))) {
    if (!pages.some((p) => p.section === section && links.includes(p.route)))
      errors.push(`/: no link into the section "${section}"`);
  }
  return errors;
}

/** The 404 page leads somewhere, with paths that work from any URL (docs-site spec). */
export function notFoundErrors(dist, pages) {
  const file = path.join(dist, '404.html');
  if (!fs.existsSync(file)) return ['/404.html: not built'];
  const links = contentLinks(parseHtml(fs.readFileSync(file, 'utf8')));
  const errors = ['/', SETUP, CHAT_WIDGET, '/faq/']
    .filter((href) => !links.includes(href))
    .map((href) => `/404.html: no link to ${href}`);
  for (const href of links) {
    if (!href.startsWith('/')) errors.push(`/404.html: ${href} is not an absolute path`);
    else if (!pages.some((p) => p.route === href)) errors.push(`/404.html: ${href} is not a page`);
  }
  return errors;
}

/** Only the current page's sidebar group is open, none on the home page (docs-site spec). */
export function sidebarErrors(html, route) {
  const open = html.querySelectorAll('#starlight__sidebar details[open]');
  // A group inside the section, such as Queries, is open with it (openspec change looma-api).
  const want = route === '/' ? open.length === 0 : open.length > 0;
  if (want && open.every((d) => d.querySelector('[aria-current="page"]'))) return [];
  return [`${route}: ${open.length} sidebar groups open, expected only the current page's`];
}

/** No two pages of a section share a sidebar.order (docs-site spec). */
export function orderErrors(pages) {
  const seen = new Map();
  const errors = [];
  for (const { route, section, order } of pages) {
    if (order === undefined) continue;
    const key = `${section} ${order}`;
    if (seen.has(key)) errors.push(`${route}: same sidebar.order (${order}) as ${seen.get(key)}`);
    else seen.set(key, route);
  }
  return errors;
}

/** The page actions name the page's Markdown copy and stay out of search (docs-discoverability). */
export function pageActionErrors(html, route) {
  const errors = [];
  const sets = html.querySelectorAll('.page-actions');
  const md = markdownOf(route);
  // One under the title, one at the end of the page for phones.
  if (sets.length !== 2) errors.push(`${route}: ${sets.length} sets of page actions, expected 2`);
  for (const set of sets) {
    if (set.getAttribute('data-pagefind-ignore') === undefined)
      errors.push(`${route}: page actions are in the search index`);
    const menu = set.querySelector('details');
    if (!menu) errors.push(`${route}: the Open menu is not a details element`);
    const copy = set.querySelector('button')?.getAttribute('data-copy-markdown');
    const view = menu?.querySelectorAll('a').at(-1)?.getAttribute('href');
    if (copy !== md || (menu && view !== md))
      errors.push(`${route}: page actions use ${copy} and ${view}, expected ${md}`);
  }
  if (html.querySelector('.docs-license')?.getAttribute('data-pagefind-ignore') === undefined)
    errors.push(`${route}: the licence line is missing or in the search index`);
  return errors;
}

/** Every changelog date is in the table of contents, newest first (docs-changelog spec). */
export function changelogTocErrors(html, entries) {
  const dates = html
    .querySelectorAll('starlight-toc a')
    .map((a) => a.getAttribute('href').slice(1))
    .filter((id) => /^\d{4}-\d{2}-\d{2}$/.test(id));
  const want = groupByDate(sortNewestFirst(entries)).map((g) => g.date);
  if (JSON.stringify(dates) === JSON.stringify(want)) return [];
  return [`/changelog/: table of contents lists ${dates.length} dates, expected ${want.length}`];
}

function htmlFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) return htmlFiles(p);
    return e.name.endsWith('.html') ? [p] : [];
  });
}

/**
 * The support chat embed (openspec change `support-chat-embed`): unconfigured, no page has a
 * widget tag; configured, every page has exactly one, with the configured URL and key, loaded
 * async. Either way the built Content-Security-Policy fragment matches the configuration.
 * @param {string} dist
 * @param {string[]} routes the pages that must carry the tag when configured
 * @param {{ origin: string, key: string, scriptUrl: string } | null} config
 */
export function supportChatErrors(dist, routes, config) {
  const errors = [];
  const isWidget = (s) =>
    s.getAttribute('data-key') !== undefined ||
    /\/v1\/widget\.js(\?|$)/.test(s.getAttribute('src') ?? '');
  const tagsOf = (file) =>
    parseHtml(fs.readFileSync(file, 'utf8')).querySelectorAll('script').filter(isWidget);
  for (const file of htmlFiles(dist)) {
    const where = `/${path.relative(dist, file)}`;
    for (const tag of tagsOf(file)) {
      if (!config)
        errors.push(`${where}: support chat tag, but the support chat is not configured`);
      else if (
        tag.getAttribute('src') !== config.scriptUrl ||
        tag.getAttribute('data-key') !== config.key ||
        tag.getAttribute('async') === undefined
      ) {
        errors.push(`${where}: support chat tag differs from the configuration`);
      }
    }
  }
  if (config) {
    for (const route of routes) {
      const file = htmlFile(dist, route);
      if (!fs.existsSync(file)) continue;
      const n = tagsOf(file).length;
      if (n !== 1) errors.push(`${route}: ${n} support chat tags, expected 1`);
    }
  }
  const cspFile = path.join(dist, CSP_FILE);
  if (!fs.existsSync(cspFile)) errors.push(`${CSP_FILE} missing`);
  else if (fs.readFileSync(cspFile, 'utf8') !== cspCaddy(config)) {
    errors.push(`${CSP_FILE}: differs from the support chat configuration`);
  }
  return errors;
}

export function checkSite({ dist, root = '.', site = defaultSite, env = process.env }) {
  const errors = [];
  const contentDir = path.join(root, 'src/content/docs');
  const pages = readPages(contentDir);
  const redirects = JSON.parse(fs.readFileSync(path.join(root, 'redirects.json'), 'utf8'));
  const budgetFile = path.join(root, 'scripts/budget.json');
  const budget = fs.existsSync(budgetFile) ? JSON.parse(fs.readFileSync(budgetFile, 'utf8')) : null;
  const titles = new Map();
  const descriptions = new Map();

  if (!pages.length) errors.push('no pages under src/content/docs');

  for (const page of pages) {
    const { route } = page;
    const file = htmlFile(dist, route);
    if (!fs.existsSync(file)) {
      errors.push(`${route}: not built (${path.relative(dist, file)} missing)`);
      continue;
    }
    const source = fs.readFileSync(path.join(contentDir, page.file), 'utf8');
    const html = parseHtml(fs.readFileSync(file, 'utf8'));
    const pageUrl = new URL(route, site).href;

    errors.push(...headingErrors(html, route), ...imageErrors(html, route));
    errors.push(...sidebarErrors(html, route), ...pageActionErrors(html, route));
    if (route === '/') errors.push(...homeErrors(html, pages));
    if (route === '/changelog/') {
      errors.push(...changelogTocErrors(html, readEntries(path.join(root, changelogDir))));
    }

    for (const [map, value, what] of [
      [titles, page.title, 'title'],
      [descriptions, page.description, 'description'],
    ]) {
      if (!value) errors.push(`${route}: no ${what} in frontmatter`);
      else if (map.has(value)) errors.push(`${route}: same ${what} as ${map.get(value)}`);
      else map.set(value, route);
    }
    if (page.description && (page.description.length < 50 || page.description.length > 160)) {
      errors.push(
        `${route}: description is ${page.description.length} characters, expected 50 to 160`
      );
    }
    if (metaContent(html, 'name', 'description') !== page.description) {
      errors.push(`${route}: <meta name="description"> differs from the frontmatter description`);
    }
    if (html.querySelector('html')?.getAttribute('lang') !== 'en')
      errors.push(`${route}: <html lang> is not "en"`);
    const canonical = html.querySelector('link[rel="canonical"]')?.getAttribute('href');
    if (canonical !== pageUrl)
      errors.push(`${route}: canonical is ${canonical}, expected ${pageUrl}`);

    for (const prop of [
      'og:title',
      'og:description',
      'og:url',
      'og:type',
      'og:image',
      'og:site_name',
    ]) {
      if (!metaContent(html, 'property', prop)) errors.push(`${route}: missing ${prop}`);
    }
    if (metaContent(html, 'name', 'twitter:card') !== 'summary_large_image') {
      errors.push(`${route}: twitter:card is not summary_large_image`);
    }
    const ogImage = metaContent(html, 'property', 'og:image');
    if (ogImage && !fs.existsSync(path.join(dist, new URL(ogImage).pathname))) {
      errors.push(`${route}: og:image ${ogImage} is not in the build`);
    }

    errors.push(...jsonLdErrors(html, route, page, site, source));
    errors.push(
      ...brandPageErrors(html, route, dist, site),
      ...sameOriginErrors(html, route, site)
    );

    const md = markdownOf(route);
    const alternate = html
      .querySelector('link[rel="alternate"][type="text/markdown"]')
      ?.getAttribute('href');
    if (alternate !== md)
      errors.push(`${route}: alternate Markdown link is ${alternate}, expected ${md}`);
    const mdFile = path.join(dist, md);
    if (!fs.existsSync(mdFile)) errors.push(`${route}: Markdown copy ${md} missing`);
    else {
      const text = fs.readFileSync(mdFile, 'utf8');
      if (!text.startsWith(`# ${page.title}\n\n> ${page.description}\n`)) {
        errors.push(`${route}: ${md} must start with the title as h1 and the description`);
      }
      if (text.startsWith('---') || /^import\s/m.test(text.replace(/^```[\s\S]*?^```$/gm, ''))) {
        errors.push(`${route}: ${md} contains frontmatter or import lines`);
      }
    }

    const edit = `https://github.com/getLooma/docs/edit/main/src/content/docs/${page.file}`;
    if (!html.querySelector(`a[href="${edit}"]`)) errors.push(`${route}: no edit link to ${edit}`);

    if (budget) {
      const bytes = scriptBytes(html, dist);
      const max = html.querySelector('starlight-tabs')
        ? budget.maxScriptBytesWithTabs
        : budget.maxScriptBytes;
      if (bytes > max) {
        errors.push(`${route}: ${bytes} bytes of client script, budget ${max}`);
      }
    }
  }
  if (!budget) errors.push('scripts/budget.json missing');
  errors.push(...orderErrors(pages), ...notFoundErrors(dist, pages));

  errors.push(...brandFileErrors(root));
  const brandCss = path.join(root, 'src/styles/brand.css');
  if (!fs.existsSync(brandCss)) errors.push('src/styles/brand.css missing');
  else
    errors.push(...contrastErrors(fs.readFileSync(brandCss, 'utf8')).map((e) => `brand.css: ${e}`));
  for (const file of fs.existsSync(dist) ? fs.readdirSync(dist, { recursive: true }) : []) {
    if (String(file).endsWith('.css')) {
      const css = fs.readFileSync(path.join(dist, String(file)), 'utf8');
      errors.push(...cssUrlErrors(css, String(file), site));
    }
  }

  if (pages.some((p) => p.route === '/changelog/')) {
    errors.push(...changelogSiteErrors(dist, readEntries(path.join(root, changelogDir)), site));
  }

  errors.push(
    ...supportChatErrors(
      dist,
      pages.map((p) => p.route),
      supportChatConfig(env)
    )
  );

  // llms.txt and llms-full.txt
  const llms = path.join(dist, 'llms.txt');
  const full = path.join(dist, 'llms-full.txt');
  if (!fs.existsSync(llms) || !fs.readFileSync(llms, 'utf8').trim())
    errors.push('llms.txt missing or empty');
  else {
    const text = fs.readFileSync(llms, 'utf8');
    for (const p of pages) {
      const url = new URL(markdownOf(p.route), site).href;
      if (!text.includes(`](${url}): ${p.description}`))
        errors.push(`llms.txt: no entry for ${p.route}`);
    }
  }
  if (!fs.existsSync(full) || !fs.readFileSync(full, 'utf8').trim())
    errors.push('llms-full.txt missing or empty');
  else {
    const text = fs.readFileSync(full, 'utf8');
    for (const p of pages)
      if (!text.includes(`# ${p.title}`)) errors.push(`llms-full.txt: no "${p.title}"`);
  }

  // Sitemap: every page, no redirect source.
  const locs = sitemapLocs(dist);
  if (!locs || !locs.length) errors.push('sitemap-index.xml missing or empty');
  else {
    for (const p of pages) {
      if (!locs.includes(new URL(p.route, site).href)) errors.push(`sitemap: ${p.route} missing`);
    }
    for (const r of redirects) {
      if (locs.includes(new URL(r.from, site).href))
        errors.push(`sitemap: lists redirect source ${r.from}`);
    }
  }

  // robots.txt
  const robotsFile = path.join(dist, 'robots.txt');
  if (!fs.existsSync(robotsFile)) errors.push('robots.txt missing');
  else {
    const robots = fs.readFileSync(robotsFile, 'utf8');
    for (const agent of REQUIRED_CRAWLERS) {
      if (!new RegExp(`User-agent: ${agent}\\nAllow: /\\n`).test(robots)) {
        errors.push(`robots.txt: no "Allow: /" group for ${agent}`);
      }
    }
    if (/^Disallow: \/\s*$/m.test(robots)) errors.push('robots.txt: contains "Disallow: /"');
    if (!robots.includes(`Sitemap: ${new URL('/sitemap-index.xml', site).href}`)) {
      errors.push('robots.txt: no Sitemap line');
    }
    if (!robots.includes('/llms.txt')) errors.push('robots.txt: does not point to /llms.txt');
  }
  return errors;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const errors = checkSite({ dist: process.argv[2] ?? 'dist', root: process.argv[3] ?? '.' });
  for (const e of errors) console.error(`check-site: ${e}`);
  if (errors.length) process.exit(1);
  console.log('check-site: ok');
}
