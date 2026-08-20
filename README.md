# Survey Rewards App

Production-track React Native CLI app (TypeScript, Clean Architecture, feature-based folders). Built incrementally — see **Build status** below for what's real vs. still to come.

## Stack

React Native 0.86 (CLI, New Architecture) · React 19 · React Navigation v7 · Redux Toolkit + Redux Persist · TanStack Query · React Hook Form · Axios · MMKV v4 (Nitro Modules) · `@op-engineering/op-sqlite` (offline prep) · Firebase Messaging · Reanimated 4 · Gesture Handler · SVG · `@d11/react-native-fast-image` (maintained New-Arch fork) · React Native Vector Icons · React Native Paper (MD3) · Lottie · react-native-maps · react-native-keychain · Google Sign-In · react-native-video · react-native-config.

## Getting started

```bash
npm install                   # also runs postinstall patches — see below
cp .env.example .env          # fill in real values — see below
npx react-native run-android  # Windows can only build/run Android, not iOS
```

### Windows-only setup (read this before your first build)

This stack (RN 0.86 New Architecture + Nitro Modules-based native deps: MMKV v4, op-sqlite, Reanimated 4/Worklets) only builds reliably on Windows if two environment quirks are fixed first — both are one-time machine setup, not project config:

1. **Project path must be short, with no spaces.** The NDK's CMake/Ninja toolchain hits `CMAKE_OBJECT_PATH_MAX` (250 chars) on deeply nested paths and fails with `ninja: error: manifest 'build.ninja' still dirty after 100 tries`. Keep the project at something like `C:\dev\survey-rewards-app`, not nested under `Desktop\...\long folder names with spaces`.
2. **Android SDK path must have no spaces**, even if the project path is fine. A username with a space (e.g. `C:\Users\John Smith\AppData\Local\Android\Sdk`) triggers Windows 8.3 short-name mangling in the NDK 27 toolchain (`CLANG_~1.EXE` instead of `clang++.exe`), which breaks libc++ linking with `ld.lld: error: undefined symbol: operator new` and similar — misleadingly looks like an NDK/Nitro Modules bug, but it's actually the mangled path. Fix once with a directory junction and point Gradle at it:
   ```powershell
   New-Item -ItemType Junction -Path "C:\AndroidSdk" -Target "$env:LOCALAPPDATA\Android\Sdk"
   ```
   ```properties
   # android/local.properties
   sdk.dir=C:\\AndroidSdk
   ```

With both fixed, NDK 27.1.12297006 (the RN 0.86 default) builds cleanly — no NDK downgrade needed.

### Required credentials before this is runnable against a real backend

| What | Where | Placeholder file |
|---|---|---|
| Backend REST base URL | `.env` → `API_BASE_URL` | `.env.example` |
| Firebase project (Messaging) | `android/app/google-services.json` | `google-services.example.json` (copy → replace) |
| Google Sign-In web client ID | `.env` → `GOOGLE_WEB_CLIENT_ID` | `.env.example` |
| Google Maps API key (Android) | `.env` → `MAPS_API_KEY_ANDROID` | `.env.example` |
| AdMob app/unit IDs | `.env` → `ADMOB_*` | `.env.example` |

`.env` and `google-services.json` are gitignored — never commit real keys. The app **builds and runs with placeholder values**; features that need real credentials will fail gracefully (empty ad config, no push notifications) rather than crash, until you swap them in.

## Architecture

- **Feature-based folders** under `src/features/<feature>/{screens,components,hooks}` — one folder per product area (authentication, home, survey, wallet, withdraw, advertisement, banner, notification, profile).
- **Redux Toolkit** (`src/redux`) owns client/session state only: auth session status, cached user profile, active survey-taking session, wallet balance snapshot, active ad session, notification unread count/FCM token. Tokens themselves live in the OS keychain (`src/storage/secureStorage.ts`), never in Redux/MMKV.
- **TanStack Query** (`src/services/queryClient.ts`) owns server state: survey lists/details, wallet transactions, reward/withdrawal history, banners, notifications. Not yet wired to screens — that lands with each feature module.
- **Axios client** (`src/services/api/client.ts`): injects the JWT from Keychain, does a single-flight refresh-token retry on 401 (a second 401 during refresh awaits the same in-progress refresh promise), retries transient network/5xx errors with backoff, and emits a `sessionExpired` event (`authEvents.ts`) that the store subscribes to and turns into a full logout — no circular import between the api layer and the store.
- **Theme** (`src/theme`): light/dark palettes, MD3 Paper theme, React Navigation theme, all driven by one `ThemeProvider` whose mode (`light`/`dark`/`system`) persists to MMKV. Toggle it from Profile → Appearance.
- **Storage**: MMKV for fast non-secret key/value (theme, onboarding flag), SQLite schema prepared via `@op-engineering/op-sqlite` (not yet wired into the survey flow) for offline survey caching + answer drafts + a sync queue.

## Build status

**Done (this pass):** folder structure, theme system, env config, MMKV+SQLite storage, full Axios API layer (all 9 service modules from the spec: auth, profile, survey, wallet, reward, withdrawal, advertisement, banner, notification), Redux store + 6 slices, React Query client, common components (Button, Card, Input/FormTextInput, Loader, Skeleton, EmptyState, ErrorState, Toast, Screen), Splash → Onboarding (3 screens) → OTP Login → Google Sign-In auth flow (real, wired to the API layer and Keychain), bottom-tab shell (Home/Surveys/Wallet/Profile) with real theme/session state, Profile screen with working theme switcher and logout.

**Not yet built** (original spec order — pick up any time):
8. Home dashboard content (featured/latest survey, banner slider, rewarded-video section, recent activity) — needs `SurveyCard`, `BannerCarousel`, `RewardCard` components
9. Survey-taking flow (question renderer for all 10 question types, progress bar, validation, submit, completion screen)
10. Wallet detail (transaction/reward history lists, pagination)
11. Withdrawal (UPI form, status history)
12–14. Hybrid ad system (third-party rewarded video abstraction, custom video ad player with 100%-completion gating, banner ad placements)
15. Push notifications (FCM handler wiring, in-app list, deep links)
16. Profile edit form
17+. Remaining common components (`VideoPlayer`, `SurveyCard`, `WalletCard`, `RewardCard`, `BannerCarousel` — folders exist, empty)

## Notes / deviations from the spec worth knowing about

- `react-native-fast-image` is unmaintained and incompatible with the New Architecture; swapped for the actively-maintained fork `@d11/react-native-fast-image` (drop-in API).
- `react-native-sqlite-storage` (the spec's implied choice) is abandoned and references `jcenter()`, which no longer exists as a Gradle repository — it cannot build on any current toolchain. Swapped for `@op-engineering/op-sqlite`, which is actively maintained and New Architecture-compatible.
- `react-native-video` and `react-native-config` aren't in the spec's explicit dependency list but are added because they're structurally required (video ad playback; env-driven build config) — flagging in case you want a different choice.
- `react-native-mmkv` is now on v4, a full rewrite on Nitro Modules with a different API (`createMMKV()` instead of `new MMKV()`) — the storage wrapper already accounts for this.
- Two `postinstall` scripts (`scripts/patchOpSqliteNdkVersion.js`, `scripts/patchReactNativeStdFormat.js`) patch `node_modules` after every install. The first makes `op-sqlite` respect this project's pinned NDK version (its own `build.gradle` otherwise ignores it and silently uses a different NDK, which caused real build failures during development). The second replaces a single `std::format()` call in RN's own `graphicsConversions.h` with `std::to_string()` — harmless and no longer strictly required now that NDK 27.1 (which supports `std::format`) is confirmed working, but left in place since it's a one-line, equivalent-output change with no downside.
#   S u r v a y - a p p  
 