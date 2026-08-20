/**
 * @op-engineering/op-sqlite's android/build.gradle doesn't read the root
 * project's `ndkVersion` override — it always falls back to whatever NDK its
 * own pinned AGP version (8.7.2) defaults to. On Windows that default NDK
 * hits a known libc++ linker bug (undefined symbol: operator new, etc. —
 * see mrousavy/nitro#747), so this project pins an older NDK in
 * android/build.gradle. This script makes op-sqlite respect that pin too.
 *
 * Runs as a postinstall step since editing node_modules directly doesn't
 * survive `npm install`. Idempotent — safe to run repeatedly.
 */
const fs = require('fs');
const path = require('path');

const target = path.join(
  __dirname,
  '..',
  'node_modules',
  '@op-engineering',
  'op-sqlite',
  'android',
  'build.gradle',
);

if (!fs.existsSync(target)) {
  console.warn('[patchOpSqliteNdkVersion] op-sqlite build.gradle not found, skipping.');
  process.exit(0);
}

const marker = 'rootProject.ext.has("ndkVersion")';
const contents = fs.readFileSync(target, 'utf8');

if (contents.includes(marker)) {
  process.exit(0);
}

const anchor = 'android {\n  namespace "com.op.sqlite"\n';
if (!contents.includes(anchor)) {
  console.warn(
    '[patchOpSqliteNdkVersion] Expected anchor not found — op-sqlite build.gradle may have changed upstream. Skipping patch.',
  );
  process.exit(0);
}

const patched = contents.replace(
  anchor,
  `${anchor}\n  if (rootProject.ext.has("ndkVersion")) {\n    ndkVersion rootProject.ext.get("ndkVersion")\n  }\n`,
);

fs.writeFileSync(target, patched, 'utf8');
console.log('[patchOpSqliteNdkVersion] Patched op-sqlite build.gradle to respect root ndkVersion.');
