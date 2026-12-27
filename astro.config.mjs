// @ts-check
import fs from 'node:fs';
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import starlightLlmsTxt from 'starlight-llms-txt';
import starlightPageActions from 'starlight-page-actions';
import { site } from './src/sections.mjs';
import { markdownOf, populatedSections, readPages } from './scripts/lib/pages.mjs';
import markdownCopies from './scripts/lib/markdown-copies.mjs';
import supportChatCsp from './scripts/lib/support-chat-csp.mjs';
import { supportChatConfig } from './src/lib/support-chat.mjs';

// openspec change docs-site: design.md D1 (versions), D3 (IA), D7 (AI), D8 (SEO).
const pages = readPages();
// The optional support chat (openspec change support-chat-embed): off unless both build settings
// are set; a partial or malformed setting fails the build here.
const supportChat = supportChatConfig(process.env);
const populated = populatedSections(pages);

/** @type {{ from: string, to: string }[]} */
const redirects = JSON.parse(fs.readFileSync('./redirects.json', 'utf8'));

// starlight-llms-txt's own llms.txt links only the bundles. The `details` block adds the page
// index the spec requires: every page, its Markdown copy and its description, by section.
const entry = (/** @type {(typeof pages)[number]} */ p) =>
  `- [${p.title}](${site}${markdownOf(p.route)}): ${p.description}`;
const pageIndex = [
  '## Pages',
  ...pages.filter((p) => p.section === null).map(entry),
  ...populated.flatMap((s) => [
    `\n### ${s.label}`,
    ...pages.filter((p) => p.section === s.dir).map(entry),
  ]),
].join('\n');

// The Looma API section has groups of its own (openspec change looma-api, design.md D4).
const apiSidebar = [
  'api',
  'api/first-request',
  'api/send-data',
  'api/tokens-and-access',
  'api/versions',
  'api/limits',
  'api/errors',
  'api/webhooks',
  { label: 'Queries', collapsed: true, items: [{ autogenerate: { directory: 'api/queries' } }] },
  {
    label: 'Mutations',
    collapsed: true,
    items: [{ autogenerate: { directory: 'api/mutations' } }],
  },
  { label: 'Types', collapsed: true, items: ['api/objects', 'api/inputs', 'api/enums'] },
  'api/changelog',
];

export default defineConfig({
  site,
  trailingSlash: 'always',
  build: { format: 'directory' },
  redirects: Object.fromEntries(redirects.map((r) => [r.from, r.to])),
  integrations: [
    starlight({
      title: 'Looma Docs',
      description:
        'User documentation for Looma, the support platform that turns customer conversations into issues, analysis and suggested replies.',
      // The brand kit's wordmark in place of the title text (openspec change docs-brand).
      logo: {
        light: './src/brand/looma-logo-ink-v1.svg',
        dark: './src/brand/looma-logo-paper-v1.svg',
        alt: 'Looma',
        replacesTitle: true,
      },
      customCss: ['./src/styles/brand.css', './src/styles/api.css'],
      favicon: '/favicon.svg',
      defaultLocale: 'root',
      locales: { root: { label: 'English', lang: 'en' } },
      editLink: { baseUrl: 'https://github.com/getLooma/docs/edit/main/' },
      lastUpdated: true,
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/getLooma/docs' }],
      sidebar: populated.map((s) => ({
        label: s.label,
        // Starlight opens the group of the current page (openspec change ux-docs-pass).
        collapsed: true,
        items: s.dir === 'api' ? apiSidebar : [{ autogenerate: { directory: s.dir } }],
      })),
      components: {
        Head: './src/components/Head.astro',
        Footer: './src/components/Footer.astro',
        Sidebar: './src/components/Sidebar.astro',
        // Ours, not starlight-page-actions' (it lets the site's own override win).
        PageTitle: './src/components/PageTitle.astro',
      },
      routeMiddleware: './src/route-data.mjs',
      // src/pages/404.astro
      disable404Route: true,
      plugins: [
        starlightLinksValidator({ errorOnRelativeLinks: false }),
        starlightLlmsTxt({
          projectName: 'Looma',
          description:
            'Looma is a support platform for ecommerce and service teams: it gathers customer conversations from integrations such as Shopify, groups them into issues, analyses them and suggests replies.',
          details: pageIndex,
          customSets: populated.map((s) => ({
            label: s.label,
            description: `the ${s.label} section of the Looma docs`,
            paths: [`${s.dir}/**`],
          })),
        }),
        // Only for the Markdown copies: src/components/PageActions.astro draws the buttons
        // (openspec change ux-docs-pass, design.md D1). No baseUrl: starlight-llms-txt owns
        // every llms*.txt file (openspec change docs-site, design.md D1).
        starlightPageActions(),
      ],
    }),
    markdownCopies(pages),
    supportChatCsp(supportChat),
  ],
});
