// Astro integration: after the build, make every Markdown copy start with the page title as an
// h1 followed by its description (docs-discoverability spec). starlight-page-actions writes the
// copies with the title only. The changelog page's copy gets its entries (openspec change
// `changelog`, design.md D5), since its source holds only the component.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { markdownOf } from './pages.mjs';
import {
  FEED_PATH,
  changelogMarkdown,
  readEntries,
  sortNewestFirst,
} from '../../src/lib/changelog.mjs';
import {
  API_FEED_PATH,
  apiChangelogMarkdown,
  apiVersions,
  readApiEntries,
} from '../../src/lib/api-changelog.mjs';
import { site } from '../../src/sections.mjs';

const COMPONENT = /^<Changelog \/>\s*$/m;

/** The changelog page's copy: the component line becomes the feed link and the entries. */
export function withChangelog(markdown, entries) {
  const feed = `[Atom feed](${new URL(FEED_PATH, site).href})`;
  return markdown.replace(COMPONENT, () => `${feed}\n\n${entries.trim()}\n`);
}

/** The API changelog's copy, in the same way (openspec change looma-api). */
export function withApiChangelog(markdown, entries) {
  const feed = `[Atom feed](${new URL(API_FEED_PATH, site).href})`;
  return markdown.replace(/^<ApiChangelog \/>\s*$/m, () => `${feed}\n\n${entries.trim()}\n`);
}

/** Without the API pages' layout elements (openspec change looma-api, design.md D4). */
export const withoutLayout = (markdown) =>
  markdown.replace(/^<(?:div class="api-[a-z]+"|\/div)>\n+/gm, '');

/** Insert `> description` after the leading h1 of a Markdown copy, once. */
export function withDescription(markdown, title, description) {
  const body = markdown.replace(/^\s+/, '');
  const heading = `# ${title}`;
  const rest = body.startsWith(heading) ? body.slice(heading.length) : `\n\n${body}`;
  const quote = `> ${description}`;
  if (rest.replace(/^\s+/, '').startsWith(quote)) return `${heading}${rest}`.trimEnd() + '\n';
  return `${heading}\n\n${quote}\n\n${rest.replace(/^\s+/, '')}`.trimEnd() + '\n';
}

/** @param {{ route: string, title: string, description: string }[]} pages */
export default function markdownCopies(pages) {
  return {
    name: 'looma-markdown-copies',
    hooks: {
      'astro:build:done': ({ dir }) => {
        const out = fileURLToPath(dir);
        for (const page of pages) {
          const file = path.join(out, markdownOf(page.route));
          if (!fs.existsSync(file)) continue; // check-site.mjs reports the missing copy
          let next = withDescription(fs.readFileSync(file, 'utf8'), page.title, page.description);
          if (page.route === '/changelog/') {
            next = withChangelog(next, changelogMarkdown(sortNewestFirst(readEntries()), site));
          }
          if (page.route === '/api/changelog/') {
            next = withApiChangelog(next, apiChangelogMarkdown(readApiEntries(), apiVersions()));
          }
          next = withoutLayout(next);
          fs.writeFileSync(file, next);
        }
      },
    },
  };
}
