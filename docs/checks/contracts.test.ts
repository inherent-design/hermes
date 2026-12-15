import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

// Tests for the specification only; no host/provider adapter is implemented here.
const require = createRequire(import.meta.url);
const Ajv2020 = require('ajv/dist/2020.js').default;
const addFormats = require('ajv-formats');
const root = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const schema = JSON.parse(readFileSync(join(root, 'docs/contracts/hermes.schema.json'), 'utf8'));
const fixtures: Record<string, Record<string, unknown>> = JSON.parse(
  readFileSync(join(root, 'docs/spec/fixtures.json'), 'utf8'),
);
const ajv = new Ajv2020({ strict: true, allErrors: true });
addFormats(ajv);
ajv.addSchema(schema);
// Compile once, so a schema compiler error is reported once instead of per fixture.
const validators = new Map(
  Object.keys(fixtures).map((name) => [name, ajv.getSchema(`${schema.$id}#/$defs/${name}`)]),
);
const validator = (name: string) => validators.get(name);

test('every public root contract has a valid, closed fixture', () => {
  const names = schema.oneOf.map((entry: { $ref: string }) => entry.$ref.split('/').at(-1));
  assert.deepEqual(Object.keys(fixtures).sort(), names.sort());
  for (const [name, value] of Object.entries(fixtures)) {
    const validate = validator(name);
    assert.ok(validate(value), `${name}: ${ajv.errorsText(validate.errors)}`);
    assert.equal(validate({ ...value, arbitraryCommand: 'never execute incoming text' }), false);
    assert.equal(validate({ ...value, schemaVersion: 99 }), false);
  }
});

type Mutation = { name: string; definition: string; change: (value: any) => void };
const mutations: Mutation[] = [
  {
    name: 'numeric repository identity',
    definition: 'Policy',
    change: (v) => (v.repository.id = 123),
  },
  {
    name: 'foreign host',
    definition: 'Policy',
    change: (v) => (v.repository.host = 'foreign.invalid'),
  },
  { name: 'unknown task', definition: 'Policy', change: (v) => v.tasks.push('run-anything') },
  { name: 'implicit effect allowance', definition: 'Policy', change: (v) => delete v.effects.push },
  {
    name: 'parallel execution outside initial scope',
    definition: 'Policy',
    change: (v) => (v.limits.maxConcurrentJobs = 2),
  },
  {
    name: 'secret in projected event',
    definition: 'Event',
    change: (v) => (v.secret = 'fixture-only'),
  },
  {
    name: 'shell text in claim',
    definition: 'ClaimRequest',
    change: (v) => (v.command = 'fixture-only'),
  },
  {
    name: 'host-selected route path',
    definition: 'ClaimRequest',
    change: (v) => (v.routeId = '../elsewhere'),
  },
  {
    name: 'unknown source replaced with null',
    definition: 'Case',
    change: (v) => (v.source = null),
  },
  {
    name: 'pending case without hydrated source',
    definition: 'Case',
    change: (v) => delete v.source,
  },
  {
    name: 'abbreviated PR commit',
    definition: 'Case',
    change: (v) => (v.source.headCommit = 'abcdef0'),
  },
  {
    name: 'running slot without turn identity',
    definition: 'NativeSlot',
    change: (v) => delete v.turnId,
  },
  {
    name: 'unknown native state labeled done',
    definition: 'NativeSlot',
    change: (v) => (v.phase = 'probably-finished'),
  },
  {
    name: 'automatic wait without revisit trigger',
    definition: 'Report',
    change: (v) => (v.disposition = 'wait-upstream'),
  },
  {
    name: 'model-selected shell effect',
    definition: 'EffectIntent',
    change: (v) => (v.target = { kind: 'shell', command: 'fixture' }),
  },
  {
    name: 'implicit remote branch baseline',
    definition: 'EffectIntent',
    change: (v) => delete v.target.expectedRemoteCommit,
  },
  {
    name: 'unknown outcome with retry guidance',
    definition: 'Problem',
    change: (v) => (v.retry = 'same-request'),
  },
  {
    name: 'unknown outcome mislabeled no effect',
    definition: 'Problem',
    change: (v) => (v.effectState = 'not-started'),
  },
  {
    name: 'result-side arbitrary action',
    definition: 'Report',
    change: (v) => (v.publishNow = true),
  },
  {
    name: 'secret field in security capture',
    definition: 'SourceCapture',
    change: (v) =>
      (v.content = {
        kind: 'security',
        category: 'secret-scanning',
        summary: 'Fixture',
        severity: 'unknown',
        identifiers: [],
        locations: [],
        secret: 'fixture-only',
      }),
  },
  {
    name: 'unbounded sync page',
    definition: 'SyncPage',
    change: (v) => (v.items = Array(101).fill(fixtures.Case)),
  },
  {
    name: 'driver transfer without settlement evidence',
    definition: 'DriverTransfer',
    change: (v) => delete v.settlementDigest,
  },
];
for (const mutation of mutations) {
  test(`reject ${mutation.name}`, () => {
    const value = structuredClone(fixtures[mutation.definition]);
    mutation.change(value);
    assert.equal(validator(mutation.definition)(value), false);
  });
}

test('all typed effect targets validate without implying policy admission', () => {
  const digest = fixtures.EffectIntent.policyDigest;
  const commit = 'a'.repeat(40);
  const targets = [
    {
      kind: 'commit',
      routeId: 'maintenance',
      baseCommit: commit,
      patchDigest: digest,
      messageDigest: digest,
    },
    fixtures.EffectIntent.target,
    {
      kind: 'merge',
      pullRequest: 1,
      headCommit: commit,
      baseCommit: commit,
      method: 'rebase',
      checksDigest: digest,
    },
    { kind: 'prepare-release', commit, tag: 'v0.1.0', checksDigest: digest, artifacts: [] },
    {
      kind: 'publish-release',
      commit,
      tag: 'v0.1.0',
      candidateDigest: digest,
      checksDigest: digest,
      artifacts: [],
    },
    {
      kind: 'collapse-comment',
      commentId: 'fixture-comment',
      bodyDigest: digest,
      updatedAt: '2026-01-01T00:00:00Z',
      ruleDigest: digest,
      classifier: 'SPAM',
    },
  ];
  for (const target of targets) {
    const validate = validator('EffectIntent');
    assert.ok(validate({ ...fixtures.EffectIntent, target }), ajv.errorsText(validate.errors));
  }
  assert.equal((fixtures.Policy.effects as Record<string, unknown>).publishRelease, 'disabled');
});

test('missing, explicit empty, and null remain distinct', () => {
  const initial = structuredClone(fixtures.Case) as any;
  initial.state = 'awaiting-source';
  delete initial.source;
  assert.equal(validator('Case')(initial), true);
  const value = structuredClone(fixtures.EffectIntent) as any;
  assert.equal(validator('EffectIntent')(value), true);
  value.target.expectedRemoteCommit = '';
  assert.equal(validator('EffectIntent')(value), false);
  delete value.target.expectedRemoteCommit;
  assert.equal(validator('EffectIntent')(value), false);
  assert.equal(validator('SyncPage')({ ...fixtures.SyncPage, nextCursor: '' }), false);
});

function markdownFiles(directory: string): string[] {
  return readdirSync(directory).flatMap((name) => {
    const path = join(directory, name);
    if (name === 'node_modules' || name.startsWith('.')) return [];
    return statSync(path).isDirectory() ? markdownFiles(path) : name.endsWith('.md') ? [path] : [];
  });
}

test('maintained documents resolve their selected local links and anchors', () => {
  for (const file of [
    join(root, 'README.md'),
    join(root, 'AGENTS.md'),
    ...markdownFiles(join(root, 'docs')),
  ]) {
    const body = readFileSync(file, 'utf8');
    for (const match of body.matchAll(/\]\(([^)]+)\)/g)) {
      const target = match[1];
      if (/^https?:/.test(target)) continue;
      const [path, anchor] = target.split('#');
      const resolved = path ? resolve(dirname(file), path) : file;
      assert.ok(statSync(resolved).isFile(), `${file}: ${target}`);
      if (anchor) {
        const headings = [...readFileSync(resolved, 'utf8').matchAll(/^#{1,6} (.+)$/gm)].map((h) =>
          h[1]
            .toLowerCase()
            .replace(/[^\p{L}\p{N} _-]/gu, '')
            .replaceAll(' ', '-'),
        );
        assert.ok(headings.includes(anchor), `${file}: missing ${target}`);
      }
    }
    assert.equal(body.includes('/Users/'), false, `${file}: private host path`);
  }
});
