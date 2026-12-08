#!/usr/bin/env node
// `just brand`: fetch the pinned brand files from https://getlooma.io/brand/, refusing any file
// whose sha256 differs from src/brand/sources.json, and regenerate public/favicon.svg
// (openspec change docs-brand, design.md D1 and D2). Usage: brand.mjs [root]
import { fetchBrand } from './lib/brand.mjs';

try {
  const written = await fetchBrand(process.argv[2] ?? '.');
  for (const rel of written) console.log(`brand: ${rel}`);
  console.log('brand: public/favicon.svg generated');
} catch (e) {
  console.error(`brand: ${e.message}`);
  process.exit(1);
}
