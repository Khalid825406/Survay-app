/**
 * react-native-google-mobile-ads' Kotlin source references
 * `com.google.android.gms.ads.AgeRestrictedTreatment`, an API only present
 * in play-services-ads 25.3.0+. Those releases were compiled with Kotlin
 * metadata newer than this project's Kotlin compiler (2.1.20) can read —
 * bumping the whole project's Kotlin version to match breaks several other
 * native modules instead. This project pins play-services-ads to 25.2.0
 * (see android/build.gradle's resolutionStrategy.force), so this script
 * strips the one small age-restricted-treatment code path that API version
 * doesn't have. Nothing in this app sets `ageRestrictedTreatment` today.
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
  'react-native-google-mobile-ads',
  'android',
  'src',
  'main',
  'java',
  'io',
  'invertase',
  'googlemobileads',
  'ReactNativeGoogleMobileAdsModule.kt',
);

if (!fs.existsSync(target)) {
  console.warn('[patchGoogleMobileAdsAgeRestriction] target file not found, skipping.');
  process.exit(0);
}

const contents = fs.readFileSync(target, 'utf8');

if (!contents.includes('import com.google.android.gms.ads.AgeRestrictedTreatment')) {
  process.exit(0);
}

let patched = contents.replace('import com.google.android.gms.ads.AgeRestrictedTreatment\n', '');

const block = `    if (requestConfiguration.hasKey("ageRestrictedTreatment")) {
      val ageRestrictedTreatment = requestConfiguration.getString("ageRestrictedTreatment")

      when (ageRestrictedTreatment) {
        "CHILD" -> builder.setAgeRestrictedTreatment(AgeRestrictedTreatment.CHILD)
        "TEEN" -> builder.setAgeRestrictedTreatment(AgeRestrictedTreatment.TEEN)
        "UNSPECIFIED" -> builder.setAgeRestrictedTreatment(AgeRestrictedTreatment.UNSPECIFIED)
      }
    }

`;

if (!patched.includes(block)) {
  console.warn(
    '[patchGoogleMobileAdsAgeRestriction] Expected block not found — library source may have changed upstream. Skipping patch.',
  );
  process.exit(0);
}

patched = patched.replace(block, '');

fs.writeFileSync(target, patched, 'utf8');
console.log('[patchGoogleMobileAdsAgeRestriction] Patched out AgeRestrictedTreatment usage.');
