// The API changelog's Atom feed (openspec change looma-api, design.md D5).
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { apiFeed } from '../../../lib/api-changelog.mjs';
import { escapeXml } from '../../../lib/changelog.mjs';
import { site as defaultSite } from '../../../sections.mjs';

export const GET: APIRoute = async ({ site }) => {
  const entries = (await getCollection('apiChangelog')).map((e) => ({
    id: e.id,
    ...e.data,
    html:
      (e.rendered?.html ?? '') +
      (e.data.action ? `<p><strong>What to do:</strong> ${escapeXml(e.data.action)}</p>` : ''),
  }));
  return new Response(apiFeed(entries, (site ?? new URL(defaultSite)).origin), {
    headers: { 'Content-Type': 'application/atom+xml; charset=utf-8' },
  });
};
