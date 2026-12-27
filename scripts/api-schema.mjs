#!/usr/bin/env node
// `just api-schema <dir>`: copy Looma's released API schemas (<version>.graphqls) into api/schemas/,
// or fail with --check when a copy differs or one is missing (openspec change looma-api, design.md D2).
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const schemaFiles = (dir) =>
  fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.graphqls'))
    .sort();

/** The schemas of `from` that `to` lacks or holds differently. */
export function schemaDrift(from, to) {
  return schemaFiles(from).filter((f) => {
    const copy = path.join(to, f);
    return (
      !fs.existsSync(copy) || !fs.readFileSync(copy).equals(fs.readFileSync(path.join(from, f)))
    );
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const [from, flag] = process.argv.slice(2);
  const to = 'api/schemas';
  const drift = schemaDrift(from, to);
  if (flag === '--check') {
    for (const f of drift) console.error(`api-schema: ${to}/${f} differs from the released schema`);
    if (drift.length) process.exit(1);
    console.log('api-schema: ok');
  } else {
    for (const f of drift) fs.copyFileSync(path.join(from, f), path.join(to, f));
    console.log(`api-schema: copied ${drift.length} schema(s)`);
  }
}
