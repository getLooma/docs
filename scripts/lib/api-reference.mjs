// The Looma API reference (openspec change looma-api, design.md D1 to D4): Markdown pages rendered
// from a released GraphQL schema, whose descriptions are the text, and from api/examples.mjs.
import {
  buildSchema,
  executeSync,
  getNamedType,
  isEnumType,
  isInputObjectType,
  isNonNullType,
  isObjectType,
  isScalarType,
  isSpecifiedScalarType,
  parse,
  validate,
} from 'graphql';

export const ENDPOINT = 'https://api.getlooma.io/graphql';
const MUTATION_COST = 10;

/** `conversationTagsSet` → `conversation-tags-set`, a page's file name. */
export const kebab = (name) => name.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

const directive = (node, name) => node?.directives?.find((d) => d.name.value === name);
const scopeOf = (item) =>
  directive(item?.astNode, 'access')?.arguments.find((a) => a.name.value === 'scope')?.value.value;

/** The access a field or type asks for, as Looma's token form names it. */
export function accessOf(item) {
  const scope = scopeOf(item) ?? scopeOf(item?.type && getNamedType(item.type));
  if (!scope) return null;
  const [verb, what] = scope.split('_');
  return `${verb === 'write' ? 'Read and write' : 'Read'} ${what}`;
}

/** Text from a schema, safe inside MDX: braces and angle brackets only stay in code. */
export function prose(text) {
  return (text ?? '')
    .replace(/\s*\n\s*/g, ' ')
    .split(/(`[^`]*`)/)
    .map((part, i) => (i % 2 ? part : part.replace(/[{}<>]/g, (c) => `\\${c}`)))
    .join('')
    .trim();
}

/** Where a named type is explained, or null for a type everyone knows. */
export function typeHref(type) {
  const { name } = type;
  if (isObjectType(type)) return `/api/objects/#${name.toLowerCase()}`;
  if (isInputObjectType(type)) return `/api/inputs/#${name.toLowerCase()}`;
  if (isEnumType(type)) return `/api/enums/#${name.toLowerCase()}`;
  return name === 'DateTime' ? '/api/enums/#datetime' : null;
}

function typeText(type) {
  const href = typeHref(getNamedType(type));
  const text = `\`${type}\``;
  return href ? `[${text}](${href})` : text;
}

/** One list item per field or argument: name, type, whether it is required, what it is. */
function entries(items, { input = false } = {}) {
  return items
    .map((f) => {
      const required = input && isNonNullType(f.type) && f.defaultValue === undefined;
      const head = `- **\`${f.name}\`** ${typeText(f.type)}${required ? ' _Required_' : ''}`;
      const args = f.args?.length
        ? `Takes ${f.args.map((a) => `\`${a.name}: ${a.type}\``).join(', ')}.`
        : '';
      const body = [prose(f.description), args].filter(Boolean).join(' ');
      return body ? `${head}\n\n  ${body}` : head;
    })
    .join('\n');
}

const block = (cls, body) => `<div class="${cls}">\n\n${body}\n\n</div>`;
const fields = (map, options) => block('api-fields', entries(Object.values(map), options));

/** A mutation that sends records, each of which costs a point. */
const isUpsert = (name) => name.endsWith('Upsert');

/**
 * What a query costs, as the server counts it: an object 1, a list `first` times its item, a
 * mutation 10, and 1 for each record an upsert sends. A field marked @embedded, or of a type that
 * needs no access, comes with its object for nothing; a request costs at least 1.
 */
export function costOf(schema, document, variables = {}) {
  const number = (node) =>
    Number(node.kind === 'Variable' ? variables[node.name.value] : node.value);
  const walk = (set, parent) =>
    (set?.selections ?? []).reduce((sum, sel) => {
      const field = parent.getFields()[sel.name.value];
      const type = getNamedType(field.type);
      if (!isObjectType(type) || type.name === 'PageInfo' || directive(field.astNode, 'embedded'))
        return sum;
      if (!type.name.endsWith('Connection'))
        return sum + (accessOf(field) ? 1 : 0) + walk(sel.selectionSet, type);
      const first = number(sel.arguments.find((a) => a.name.value === 'first').value);
      const nodes = sel.selectionSet.selections.find((s) => s.name.value === 'nodes');
      const item = getNamedType(type.getFields().nodes.type);
      return sum + first * (1 + walk(nodes?.selectionSet, item));
    }, 0);
  const [operation] = document.definitions;
  if (operation.operation === 'mutation') {
    const { name } = operation.selectionSet.selections[0];
    if (!isUpsert(name.value)) return MUTATION_COST;
    return MUTATION_COST + Object.values(variables.input).find(Array.isArray).length;
  }
  return Math.max(1, walk(operation.selectionSet, schema.getQueryType()));
}

/** Runs an example against the schema: its errors, or its answer as the API gives it. */
export function runExample(schema, name, example, data) {
  const document = parse(example.query);
  const errors = validate(schema, document).map((e) => e.message);
  if (errors.length) return { errors };
  const rootValue = example.result ? { [name]: example.result } : data;
  const result = executeSync({ schema, document, rootValue, variableValues: example.variables });
  if (result.errors) return { errors: result.errors.map((e) => e.message) };
  return {
    errors: [],
    answer: JSON.parse(JSON.stringify(result.data)),
    cost: costOf(schema, document, example.variables),
  };
}

const fence = (lang, code) => `\`\`\`${lang}\n${code}\n\`\`\``;
const indent = (text, by) => text.replace(/\n(?=.)/g, `\n${' '.repeat(by)}`);

/** The example in each language, all sending the same request. */
export function requestTabs({ query, variables, idempotencyKey: key }) {
  const one = query.replace(/\s+/g, ' ');
  const body = JSON.stringify({ query: one, ...(variables && { variables }) }, null, 2);
  const vars = variables && JSON.stringify(variables, null, 2);
  const python = vars?.replace(/\bnull\b/g, 'None').replace(/\btrue\b/g, 'True');
  return [
    [
      'GraphQL',
      fence('graphql', query) + (vars ? `\n\n${fence('json title="Variables"', vars)}` : ''),
    ],
    [
      'curl',
      fence(
        'sh',
        [
          `curl ${ENDPOINT} \\`,
          '  -H "Authorization: Bearer $LOOMA_TOKEN" \\',
          '  -H "Content-Type: application/json" \\',
          ...(key ? [`  -H "Idempotency-Key: ${key}" \\`] : []),
          `  --data @- <<'JSON'`,
          body,
          'JSON',
        ].join('\n')
      ),
    ],
    [
      'JavaScript',
      fence(
        'js',
        `const response = await fetch('${ENDPOINT}', {
  method: 'POST',
  headers: {
    Authorization: \`Bearer \${process.env.LOOMA_TOKEN}\`,
    'Content-Type': 'application/json',${key ? `\n    'Idempotency-Key': '${key}',` : ''}
  },
  body: JSON.stringify({
    query: \`${indent(query, 4)}\`,${vars ? `\n    variables: ${indent(vars, 4)},` : ''}
  }),
});
const { data, errors } = await response.json();`
      ),
    ],
    [
      'Python',
      fence(
        'python',
        `import os
import requests

query = """
${query}
"""${python ? `\nvariables = ${python}` : ''}

response = requests.post(
    "${ENDPOINT}",
    headers={
        "Authorization": f"Bearer {os.environ['LOOMA_TOKEN']}",${key ? `\n        "Idempotency-Key": "${key}",` : ''}
    },
    json={"query": query${python ? ', "variables": variables' : ''}},
    timeout=30,
)
answer = response.json()`
      ),
    ],
    [
      'Go',
      fence(
        'go',
        `body := strings.NewReader(\`${body}\`)
req, err := http.NewRequest("POST", "${ENDPOINT}", body)
if err != nil {
	return err
}
req.Header.Set("Authorization", "Bearer "+os.Getenv("LOOMA_TOKEN"))
req.Header.Set("Content-Type", "application/json")${key ? `\nreq.Header.Set("Idempotency-Key", "${key}")` : ''}

res, err := http.DefaultClient.Do(req)
if err != nil {
	return err
}
defer res.Body.Close()
answer, err := io.ReadAll(res.Body)`
      ),
    ],
  ];
}

const page = ({ title, description, order, toc = true, component = false }, body) =>
  [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    'sidebar:',
    `  order: ${order}`,
    ...(toc ? [] : ['tableOfContents: false']),
    '---',
    '',
    ...(component ? ["import { TabItem, Tabs } from '@astrojs/starlight/components';", ''] : []),
    body.trim(),
    '',
  ].join('\n');

function costText(field, isMutation) {
  if (isUpsert(field.name)) return '10 points, and 1 for each one you send';
  if (isMutation) return '10 points';
  return getNamedType(field.type).name.endsWith('Connection')
    ? '1 point for each item you ask for'
    : '1 point';
}

function operationPage(schema, field, kind, order, example, data) {
  const { answer, cost, errors } = runExample(schema, field.name, example, data);
  if (errors.length) throw new Error(`example ${field.name}: ${errors.join('; ')}`);
  const isMutation = kind === 'mutation';
  const returned = getNamedType(field.type);
  const result = isMutation ? { data: answer } : { data: answer };
  const input = isMutation && getNamedType(field.args[0].type);
  const left = [
    prose(field.description),
    block(
      'api-facts',
      [
        `- **Access:** ${accessOf(field) ?? 'Any token'}`,
        `- **Cost:** ${costText(field, isMutation)}`,
      ].join('\n')
    ),
    ...(example.notes ? [example.notes] : []),
    input ? '## Input' : '## Arguments',
    input
      ? fields(input.getFields(), { input: true })
      : block('api-fields', entries(field.args, { input: true })),
    '## Returns',
    ...(isMutation || returned.name.endsWith('Connection')
      ? [prose(returned.description), fields(returned.getFields())].filter(Boolean)
      : [`${typeText(field.type)}. ${prose(returned.description)}`]),
  ].join('\n\n');
  const right = [
    '## Example',
    '<Tabs syncKey="api-language">',
    ...requestTabs(example).map(
      ([label, code]) => `<TabItem label="${label}">\n\n${code}\n\n</TabItem>`
    ),
    '</Tabs>',
    `The answer. This request costs ${cost > 1 && !isMutation ? 'up to ' : ''}${cost} ${cost === 1 ? 'point' : 'points'}.`,
    fence('json', JSON.stringify(result, null, 2)),
  ].join('\n\n');
  return page(
    { title: field.name, description: example.description, order, toc: false, component: true },
    block('api-columns', `${block('api-text', left)}\n\n${block('api-example', right)}`)
  );
}

const byName = (a, b) => a.name.localeCompare(b.name);

function typePage(meta, intro, types, render) {
  const body = types
    .map((t) => [`## ${t.name}`, prose(t.description), render(t)].filter(Boolean).join('\n\n'))
    .join('\n\n');
  return page(meta, `${intro}\n\n${body}`);
}

/**
 * Every generated page of the reference, as { [path under src/content/docs]: source }.
 * Throws when an operation has no example or an example does not run.
 */
export function renderReference(sdl, { examples, data }) {
  const schema = buildSchema(sdl);
  const out = {};
  const operations = [
    ['query', 'queries', schema.getQueryType(), 100],
    ['mutation', 'mutations', schema.getMutationType(), 200],
  ];
  const roots = operations.map(([, , type]) => type.name);
  const names = operations.flatMap(([, , type]) => Object.keys(type.getFields()));
  for (const name of Object.keys(examples))
    if (!names.includes(name)) throw new Error(`example ${name}: no such query or mutation`);
  for (const [kind, dir, type, base] of operations) {
    Object.values(type.getFields())
      .sort(byName)
      .forEach((field, i) => {
        const example = examples[field.name];
        if (!example) throw new Error(`${field.name}: no example in api/examples.mjs`);
        const file = `api/${dir}/${kebab(field.name)}.mdx`;
        out[file] = operationPage(schema, field, kind, base + i, example, data);
      });
  }
  const types = Object.values(schema.getTypeMap())
    .filter((t) => !t.name.startsWith('__') && !roots.includes(t.name))
    .sort(byName);

  out['api/objects.md'] = typePage(
    {
      title: 'Objects',
      description:
        'Every object the Looma API returns, with its fields, their types and the access a token needs to read them.',
      order: 300,
    },
    'What queries and mutations return. A type ending in `!` is never null, and one in brackets, such as `[Tag!]!`, is a list.',
    types.filter(isObjectType),
    (t) => {
      const access = accessOf(t);
      return [
        ...(access ? [block('api-facts', `- **Access:** ${access}`)] : []),
        fields(t.getFields()),
      ].join('\n\n');
    }
  );
  out['api/inputs.md'] = typePage(
    {
      title: 'Inputs',
      description:
        'Every input the Looma API accepts: the filters of the lists and the values that mutations take.',
      order: 301,
    },
    'What you send in arguments. Leave out a field that is not required, unless you want to clear it with null.',
    types.filter(isInputObjectType),
    (t) => fields(t.getFields(), { input: true })
  );
  const enums = types.filter(isEnumType);
  const dateTime = types.filter((t) => isScalarType(t) && t.name === 'DateTime');
  out['api/enums.md'] = typePage(
    {
      title: 'Enums and scalars',
      description:
        'The fixed values that fields of the Looma API can hold, such as the status of a conversation, and its date format.',
      order: 302,
    },
    'The values a field can hold. Write them without quotes in a query and with quotes in JSON variables.',
    [...enums, ...dateTime],
    (t) =>
      isEnumType(t)
        ? block(
            'api-fields',
            t
              .getValues()
              .map(
                (v) => `- **\`${v.name}\`**${v.description ? `\n\n  ${prose(v.description)}` : ''}`
              )
              .join('\n')
          )
        : ''
  );
  return out;
}

/** Every element of a schema with its shape, for comparing two versions. */
export function coordinates(sdl) {
  const out = new Map();
  for (const type of Object.values(buildSchema(sdl).getTypeMap())) {
    if (type.name.startsWith('__') || isSpecifiedScalarType(type)) continue;
    out.set(type.name, type.constructor.name);
    if (isEnumType(type)) for (const v of type.getValues()) out.set(`${type.name}.${v.name}`, '');
    if (!isObjectType(type) && !isInputObjectType(type)) continue;
    for (const f of Object.values(type.getFields())) {
      out.set(
        `${type.name}.${f.name}`,
        `${f.type} ${scopeOf(f) ?? ''} ${f.deprecationReason ?? ''}`
      );
      for (const a of f.args ?? []) out.set(`${type.name}.${f.name}(${a.name}:)`, `${a.type}`);
    }
  }
  return out;
}

/** What differs between two versions: what was added, removed or changed, as schema coordinates. */
export function schemaDifferences(before, after) {
  const [a, b] = [coordinates(before), coordinates(after)];
  const parentIsNew = (key) => {
    const parent = key.includes('(') ? key.slice(0, key.indexOf('(')) : key.split('.')[0];
    return parent !== key && a.has(parent) !== b.has(parent);
  };
  return [...new Set([...a.keys(), ...b.keys()])]
    .filter((key) => a.get(key) !== b.get(key) && !parentIsNew(key))
    .sort();
}
