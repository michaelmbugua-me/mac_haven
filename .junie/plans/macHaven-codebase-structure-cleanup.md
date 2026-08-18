---
sessionId: session-260818-152125-1o7e
---

# Audit Findings

### Overview
MacHaven is a small Angular 21 (standalone components, Vitest) marketing-site app with a clean top-level layout (`core/`, `features/{home,about,services,case-study,contact}`, `shared/`). However, deep inspection shows the project is a **fork/rename of a previous "Lukenya University" project** that was never fully cleaned up. This left substantial dead code, broken tooling, and repo-hygiene issues layered on top of an otherwise reasonable structure. No functional/UI change is proposed — this is a structural cleanup.

### Finding 1 — Dead / orphaned code (~2/3 of `shared/` and all of `core/`)
- `src/app/core/services/wp-api.service.ts` + `src/app/core/models/wp-models.ts` (12 WordPress model interfaces: `WpSchool`, `WpProgram`, `WpCampusLife`, `WpNews`, etc.) are **never imported anywhere** in `features/` or `shared/`. It's a full CMS client for a university site that doesn't apply to this hospitality/marketing app.
- 6 of the 12 components in `shared/` are unused: `hero-section`, `leadership-message-section`, `scholarship-section` (a.k.a. `scholarship/`), `stats-band`, `team-section`, `cta-faq`. `error-message` and `loading-spinner` are also unused.
- `provideHttpClient()` in `app.config.ts` currently exists only to support the unused `WpApiService`.
- `environments/environment.ts` only exists to hold `wpApiUrl` for the unused service.

### Finding 2 — Legacy "Lukenya University" identity leaking through config
- `angular.json` project key is `"lukenya_uni"` (mismatched with `package.json` name `"mac_haven"`); build output goes to `dist/lukenya_uni/...`.
- `proxy.conf.json` proxies `/wp-json` to `http://lukenyauni.local`.
- `wp-api.service.ts` contains a `lukenyaApi` variable and `/lukenya/v1` endpoint path.
- `src/app/app.spec.ts` asserts `expect(...).toContain('Hello, lukenya_uni')` — text that doesn't exist in `app.html` (which only renders `<app-header/><router-outlet/><app-footer/>`). This test currently fails/is meaningless.

### Finding 3 — Broken, non-functional test infrastructure
- `tests/home.spec.ts` is a full Playwright (`@playwright/test`) suite asserting on a university site (`/academics`, `/application-overview`, `.programs`, `app-scholarship-section`, news/campus-life sections) — none of which exist in the current `app.routes.ts` or `HomeComponent`.
- `@playwright/test` is **not a devDependency** in `package.json`, and there is **no `playwright.config.ts`** anywhere in the repo — this suite cannot be executed at all today.
- The only test runner wired into `angular.json` (`"test": { "builder": "@angular/build:unit-test" }`) is Vitest, and its one real spec (`app.spec.ts`) already fails per Finding 2.
- Net result: **0 working tests** in the project despite test infrastructure appearing to exist.

### Finding 4 — Repo hygiene: build artifacts and OS files committed to git
- `dist/lukenya_uni/**` (85 files: JS bundles, `3rdpartylicenses.txt`, copied `public/` assets) is committed to git. `.gitignore` never excludes `dist/`.
- 5 `.DS_Store` files are committed (root, `src/`, `public/`, `public/about/`, `public/home/`). `.gitignore` never excludes `.DS_Store`.
- `.gitignore` already has Playwright-specific ignore rules (`/test-results/`, `/playwright-report/`, etc.) even though Playwright isn't installed — further evidence of leftover scaffolding.

### Finding 5 — Data/model duplication in feature components
- `ServiceItem` is independently redefined with **different shapes** in `features/home/home.ts` (`{icon,title,description}`) and `features/services/services.ts` (`{number,title,description,image}`) — same concept name, incompatible shape, no shared model.
- All page content (service lists, process steps, insights, case studies, team bios) is hardcoded as literal arrays inside component classes rather than living in a dedicated content/data layer, mixing static content with component logic and making the components larger than necessary.

### Out of Scope
- No visual/UX changes to any page.
- No backend/API integration is being added for the contact form (`ContactComponent.submitForm()` currently only flips a `submitted` flag — this is a pre-existing functional gap, noted but not addressed here since no backend is confirmed).
- No new testing framework work beyond removing the broken suite (per your choice, new coverage is a separate future effort).

# Technical Design

### Key Decisions (confirmed with user)
1. **Dead code**: Delete `core/` entirely and the 6 unused `shared/` components — the app is fully static with no CMS integration.
2. **Testing**: Remove the non-functional `tests/home.spec.ts` (Playwright) and fix the misleading assertion in `src/app/app.spec.ts`. No new test suite is added in this effort.
3. **Identity**: Fully rename `lukenya_uni` → `mac_haven` across `angular.json`, `proxy.conf.json`, and remove the stale `dist/lukenya_uni` output, alongside general repo-hygiene fixes (`.gitignore`, untracking `.DS_Store`).

### Target File Structure
```
src/app/
  app.config.ts        # provideHttpClient() removed (no remaining consumer)
  app.routes.ts
  app.spec.ts           # assertion fixed to match real app.html output
  app.ts / app.html
  features/
    home/  about/  services/  case-study/  contact/   # unchanged
  shared/
    header/  footer/  faq-section/  final-cta/  metrics-band/  ...  # only actually-used components remain
    (removed: hero-section, leadership-message-section, scholarship-section, stats-band, team-section, cta-faq, error-message, loading-spinner)
  (removed: core/)
src/environments/
  (removed: environment.ts, if nothing else consumes it after core/ removal)
tests/
  (removed: home.spec.ts)
angular.json            # project key "mac_haven", buildTarget refs updated
proxy.conf.json         # target updated or removed if unused
.gitignore              # adds dist/, .DS_Store
```

### Proposed Changes
- **Dead code removal**: delete `src/app/core/` (service + models), delete the 6 orphaned `shared/` components and their routing/module references (none currently exist, so this is a pure file deletion + verifying no stray imports). Remove `provideHttpClient()` from `app.config.ts` once confirmed no other file imports `HttpClient`. Remove `src/environments/environment.ts` and any `environment.prod.ts`/environment file-replacement config in `angular.json`/`tsconfig` if it becomes fully orphaned.
- **Test fixes**: delete `tests/home.spec.ts`; update `src/app/app.spec.ts`'s second test to assert against real rendered output (e.g. presence of `app-header`/`app-footer` elements) instead of the stale "Hello, lukenya_uni" string; remove the now-unnecessary Playwright ignore rules from `.gitignore` since Playwright is not used.
- **Identity rename**: change `angular.json` `projects.lukenya_uni` key to `mac_haven` (and its two `buildTarget: "lukenya_uni:build:..."` references under `serve.configurations`), update `proxy.conf.json` target from `http://lukenyauni.local` to a MacHaven-appropriate placeholder (or remove the proxy file if there's no real backend to proxy to, since it only existed for the now-deleted WP integration).
- **Repo hygiene**: `git rm -r --cached dist` and `git rm --cached` all tracked `.DS_Store` files, then add `dist/` and `**/.DS_Store` to `.gitignore`.
- **Data/model de-duplication**: introduce a small shared content-model layer (e.g. `src/app/shared/models/service-item.ts`) with one canonical `ServiceItem` shape covering both current use-cases (icon/number/image/description fields as optional), and update `home.ts` / `services.ts` to import it instead of redeclaring local interfaces with the same name but different shapes. Hardcoded content arrays stay in the components (out of scope to extract to a data service without a defined content-management strategy), but the interface collision is resolved.

### Risks
- Deleting `core/` and `provideHttpClient()` is safe only if no other file consumes `HttpClient`/`environment` — will grep the full `src/` tree before deleting to confirm zero remaining references.
- Renaming the `angular.json` project key changes the `dist/` output path from `dist/lukenya_uni` to `dist/mac_haven`; any external deploy scripts referencing the old path (none found in-repo: no `firebase.json`/`.firebaserc` exist despite `firebase:deploy` scripts in `package.json`) should be double-checked, though nothing in the current repo hardcodes the old dist path outside of already-tracked build output being removed.
- Removing `tests/home.spec.ts` leaves the project with a single minimal Vitest spec; flagged clearly as a known gap per your choice not to add new coverage now.

# Delivery Steps

### ✓ Step 1: Clean up repository hygiene (build artifacts and OS files)
The git repo no longer tracks build output or macOS metadata files.
- Run `git rm -r --cached dist` to untrack the 85 committed files under `dist/lukenya_uni/`.
- Run `git rm --cached` on the 5 tracked `.DS_Store` files (root, `src/`, `public/`, `public/about/`, `public/home/`).
- Add `dist/` and `**/.DS_Store` entries to `.gitignore`.
- Remove the now-unused Playwright-specific ignore rules (`/test-results/`, `/playwright-report/`, `/blob-report/`, `/playwright/.cache/`, `/playwright/.auth/`) from `.gitignore` since Playwright is not part of the project.

### ✓ Step 2: Remove the orphaned WordPress core module and unused shared components
All dead code from the previous "Lukenya University" project is deleted, leaving only components actually referenced by the app.
- Delete `src/app/core/services/wp-api.service.ts` and `src/app/core/models/wp-models.ts` (and the now-empty `core/` folder).
- Delete the 6 unused `shared/` components: `hero-section`, `leadership-message-section`, `scholarship-section`, `stats-band`, `team-section`, `cta-faq`, plus `error-message` and `loading-spinner`.
- Verify via a full-project grep that no file imports any of the deleted paths, `WpApiService`, or the WP model types before removing.
- Remove `provideHttpClient()` from `app.config.ts` once confirmed `HttpClient` has no remaining consumers.
- Delete `src/environments/environment.ts` (and any related environment file-replacement config in `angular.json`) since it exists solely to feed the removed `WpApiService`.

### ✓ Step 3: Remove non-functional test suite and fix the one real Vitest spec
The project's test setup reflects only what actually runs, with no misleading or broken specs left in place.
- Delete `tests/home.spec.ts` (the Playwright suite that can't execute — no `@playwright/test` dependency, no `playwright.config.ts`, and content asserting on non-existent university-site routes/sections).
- Update `src/app/app.spec.ts`'s second test to stop asserting on the stale `'Hello, lukenya_uni'` string and instead check for real rendered output of `App` (e.g. presence of `app-header` and `app-footer` elements matching `app.html`).
- Confirm `ng test` (Vitest via `@angular/build:unit-test`) passes cleanly after the change.

### ✓ Step 4: Rename project identity from lukenya_uni to mac_haven
All internal project identifiers consistently reflect MacHaven instead of the legacy Lukenya University project.
- Update `angular.json`: rename the `projects.lukenya_uni` key to `mac_haven`, and update the two `buildTarget: "lukenya_uni:build:..."` references under `architect.serve.configurations`.
- Update `proxy.conf.json`: replace the `http://lukenyauni.local` target, or remove the file entirely if no backend proxy is currently needed after the WordPress module removal.
- Confirm `ng build` produces output under `dist/mac_haven/` and `ng serve` still starts correctly after the rename.

### ✓ Step 5: Resolve duplicated ServiceItem model between home and services features
Feature components no longer redeclare incompatible local interfaces under the same name.
- Add a shared model file, e.g. `src/app/shared/models/service-item.ts`, exporting a single canonical `ServiceItem` interface covering the fields used by both features (icon, number, image, title, description as appropriate).
- Update `src/app/features/home/home.ts` to import and use the shared `ServiceItem` instead of its local redeclaration.
- Update `src/app/features/services/services.ts` to import and use the shared `ServiceItem` instead of its local redeclaration, adjusting field usage in `services.html` only if the shared shape requires it.
- Verify `ng build` compiles without type errors after the change.