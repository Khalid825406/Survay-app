/**
 * React Native 0.86's graphicsConversions.h uses std::format(), which requires
 * NDK 27.1+ to compile. But NDK 27.x hits a separate Windows-only libc++
 * linker bug that breaks every Nitro Modules-based dependency (MMKV, op-sqlite,
 * Reanimated/Worklets) — see mrousavy/nitro#747. Since this project pins NDK
 * 26.1.10909125 in android/build.gradle to work around that, std::format is
 * unavailable, so this patches the single call site to use std::to_string
 * instead (equivalent output for this use — serializing a Yoga percentage
 * value to a folly::dynamic string, e.g. "50%").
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
  'react-native',
  'ReactCommon',
  'react',
  'renderer',
  'core',
  'graphicsConversions.h',
);

if (!fs.existsSync(target)) {
  console.warn('[patchReactNativeStdFormat] graphicsConversions.h not found, skipping.');
  process.exit(0);
}

const contents = fs.readFileSync(target, 'utf8');
const needle = 'return std::format("{}%", dimension.value);';
const replacement = 'return std::to_string(dimension.value) + "%";';

if (contents.includes(replacement)) {
  process.exit(0);
}

if (!contents.includes(needle)) {
  console.warn(
    '[patchReactNativeStdFormat] Expected std::format call not found — graphicsConversions.h may have changed upstream. Skipping patch.',
  );
  process.exit(0);
}

fs.writeFileSync(target, contents.replace(needle, replacement), 'utf8');
console.log('[patchReactNativeStdFormat] Patched graphicsConversions.h to avoid std::format (NDK 26 compat).');
