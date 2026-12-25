// The checks of openspec change ux-docs-pass: home cards, 404 page, sidebar, page actions, the
// changelog's table of contents and the brand stylesheet's fallbacks.
import fs from 'node:fs';
import { parse } from 'node-html-parser';
import { describe, expect, it } from 'vitest';
import {
  changelogTocErrors,
  homeErrors,
  notFoundErrors,
  orderErrors,
  pageActionErrors,
  sidebarErrors,
} from '../check-site.mjs';
import { changelogToc, sortNewestFirst } from '../../src/lib/changelog.mjs';
import { tempDir, write } from './helpers.mjs';

const content = (body) => parse(`<main><div class="sl-markdown-content">${body}</div></main>`);
const pages = [
  { route: '/', section: null },
  { route: '/inbox/tags/', section: 'inbox' },
  { route: '/faq/', section: 'faq' },
];

describe('homeErrors', () => {
  const start = ['/getting-started/setup-wizard/', '/integrations/add-the-chat-widget/']
    .map((href) => `<a href="${href}">x</a>`)
    .join('');

  it('passes with the starting guides and a link into every section', () => {
    const html = content(`${start}<a href="/inbox/tags/">Inbox</a><a href="/faq/">FAQ</a>`);
    expect(homeErrors(html, pages)).toEqual([]);
  });

  it('names a section with no card and a missing starting guide', () => {
    const html = content('<a href="/inbox/tags/">Inbox</a>');
    expect(homeErrors(html, pages)).toEqual([
      '/: no link to /getting-started/setup-wizard/',
      '/: no link to /integrations/add-the-chat-widget/',
      '/: no link into the section "faq"',
    ]);
  });
});

describe('notFoundErrors', () => {
  const links = [
    '/',
    '/getting-started/setup-wizard/',
    '/integrations/add-the-chat-widget/',
    '/faq/',
  ];
  const built = (hrefs) => {
    const dist = tempDir();
    write(dist, '404.html', content(hrefs.map((h) => `<a href="${h}">x</a>`).join('')).toString());
    return dist;
  };
  const routes = links.map((route) => ({ route }));

  it('passes with every way forward', () => {
    expect(notFoundErrors(built(links), routes)).toEqual([]);
  });

  it('names a missing link, a dead one and a relative one', () => {
    const errors = notFoundErrors(built([...links.slice(0, 3), '/gone/', '../faq/']), routes);
    expect(errors).toEqual([
      '/404.html: no link to /faq/',
      '/404.html: /gone/ is not a page',
      '/404.html: ../faq/ is not an absolute path',
    ]);
  });
});

describe('sidebarErrors', () => {
  const group = (open, link) =>
    `<details${open ? ' open' : ''}><summary>G</summary><a href="/x/"${link ? ' aria-current="page"' : ''}>x</a></details>`;
  const page = (...groups) => parse(`<div id="starlight__sidebar">${groups.join('')}</div>`);

  it('passes when only the current group is open', () => {
    expect(sidebarErrors(page(group(false), group(true, true)), '/inbox/tags/')).toEqual([]);
    expect(sidebarErrors(page(group(false), group(false)), '/')).toEqual([]);
  });

  it('fails when another group is open or the page is not marked', () => {
    expect(sidebarErrors(page(group(true), group(true, true)), '/a/')).toHaveLength(1);
    expect(sidebarErrors(page(group(true)), '/a/')).toHaveLength(1);
    expect(sidebarErrors(page(group(true)), '/')).toHaveLength(1);
  });
});

describe('orderErrors', () => {
  it('names two pages of a section with one order, and allows a page without', () => {
    const list = [
      { route: '/inbox/a/', section: 'inbox', order: 1 },
      { route: '/inbox/b/', section: 'inbox', order: 1 },
      { route: '/inbox/c/', section: 'inbox' },
      { route: '/inbox/d/', section: 'inbox' },
      { route: '/ai/a/', section: 'ai', order: 1 },
    ];
    expect(orderErrors(list)).toEqual(['/inbox/b/: same sidebar.order (1) as /inbox/a/']);
  });
});

describe('pageActionErrors', () => {
  const actions = (md = '/inbox/tags.md', menu = 'details') =>
    `<div class="page-actions" data-pagefind-ignore><button data-copy-markdown="${md}">Copy</button>` +
    `<${menu}><a href="https://chatgpt.com/">Open in ChatGPT</a><a href="${md}">View in Markdown</a></${menu}></div>`;
  const license = '<p class="docs-license" data-pagefind-ignore>CC</p>';

  it('passes with both placements out of the index', () => {
    const html = parse(actions() + actions() + license);
    expect(pageActionErrors(html, '/inbox/tags/')).toEqual([]);
  });

  it('fails when indexed, missing, not a menu or pointing at another copy', () => {
    const text = (html) => pageActionErrors(parse(html), '/inbox/tags/').join('\n');
    expect(text((actions() + actions()).replaceAll(' data-pagefind-ignore', '') + license)).toMatch(
      /page actions are in the search index/
    );
    expect(text(actions() + license)).toMatch(/1 sets of page actions, expected 2/);
    expect(text(actions('/.md') + actions('/.md') + license)).toMatch(/expected \/inbox\/tags\.md/);
    expect(text(actions(undefined, 'div') + actions() + license)).toMatch(/not a details/);
    expect(text(actions() + actions())).toMatch(/licence line/);
  });
});

describe('the changelog table of contents', () => {
  const entries = sortNewestFirst([
    { id: '2026-11-03-a', date: '2026-11-03' },
    { id: '2026-11-12-b', date: '2026-11-12' },
    { id: '2026-11-12-c', date: '2026-11-12' },
  ]);

  it('has one item per date, newest first', () => {
    expect(changelogToc(entries)).toEqual([
      { depth: 2, slug: '2026-11-12', text: 'November 12, 2026', children: [] },
      { depth: 2, slug: '2026-11-03', text: 'November 3, 2026', children: [] },
    ]);
  });

  it('is checked in the built page', () => {
    const toc = (...ids) =>
      parse(`<starlight-toc>${ids.map((i) => `<a href="#${i}">x</a>`).join('')}</starlight-toc>`);
    expect(changelogTocErrors(toc('_top', '2026-11-12', '2026-11-03'), entries)).toEqual([]);
    expect(changelogTocErrors(toc('_top', '2026-11-03'), entries)).toHaveLength(1);
  });
});

describe('brand.css', () => {
  const css = fs.readFileSync('src/styles/brand.css', 'utf8');

  it('has adjusted, local-only fallback faces, used after the brand fonts', () => {
    const faces = [...css.matchAll(/@font-face \{([^}]*)\}/g)].map((m) => m[1]);
    expect(faces.length).toBeGreaterThan(0);
    for (const face of faces) {
      for (const p of ['size-adjust', 'ascent-override', 'descent-override'])
        expect(face).toContain(`${p}:`);
      expect(face).toContain('local(');
      expect(face).not.toContain('url(');
    }
    expect(css).toMatch(
      /--sl-font:\s*'Inter Variable',\s*'Inter Fallback Arial',\s*'Inter Fallback Roboto'/
    );
    expect(css).toMatch(/'Sora Variable',\s*'Sora Fallback Arial',\s*'Sora Fallback Roboto'/);
  });

  it('shows code without ligatures and focus with the iris ring', () => {
    expect(css).toMatch(/code,\s*kbd,\s*pre \{\s*font-variant-ligatures: none;/);
    expect(css).toMatch(/:focus-visible \{\s*outline: 2px solid var\(--sl-color-text-accent\);/);
  });
});
