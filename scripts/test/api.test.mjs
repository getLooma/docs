// The Looma API section (openspec change looma-api): the reference rendered from a schema, its
// examples, schema differences, the API changelog, its feed and the Markdown copies.
import fs from 'node:fs';
import path from 'node:path';
import { buildSchema, parse } from 'graphql';
import { describe, expect, it } from 'vitest';
import { data, examples } from '../../api/examples.mjs';
import { apiChangelogErrors } from '../api-reference.mjs';
import { schemaDrift } from '../api-schema.mjs';
import {
  costOf,
  prose,
  renderReference,
  runExample,
  schemaDifferences,
} from '../lib/api-reference.mjs';
import { contrast } from '../lib/brand.mjs';
import { withoutLayout } from '../lib/markdown-copies.mjs';
import { apiChangelogMarkdown, apiFeed, byVersion } from '../../src/lib/api-changelog.mjs';
import { tempDir, write } from './helpers.mjs';

const sdl = fs.readFileSync('api/schemas/2027-01.graphqls', 'utf8');
const schema = buildSchema(sdl);
const small = (fields, extra = '') =>
  `directive @access(scope: String!) on OBJECT | FIELD_DEFINITION
   type Query { thing(id: ID!): Thing } type Mutation { thingSet(input: In!): Out! }
   input In { id: ID! } type Out { ok: Boolean! }
   type Thing @access(scope: "read_things") { id: ID! ${fields} } ${extra}`;

describe('the reference', () => {
  const pages = renderReference(sdl, { examples, data });

  it('has a page for every query and mutation, and one for each kind of type', () => {
    expect(Object.keys(pages)).toContain('api/queries/conversations.mdx');
    expect(Object.keys(pages)).toContain('api/mutations/conversation-tags-set.mdx');
    expect(Object.keys(pages)).toHaveLength(26 + 3);
  });

  it('says what an operation needs, takes and costs', () => {
    const page = pages['api/queries/conversations.mdx'];
    expect(page).toContain('- **Access:** Read conversations');
    expect(page).toContain('**`first`** `Int!` _Required_');
    expect(page).toContain('[`ConversationFilter`](/api/inputs/#conversationfilter)');
    expect(page).toContain('This request costs up to 4 points.');
    expect(pages['api/mutations/message-create.mdx']).toContain(
      '- **Access:** Read and write conversations'
    );
  });

  it('refuses an operation without an example, and an example of nothing', () => {
    const { tags: _, ...rest } = examples;
    expect(() => renderReference(sdl, { examples: rest, data })).toThrow('tags: no example');
    const extra = { ...examples, nope: examples.tags };
    expect(() => renderReference(sdl, { examples: extra, data })).toThrow('example nope');
  });

  it('refuses an example that asks for a field the schema lacks, or has the wrong data', () => {
    const query = '{ members(first: 1) { nodes { nope } } }';
    expect(runExample(schema, 'members', { query }, data).errors[0]).toContain('nope');
    const good = '{ members(first: 1) { nodes { email } } }';
    const bad = { members: { nodes: [{ email: null }] } };
    expect(runExample(schema, 'members', { query: good }, bad).errors).toHaveLength(1);
  });

  it('keeps braces and angle brackets out of MDX, except in code', () => {
    expect(prose('a <b> {c} `{d}`\n  next')).toBe('a \\<b\\> \\{c\\} `{d}` next');
  });
});

describe('costOf', () => {
  it('counts each record an upsert sends, and nothing for a job', () => {
    const send =
      'mutation($input: CustomersUpsertInput!) { customersUpsert(input: $input) { job { id } } }';
    const input = { customers: [{ email: 'a@example.com' }, { email: 'b@example.com' }] };
    expect(costOf(schema, parse(send), { input })).toBe(12);
    expect(costOf(schema, parse('{ job(id: "x") { problems { index } } }'))).toBe(1);
  });

  it.each([
    ['{ conversation(id: "1") { id } }', 1],
    ['{ conversation(id: "1") { tags { id } customer { id } } }', 2],
    ['{ conversations(first: 50) { nodes { customer { id } } } }', 100],
    ['{ conversations(first: 2) { nodes { messages(first: 10) { nodes { id } } } } }', 22],
    ['mutation { conversationTagsSet(input: {conversationId: "1", tagIds: []}) { tagIds } }', 10],
  ])('%s', (query, cost) => {
    expect(costOf(schema, parse(query))).toBe(cost);
  });
});

describe('schemaDifferences', () => {
  it('names what was added, removed and changed, and a new type once', () => {
    const before = small('name: String old: Int', 'enum Color { RED }');
    const after = small(
      'name: String! size: Size',
      'enum Color { RED BLUE } type Size { cm: Int }'
    );
    expect(schemaDifferences(before, after)).toEqual([
      'Color.BLUE',
      'Size',
      'Thing.name',
      'Thing.old',
      'Thing.size',
    ]);
    expect(schemaDifferences(before, before)).toEqual([]);
  });
});

const versions = [
  { version: '2027-01', supportedUntil: '2028-01-01' },
  { version: '2027-04', supportedUntil: '2028-04-01' },
];
const entry = (version, type, slug, more = {}) => ({
  id: `${version}-${slug}`,
  file: `${version}-${slug}.md`,
  version,
  type,
  title: slug,
  date: `${version}-01`,
  body: 'What changed.',
  ...more,
});

describe('the API changelog', () => {
  const first = entry('2027-01', 'new', 'first');
  const added = entry('2027-04', 'new', 'added', { schema: ['Thing.size'] });
  const broken = entry('2027-04', 'breaking', 'broken', {
    action: 'Ask for `size`.',
    schema: ['Thing.name'],
  });

  it('groups by version, the newest first, and puts breaking changes first', () => {
    const groups = byVersion([first, added, broken], versions);
    expect(groups.map((g) => [g.version, g.latest])).toEqual([
      ['2027-04', true],
      ['2027-01', false],
    ]);
    expect(groups[0].entries.map((e) => e.title)).toEqual(['broken', 'added']);
  });

  it('accepts complete entries', () => {
    const schemas = [small('name: String'), small('name: String! size: Int')];
    expect(apiChangelogErrors([first, added, broken], versions, schemas)).toEqual([]);
  });

  it('names a schema change without an entry, a missing action and an unknown version', () => {
    const schemas = [small('name: String'), small('name: String! size: Int')];
    const wrong = { ...broken, action: undefined, schema: [] };
    const lost = entry('2030-01', 'new', 'lost');
    const errors = apiChangelogErrors([first, added, wrong, lost], versions, schemas).join('\n');
    expect(errors).toContain('2027-04 changes Thing.name');
    expect(errors).toContain('say what to do in "action"');
    expect(errors).toContain('unknown version 2030-01');
  });

  it('is in the Markdown copy and in a feed of its own', () => {
    expect(apiChangelogMarkdown([first, broken], versions)).toContain(
      '## 2027-04\n\nWorks until at least April 2028.\n\n### broken\n\n_Breaking_\n\nWhat changed.\n\n**What to do:** Ask for `size`.'
    );
    const feed = apiFeed([broken], 'https://docs.getlooma.io');
    expect(feed).toContain('<title>Looma API changelog</title>');
    expect(feed).toContain('<title>2027-04: broken</title>');
    expect(feed).toContain('https://docs.getlooma.io/api/changelog/#broken');
    expect(feed).toContain('label="Breaking"');
  });
});

it('withoutLayout leaves the text of a page', () => {
  const source = '<div class="api-text">\n\nText.\n\n</div>\n\n```sh\ncurl\n```\n';
  expect(withoutLayout(source)).toBe('Text.\n\n```sh\ncurl\n```\n');
});

it('schemaDrift names a copy that differs or is missing', () => {
  const [from, to] = [tempDir(), tempDir()];
  write(from, 'a.graphqls', 'one');
  write(from, 'b.graphqls', 'two');
  write(from, 'c.graphqls', 'three');
  write(to, 'a.graphqls', 'one');
  write(to, 'b.graphqls', 'changed');
  expect(schemaDrift(from, to)).toEqual(['b.graphqls', 'c.graphqls']);
});

it('the chip colours reach AA in both themes', () => {
  const css = fs.readFileSync(path.join('src/styles/api.css'), 'utf8');
  const [dark, light] = css.split(":root[data-theme='light']");
  for (const theme of [dark, light])
    for (const name of ['danger', 'good', 'warn']) {
      const value = (part) => new RegExp(`--api-${name}-${part}: (#[0-9a-f]{6})`).exec(theme)[1];
      expect(contrast(value('text'), value('bg'))).toBeGreaterThanOrEqual(4.5);
    }
});
