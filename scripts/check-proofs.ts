import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import {
  copyFileSync,
  existsSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const pin = JSON.parse(readFileSync(join(root, 'docs/spec/toolchain.json'), 'utf8'));
const bend = process.env.BEND_BIN ?? join(root, '.tools/bend/bin/bend');
const lean = process.env.LEAN_BIN ?? join(root, '.tools/lean/bin/lean');
if (!existsSync(bend) || !existsSync(lean)) {
  throw new Error(
    'Proof tools unavailable. Select verified Bend and Lean with BEND_BIN and LEAN_BIN; see docs/verification.md.',
  );
}
const env = {
  ...process.env,
  BEND_NO_TELEMETRY: '1',
  PATH: `${dirname(lean)}:${process.env.PATH ?? ''}`,
};
function run(command: string, args: string[], cwd: string, expectSuccess = true) {
  const result = spawnSync(command, args, {
    cwd,
    env,
    encoding: 'utf8',
    maxBuffer: 1024 * 1024,
    timeout: 60_000,
  });
  if (result.error) throw result.error;
  if (expectSuccess && result.status !== 0)
    throw new Error(`${command} failed (${result.status}):\n${result.stdout}\n${result.stderr}`);
  return result;
}
const version = (command: string, args: string[]) => run(command, args, root).stdout.trim();
assert.equal(version(bend, ['version']), `bend ${pin.bend.version}`);
assert.ok(version(lean, ['--version']).startsWith(`Lean (version ${pin.lean.version},`));
const directory = mkdtempSync(join(tmpdir(), 'hermes-spec-'));
const names = ['MODEL.bend', 'LAWS.bend', 'PROOF.bend', 'Hermes.lean'];
const digest = (bytes: string | Buffer) =>
  `sha256:${createHash('sha256').update(bytes).digest('hex')}`;
const sources = names.map((name) => {
  const bytes = readFileSync(join(root, 'docs/spec', name));
  copyFileSync(join(root, 'docs/spec', name), join(directory, name));
  assert.equal(digest(readFileSync(join(directory, name))), digest(bytes));
  return { path: `docs/spec/${name}`, digest: digest(bytes) };
});
try {
  const proof = run(bend, ['PROOF.bend', '--verdict'], directory).stdout;
  assert.ok(proof.includes('ALL PROOFS CHECK') && !proof.includes('SOME PROOFS FAIL'), proof);
  const leanSource = readFileSync(join(directory, 'Hermes.lean'), 'utf8');
  assert.equal(/\b(sorry|axiom)\b/.test(leanSource), false, 'Unexpected proof escape or axiom');
  const leanResult = run(lean, ['-DwarningAsError=true', '--run', 'Hermes.lean'], directory).stdout;
  const audits = leanResult.split('\n').filter((line) => line.includes('depends on axioms:'));
  assert.equal(audits.length, 9, 'Every declared Lean theorem needs an axiom audit');
  for (const line of audits) {
    const permitted =
      line
        .match(/\[([^\]]*)\]/)?.[1]
        .split(',')
        .map((name) => name.trim())
        .filter(Boolean) ?? [];
    assert.ok(
      permitted.every((name) => ['propext', 'Quot.sound', 'Classical.choice'].includes(name)),
      line,
    );
  }
  run(bend, ['MODEL.bend', '-o', 'model.mjs'], directory);
  const model = (await import(pathToFileURL(join(directory, 'model.mjs')).href)).default;
  const expected = new Map<string, boolean>();
  for (const line of leanResult.split('\n')) {
    const match = /^(dispatch|effect|transfer):([01]+):([01])$/.exec(line);
    if (match) {
      const key = `${match[1]}:${match[2]}`;
      assert.equal(expected.has(key), false, `Duplicate vector ${key}`);
      expected.set(key, match[3] === '1');
    }
  }
  assert.equal(expected.size, 280);
  for (const [key, value] of expected) {
    const [name, bits] = key.split(':');
    const fn = { dispatch: 'may_dispatch', effect: 'may_effect', transfer: 'may_transfer' }[name];
    assert.ok(fn);
    assert.equal(model[fn](...[...bits].map((bit) => bit === '1')), value, key);
  }
  const modelPath = join(directory, 'MODEL.bend');
  const original = readFileSync(modelPath, 'utf8');
  assert.equal(original.split('Bool.not(entered)').length, 2);
  writeFileSync(modelPath, original.replace('Bool.not(entered)', 'entered'));
  const negative = run(bend, ['PROOF.bend', '--verdict'], directory, false);
  assert.notEqual(negative.status, 0, 'The inverted replay guard must fail');
  assert.ok(`${negative.stdout}\n${negative.stderr}`.includes('SOME PROOFS FAIL'));
  for (const source of sources)
    assert.equal(
      digest(readFileSync(join(root, source.path))),
      source.digest,
      'Inputs changed during qualification',
    );
  console.log(
    JSON.stringify(
      {
        scope: 'Checkpoint-0 decision specifications only',
        bend: pin.bend.version,
        lean: pin.lean.version,
        vectors: expected.size,
        axiomAudits: audits.length,
        negativeGuardRejected: true,
        sources,
      },
      null,
      2,
    ),
  );
} finally {
  rmSync(directory, { recursive: true, force: true });
}
