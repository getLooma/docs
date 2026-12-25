// The docs site's brand files (openspec change docs-brand, docs-brand spec): byte copies of the
// published kit at https://getlooma.io/brand/, pinned by sha256 in src/brand/sources.json, and
// the adaptive favicon generated from two of them.
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export const SOURCES = 'src/brand/sources.json';
export const NOTICE = 'src/brand/NOTICE';
export const FAVICON = 'public/favicon.svg';
const INK_FAVICON = 'src/brand/looma-favicon-v1.svg';
const PAPER_FAVICON = 'src/brand/looma-favicon-paper-v1.svg';

export const sha256 = (bytes) => crypto.createHash('sha256').update(bytes).digest('hex');

export function readSources(root) {
  return JSON.parse(fs.readFileSync(path.join(root, SOURCES), 'utf8')).files;
}

const attr = (svg, tag, name) => {
  const m = svg.match(new RegExp(`<${tag}\\b[^>]*\\b${name}="([^"]+)"`));
  if (!m) throw new Error(`no ${name} on <${tag}>`);
  return m[1];
};

/**
 * The ink favicon, repainted with the paper favicon's tile and ring colours when the browser
 * prefers a dark scheme (design.md D2). Deterministic: the same inputs give the same bytes.
 */
export function adaptiveFavicon(inkSvg, paperSvg) {
  const tile = attr(paperSvg, 'rect', 'fill');
  const rings = attr(paperSvg, 'g', 'stroke');
  const style =
    `<style>@media (prefers-color-scheme: dark)` + `{rect{fill:${tile}}g{stroke:${rings}}}</style>`;
  const open = inkSvg.match(/^<svg\b[^>]*>/);
  if (!open) throw new Error('ink favicon does not start with <svg>');
  return open[0] + style + inkSvg.slice(open[0].length);
}

export function generateFavicon(root) {
  const read = (rel) => fs.readFileSync(path.join(root, rel), 'utf8');
  return adaptiveFavicon(read(INK_FAVICON), read(PAPER_FAVICON));
}

/** Offline checks: every vendored file matches its pinned hash, the favicon is current. */
export function brandFileErrors(root) {
  const errors = [];
  let files;
  try {
    files = readSources(root);
  } catch (e) {
    return [`${SOURCES}: ${e.message}`];
  }
  for (const f of files) {
    const file = path.join(root, f.path);
    if (!fs.existsSync(file)) {
      errors.push(`${f.path}: missing (run \`just brand\`)`);
      continue;
    }
    const got = sha256(fs.readFileSync(file));
    if (got !== f.sha256) {
      errors.push(`${f.path}: sha256 ${got}, pinned ${f.sha256} (${f.url})`);
    }
  }
  try {
    const favicon = path.join(root, FAVICON);
    if (!fs.existsSync(favicon) || fs.readFileSync(favicon, 'utf8') !== generateFavicon(root)) {
      errors.push(`${FAVICON}: differs from the generated favicon (run \`just brand\`)`);
    }
  } catch (e) {
    errors.push(`${FAVICON}: ${e.message}`);
  }
  const notice = path.join(root, NOTICE);
  const text = fs.existsSync(notice) ? fs.readFileSync(notice, 'utf8') : '';
  if (!text.includes('src/brand/') || !text.includes('public/brand/')) {
    errors.push(`${NOTICE}: missing or does not name src/brand/ and public/brand/`);
  }
  return errors;
}

/** Fetch every pinned file and write it only if its hash matches; then the favicon. */
export async function fetchBrand(root, fetchImpl = fetch) {
  const files = readSources(root);
  const fetched = [];
  for (const f of files) {
    const res = await fetchImpl(f.url);
    if (!res.ok) throw new Error(`${f.url}: HTTP ${res.status}`);
    const bytes = Buffer.from(await res.arrayBuffer());
    const got = sha256(bytes);
    if (got !== f.sha256) {
      throw new Error(`${f.url}: sha256 ${got}, pinned ${f.sha256}; refusing to write ${f.path}`);
    }
    fetched.push([f.path, bytes]);
  }
  for (const [rel, bytes] of fetched) {
    const file = path.join(root, rel);
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, bytes);
  }
  fs.writeFileSync(path.join(root, FAVICON), generateFavicon(root));
  return fetched.map(([rel]) => rel);
}

/** PNG width and height from its IHDR chunk. */
export function pngSize(bytes) {
  const signature = '89504e470d0a1a0a';
  if (bytes.subarray(0, 8).toString('hex') !== signature) return null;
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
}

// --- Contrast (docs-brand spec, design.md D4) ---

/** Starlight 0.43's derived variables per theme (its dist/style/props.css). */
const ALIASES = {
  dark: {
    text: 'gray-2',
    'text-accent': 'accent-high',
    'text-invert': 'accent-low',
    bg: 'black',
    'bg-nav': 'gray-6',
    'bg-sidebar': 'gray-6',
    'bg-inline-code': 'gray-5',
    'bg-accent': 'accent-high',
  },
  light: {
    text: 'gray-2',
    'text-accent': 'accent',
    'text-invert': 'black',
    bg: 'black',
    'bg-nav': 'gray-7',
    'bg-sidebar': 'black',
    'bg-inline-code': 'gray-6',
    'bg-accent': 'accent',
  },
};

/** The pairs Starlight renders, as [foreground, background, minimum ratio, what]. */
export const CONTRAST_PAIRS = [
  ['white', 'bg', 4.5, 'headings on the page'],
  ['text', 'bg', 4.5, 'body text on the page'],
  ['text', 'bg-nav', 4.5, 'text in the header'],
  ['text', 'bg-sidebar', 4.5, 'text in the sidebar'],
  ['text', 'bg-inline-code', 4.5, 'inline code'],
  ['gray-3', 'bg', 4.5, 'muted text on the page'],
  ['gray-3', 'bg-sidebar', 4.5, 'muted text in the sidebar'],
  ['text-accent', 'bg', 4.5, 'links on the page'],
  ['text-accent', 'bg-sidebar', 4.5, 'links in the sidebar'],
  ['text-invert', 'bg-accent', 4.5, 'the current sidebar item'],
  ['white', 'accent-low', 4.5, 'text on the accent tint'],
  ['text-accent', 'bg', 3, 'the focus ring'],
  ['gray-5', 'bg-nav', 3, 'the search box border'],
  // Badges (brand.css): each on its own background, whatever the surface.
  ['text-invert', 'bg-accent', 4.5, 'the New badge'],
  ['white', 'accent-low', 4.5, 'the Improved badge'],
  ['text', 'bg-inline-code', 4.5, 'the Fixed badge'],
];

/** `--sl-color-*` values of the dark (`:root`) and light (`[data-theme='light']`) blocks. */
export function themeColors(css) {
  const block = (selector) => {
    const m = css.match(new RegExp(`(^|\\n)${selector}\\s*\\{([^}]*)\\}`));
    if (!m) throw new Error(`brand.css has no ${selector} block`);
    return Object.fromEntries(
      [...m[2].matchAll(/--sl-color-([a-z0-9-]+):\s*(#[0-9a-fA-F]{6})\s*;/g)].map((v) => [
        v[1],
        v[2],
      ])
    );
  };
  const dark = block(':root');
  const light = block(":root\\[data-theme='light'\\]");
  // The dark block is unlayered, so a variable it sets applies in light unless light sets it too.
  const leaks = Object.keys(dark).filter((k) => !(k in light));
  return { dark, light: { ...dark, ...light }, leaks };
}

const luminance = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};

/** WCAG 2.x contrast ratio, truncated to one decimal (never rounded up). */
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return Math.floor(((hi + 0.05) / (lo + 0.05)) * 10) / 10;
}

export function contrastErrors(css) {
  const errors = [];
  const { dark, light, leaks } = themeColors(css);
  for (const k of leaks)
    errors.push(`light: --sl-color-${k} is set for dark only and leaks into light`);
  for (const [theme, colors] of Object.entries({ dark, light })) {
    const resolve = (name) => colors[name] ?? colors[ALIASES[theme][name] ?? name];
    for (const [fg, bg, min, what] of CONTRAST_PAIRS) {
      const [a, b] = [resolve(fg), resolve(bg)];
      if (!a || !b) {
        errors.push(`${theme}: ${what}: --sl-color-${a ? bg : fg} is not set`);
        continue;
      }
      const ratio = contrast(a, b);
      if (ratio < min)
        errors.push(`${theme}: ${what} (${fg} on ${bg}) is ${ratio}:1, needs ${min}:1`);
    }
  }
  return errors;
}
