#!/usr/bin/env node
// `just api`: write the API reference pages from the newest schema in api/schemas/, or fail with
// --check when they are not what it would write (openspec change looma-api, design.md D1).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import {
  apiVersions,
  readApiEntries,
  NEEDS_ACTION,
  apiChangelogDir,
  apiSlug,
} from '../src/lib/api-changelog.mjs';
import { renderReference, schemaDifferences } from './lib/api-reference.mjs';
import { data, examples } from '../api/examples.mjs';

const contentDir = 'src/content/docs';
export const generatedDirs = ['api/queries', 'api/mutations'];

const versions = (root) => apiVersions(path.join(root, 'api/versions.json'));
const schemaOf = (version, root = '.') =>
  fs.readFileSync(path.join(root, `api/schemas/${version}.graphqls`), 'utf8');

/** Generated pages that are missing, out of date or left over. */
export function referenceErrors(root = '.') {
  const pages = renderReference(schemaOf(versions(root).at(-1).version, root), { examples, data });
  const errors = [];
  for (const [file, want] of Object.entries(pages)) {
    const at = path.join(root, contentDir, file);
    if (!fs.existsSync(at) || fs.readFileSync(at, 'utf8') !== want)
      errors.push(`${contentDir}/${file}: out of date; run "just api"`);
  }
  for (const dir of generatedDirs) {
    const at = path.join(root, contentDir, dir);
    for (const name of fs.existsSync(at) ? fs.readdirSync(at) : [])
      if (!pages[`${dir}/${name}`]) errors.push(`${contentDir}/${dir}/${name}: not in the schema`);
  }
  return errors;
}

/**
 * API changelog entries that name an unknown version, don't say what to do, or reuse an anchor, and
 * differences between two versions' schemas that no entry of the newer one lists under `schema`.
 */
export function apiChangelogErrors(entries, all, schemas) {
  const errors = [];
  const seen = new Set();
  for (const e of entries) {
    const at = `${apiChangelogDir}/${e.file}`;
    if (!all.some((v) => v.version === e.version))
      errors.push(`${at}: unknown version ${e.version}`);
    if (!e.file.startsWith(`${e.version}-`))
      errors.push(`${at}: the name must start with the version`);
    if (NEEDS_ACTION.includes(e.type) && !e.action)
      errors.push(`${at}: say what to do in "action"`);
    if (!e.body) errors.push(`${at}: say what changed`);
    if (seen.has(apiSlug(e.id))) errors.push(`${at}: another entry has the same anchor`);
    seen.add(apiSlug(e.id));
  }
  all.forEach(({ version }, i) => {
    const own = entries.filter((e) => e.version === version);
    if (!own.length) errors.push(`${apiChangelogDir}: no entry for version ${version}`);
    if (i === 0) return;
    const listed = new Set(own.flatMap((e) => e.schema ?? []));
    for (const key of schemaDifferences(schemas[i - 1], schemas[i]))
      if (!listed.has(key))
        errors.push(`${apiChangelogDir}: ${version} changes ${key}; list it in an entry`);
  });
  return errors;
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  if (process.argv.includes('--check')) {
    const all = versions('.');
    const errors = [
      ...referenceErrors(),
      ...apiChangelogErrors(
        readApiEntries(),
        all,
        all.map((v) => schemaOf(v.version))
      ),
    ];
    for (const e of errors) console.error(`api-reference: ${e}`);
    if (errors.length) process.exit(1);
    console.log('api-reference: ok');
  } else {
    for (const dir of generatedDirs)
      fs.rmSync(path.join(contentDir, dir), { recursive: true, force: true });
    const pages = renderReference(schemaOf(versions('.').at(-1).version), { examples, data });
    for (const [file, source] of Object.entries(pages)) {
      fs.mkdirSync(path.dirname(path.join(contentDir, file)), { recursive: true });
      fs.writeFileSync(path.join(contentDir, file), source);
    }
    console.log(`api-reference: wrote ${Object.keys(pages).length} pages`);
  }
}
