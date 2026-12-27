// The API changelog (openspec change looma-api, design.md D5): entries in src/content/api-changelog/,
// by API version, apart from the product's changelog. Shared by the page, its Markdown copy, the
// feed and the checks.
import fs from 'node:fs';
import { atomFeed, isoDate, readEntries } from './changelog.mjs';

export const apiChangelogDir = 'src/content/api-changelog';
export const API_FEED_PATH = '/api/changelog/feed.xml';
export const API_CHANGELOG = '/api/changelog/';
/** The change types, the ones that may need work first. */
export const TYPES = {
  breaking: 'Breaking',
  deprecated: 'Deprecated',
  changed: 'Changed',
  new: 'New',
  fixed: 'Fixed',
};
/** Types whose entry must say what to do. */
export const NEEDS_ACTION = ['breaking', 'deprecated'];

/** `2027-01-the-looma-api` → `the-looma-api`: the entry's anchor and feed id. */
export const apiSlug = (id) => id.replace(/^\d{4}-\d{2}-/, '');

/** `2028-01-01` → `January 2028`. */
export const monthOf = (date) =>
  new Date(`${isoDate(date)}T00:00:00Z`).toLocaleDateString('en-US', {
    timeZone: 'UTC',
    year: 'numeric',
    month: 'long',
  });

/**
 * One group per version that has entries, newest first; within it, what may need work first.
 * @param {{ version: string, supportedUntil: string }[]} versions oldest first
 */
export function byVersion(entries, versions) {
  const order = Object.keys(TYPES);
  return [...versions]
    .reverse()
    .map((v, i) => ({
      ...v,
      latest: i === 0,
      entries: entries
        .filter((e) => e.version === v.version)
        .sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type) || a.id.localeCompare(b.id)),
    }))
    .filter((g) => g.entries.length);
}

/** The page's Markdown text. */
export const apiChangelogMarkdown = (entries, versions) =>
  byVersion(entries, versions)
    .flatMap((g) => [
      `## ${g.version}`,
      `Works until at least ${monthOf(g.supportedUntil)}.`,
      ...g.entries.flatMap((e) => [
        `### ${e.title}`,
        `_${TYPES[e.type]}_`,
        e.body,
        ...(e.action ? [`**What to do:** ${e.action}`] : []),
      ]),
    ])
    .join('\n\n');

/** Every version of the API, oldest first. */
export const apiVersions = (file = 'api/versions.json') =>
  JSON.parse(fs.readFileSync(file, 'utf8'));

export const readApiEntries = (dir = apiChangelogDir) => readEntries(dir);

/** Atom, one entry per change. `html` is the rendered body. */
export const apiFeed = (entries, site) =>
  atomFeed(
    entries.map((e) => ({
      ...e,
      id: apiSlug(e.id),
      title: `${e.version}: ${e.title}`,
      category: e.type,
    })),
    site,
    {
      page: API_CHANGELOG,
      feed: API_FEED_PATH,
      title: 'Looma API changelog',
      subtitle: 'Every change to the Looma API, by version.',
      categories: TYPES,
    }
  );
