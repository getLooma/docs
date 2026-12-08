import fs from 'node:fs';
import path from 'node:path';
import { parse as parseHtml } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import { brandPageErrors, cssUrlErrors, sameOriginErrors } from '../check-site.mjs';
import {
  FAVICON,
  adaptiveFavicon,
  brandFileErrors,
  contrast,
  contrastErrors,
  fetchBrand,
  generateFavicon,
  sha256,
} from '../lib/brand.mjs';
import { tempDir, write } from './helpers.mjs';

const INK =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><rect width="24" height="24" rx="6" fill="#1E1B3A"/><g fill="none" stroke="#F6F1E7"><circle cx="7" cy="12" r="3"/></g></svg>';
const PAPER = INK.replace('fill="#1E1B3A"', 'fill="#F6F1E7"').replace(
  'stroke="#F6F1E7"',
  'stroke="#1E1B3A"'
);
const LOGO = '<svg xmlns="http://www.w3.org/2000/svg"><path d="M0 0"/></svg>';

/** A repository with two pinned files and a URL → bytes map serving them. */
function fixture() {
  const root = tempDir();
  const served = {
    'https://example.com/ink.svg': INK,
    'https://example.com/paper.svg': PAPER,
    'https://example.com/logo.svg': LOGO,
  };
  const files = [
    ['src/brand/looma-favicon-v1.svg', 'https://example.com/ink.svg'],
    ['src/brand/looma-favicon-paper-v1.svg', 'https://example.com/paper.svg'],
    ['public/brand/logo.svg', 'https://example.com/logo.svg'],
  ].map(([p, url]) => ({ path: p, url, sha256: sha256(served[url]) }));
  write(root, 'src/brand/sources.json', JSON.stringify({ files }));
  write(root, 'src/brand/NOTICE', 'Trademarks: src/brand/ and public/brand/.\n');
  const fetchImpl = async (url) => ({
    ok: url in served,
    status: url in served ? 200 : 404,
    arrayBuffer: async () => new TextEncoder().encode(served[url]).buffer,
  });
  return { root, served, fetchImpl };
}

describe('adaptiveFavicon', () => {
  it('repaints the ink icon with the paper colours on a dark scheme', () => {
    const svg = adaptiveFavicon(INK, PAPER);
    expect(svg).toContain(
      '<style>@media (prefers-color-scheme: dark){rect{fill:#F6F1E7}g{stroke:#1E1B3A}}</style>'
    );
    expect(svg.replace(/<style>.*<\/style>/, '')).toBe(INK);
  });

  it('is byte-stable', () => {
    expect(adaptiveFavicon(INK, PAPER)).toBe(adaptiveFavicon(INK, PAPER));
  });
});

describe('fetchBrand', () => {
  it('writes pinned files and the favicon, then the offline check passes', async () => {
    const { root, fetchImpl } = fixture();
    await fetchBrand(root, fetchImpl);
    expect(fs.readFileSync(path.join(root, 'public/brand/logo.svg'), 'utf8')).toBe(LOGO);
    expect(fs.readFileSync(path.join(root, FAVICON), 'utf8')).toBe(generateFavicon(root));
    expect(brandFileErrors(root)).toEqual([]);
  });

  it('refuses a tampered file and writes nothing', async () => {
    const { root, served, fetchImpl } = fixture();
    served['https://example.com/logo.svg'] = LOGO.replace('M0 0', 'M1 1');
    await expect(fetchBrand(root, fetchImpl)).rejects.toThrow(/refusing to write/);
    expect(fs.existsSync(path.join(root, 'src/brand/looma-favicon-v1.svg'))).toBe(false);
  });
});

describe('brandFileErrors', () => {
  it('names a file edited by one byte, with both hashes', async () => {
    const { root, fetchImpl } = fixture();
    await fetchBrand(root, fetchImpl);
    write(root, 'public/brand/logo.svg', LOGO + ' ');
    const [error] = brandFileErrors(root);
    expect(error).toMatch(/^public\/brand\/logo\.svg: sha256 [0-9a-f]{64}, pinned [0-9a-f]{64}/);
  });

  it('fails on a stale favicon and on a missing notice', async () => {
    const { root, fetchImpl } = fixture();
    await fetchBrand(root, fetchImpl);
    write(root, FAVICON, INK);
    fs.rmSync(path.join(root, 'src/brand/NOTICE'));
    const errors = brandFileErrors(root);
    expect(errors.some((e) => e.includes('run `just brand`'))).toBe(true);
    expect(errors.some((e) => e.startsWith('src/brand/NOTICE'))).toBe(true);
  });
});

const SITE = 'https://docs.getlooma.io';
const HEADER =
  '<a class="site-title"><img alt="Looma" src="/_astro/looma-logo-paper-v1.X.svg">' +
  '<img alt="Looma" src="/_astro/looma-logo-ink-v1.Y.svg"><span class="sr-only">Looma Docs</span></a>';
const LINKS =
  '<link rel="shortcut icon" href="/favicon.svg"><link rel="apple-touch-icon" href="/apple-touch-icon.png">';
const ORG = (logo) =>
  `<script type="application/ld+json">${JSON.stringify({ '@graph': [{ '@type': 'Organization', logo }] })}</script>`;

/** A built-site directory with the icons and a square (or not) PNG logo. */
function dist(width = 512, height = width) {
  const dir = tempDir();
  write(dir, 'favicon.svg', '<svg/>');
  write(dir, 'apple-touch-icon.png', 'png');
  const png = Buffer.alloc(24);
  Buffer.from('89504e470d0a1a0a', 'hex').copy(png);
  png.writeUInt32BE(width, 16);
  png.writeUInt32BE(height, 20);
  fs.mkdirSync(path.join(dir, 'brand'));
  fs.writeFileSync(path.join(dir, 'brand/logo.png'), png);
  return dir;
}
const page = (body) =>
  parseHtml(
    `<html><head>${LINKS}${ORG(`${SITE}/brand/logo.png`)}</head><body>${body}</body></html>`
  );

describe('brandPageErrors', () => {
  it('passes a branded page', () => {
    expect(brandPageErrors(page(HEADER), '/', dist(), SITE)).toEqual([]);
  });

  it('names a missing wordmark, wrong alt text and visible title text', () => {
    const header = HEADER.replace('<img alt="Looma" src="/_astro/looma-logo-ink-v1.Y.svg">', '')
      .replace('alt="Looma"', 'alt="Logo"')
      .replace('</a>', 'Looma Docs</a>');
    const errors = brandPageErrors(page(header), '/', dist(), SITE);
    expect(errors).toContain('/: header has no looma-logo-ink-v1 wordmark');
    expect(errors).toContain('/: header looma-logo-paper-v1 wordmark\'s alt is not "Looma"');
    expect(errors).toContain('/: header shows the text "Looma"');
  });

  it('requires a square PNG Organization logo of at least 112px', () => {
    expect(brandPageErrors(page(HEADER), '/', dist(512, 256), SITE)).toEqual([
      '/: Organization logo is 512x256, expected square, >= 112',
    ]);
    expect(brandPageErrors(page(HEADER), '/', dist(64), SITE)[0]).toMatch(/64x64/);
  });

  it('requires the icon links', () => {
    const html = parseHtml(
      `<html><head>${ORG(`${SITE}/brand/logo.png`)}</head><body>${HEADER}</body></html>`
    );
    expect(brandPageErrors(html, '/', dist(), SITE)).toEqual([
      '/: rel="icon" is undefined, expected /favicon.svg',
      '/: rel="apple-touch-icon" is undefined, expected /apple-touch-icon.png',
    ]);
  });
});

describe('sameOriginErrors', () => {
  it('fails on a remote font, stylesheet or image, and passes same-origin ones', () => {
    const html = parseHtml(
      '<html><head><link rel="stylesheet" href="https://fonts.example.com/css">' +
        '<link rel="stylesheet" href="/_astro/a.css">' +
        '<style>@font-face{src:url(https://fonts.example.com/a.woff2)}</style></head>' +
        '<body><img src="//cdn.example.com/a.png"><img src="/a.png"></body></html>'
    );
    expect(sameOriginErrors(html, '/', SITE)).toEqual([
      '/: loads https://fonts.example.com/css from another origin',
      '/: image //cdn.example.com/a.png from another origin',
      '/: CSS loads https://fonts.example.com/a.woff2 from another origin',
    ]);
    expect(cssUrlErrors("@import 'https://x.example/a.css';", 'a.css', SITE)).toHaveLength(1);
    expect(
      cssUrlErrors('src:url(/_astro/a.woff2) url("data:font/woff2;base64,AA")', 'a.css', SITE)
    ).toEqual([]);
  });
});

describe('contrast', () => {
  const css = fs.readFileSync('src/styles/brand.css', 'utf8');

  it('holds every Starlight pair to WCAG AA in both themes', () => {
    expect(contrastErrors(css)).toEqual([]);
  });

  it('truncates, never rounds up (the kit: ink on paper is 14.6:1)', () => {
    expect(contrast('#1E1B3A', '#F6F1E7')).toBe(14.6);
    expect(contrast('#F6F1E7', '#1E1B3A')).toBe(14.6);
  });

  it('names a text pair that drops below 4.5:1', () => {
    const low = css.replace('--sl-color-gray-2: #322d57;', '--sl-color-gray-2: #9a96a8;');
    expect(contrastErrors(low)).toContainEqual(
      expect.stringMatching(
        /^light: body text on the page \(text on bg\) is \d\.\d:1, needs 4\.5:1$/
      )
    );
  });

  it('fails when a dark-only variable would leak into light', () => {
    const leak = css.replace('  --sl-color-hairline-light: #ddd6c8;\n', '');
    expect(contrastErrors(leak)).toContain(
      'light: --sl-color-hairline-light is set for dark only and leaks into light'
    );
  });
});
