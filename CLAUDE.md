# CV Builder

Single-page app: fill in CV data, pick a template and palette, see a live preview of the real PDF, download PDF/DOCX/JSON. Browser-only (localStorage), no back end.

**Status:** Stage 3d done (export, import, responsive and a11y pass); v1 complete.
Spec: `docs/superpowers/specs/2026-11-30-cv-builder-design.md` · Plans: `docs/superpowers/plans/` (`docs/` is gitignored: local-only, never commit it)

## Commands

`npm run dev` · `build` (tsc -b + vite build) · `preview` · `lint` · `typecheck` · `test` (vitest run) · `test:watch` · `format` · `format:check`

## Stack (decisions are settled — don't re-litigate)

- `@react-pdf/renderer`: real PDF, so preview = download, selectable text, predictable pagination.
- Zustand + `persist`: selective subscriptions keep the preview from re-rendering; versioned migrations.
- React Hook Form (`useFieldArray`) + yup: per-section validation and Save.
- MUI `styled()` / `sx` on Emotion, not the `styled-components` package (poorly supported by MUI).
- Tiptap (rich text), react-easy-crop (photo), `docx` (DOCX), `pdfjs-dist` (preview canvas). Heavy libs load via `import()`.
- Installed majors worth knowing: React 19, MUI 9, Vite 8, Vitest 5.
  - ESLint 9, not 10: `eslint-plugin-jsx-a11y` doesn't support 10.
  - TypeScript ~6.0: `typescript-eslint` requires < 6.1.
  - Vitest `globals: false`: import `describe`/`it`/`expect` from `vitest`.
- Imports use the `@/` alias (→ `src/`). TS `strict` + `noUncheckedIndexedAccess`.

## Folders and naming (spec §10)

```
src/
  main.tsx
  app/            index.tsx (component), app.styles.ts, app.test.tsx, helpers.ts
  components/<name>-section/   index.tsx, <name>-section.styles.ts, helpers.ts, schema.ts, <name>-section.test.tsx
    photo-field/  child used only by its parent, nested (e.g. crop-dialog/ inside)
  components/cv-document/      react-pdf root: classic-template/ material-template/ fancy-template/
  components/shared/atoms/       e.g. form-text-field/, section-heading/
  components/shared/molecules/   e.g. form-section/, rich-text-field/, month-year-field/
  components/shared/pdf/         react-pdf atoms/molecules reused across templates
  components/shared/docx/        DOCX builder (build-cv-docx, cv-docx-blocks), units (px → twips/half-points), rich-text-to-docx
  hooks/    one hook per file (use-debounced-value.ts)
  utils/    one util per file (format-year-month.ts), test beside it
  store/    use-cv-store.ts, defaults.ts, migrations.ts, storage.ts, backup-schema.ts
  theme/    theme.ts, palettes.ts (fonts.ts to come)
  types/index.ts   ALL shared types live here
public/fonts/      self-hosted TTFs for react-pdf (Source Serif 4, Roboto, Inter; added in Stage 3)
```

- **Every file and directory name is kebab-case** (lint-enforced by `eslint-plugin-check-file`). A component lives in `<component-name>/index.tsx`; styles `<component-name>.styles.ts`; tests `<component-name>.test.tsx`. Identifiers inside stay conventional (`GeneralSection`, `useCvStore`).
- Pure helpers and constants in `helpers.ts`; yup schema in its own `schema.ts` (not in helpers).
- Child used by one parent → nested dir; reused → `components/shared/atoms` or `components/shared/molecules`.
- Tests next to code: `general-section.test.tsx`, `helpers.test.ts`.
- Code style: tabs for indentation (Prettier `useTabs`), no nested ternaries (`no-nested-ternary`; use early returns or a lookup map).
- Component props are typed `Readonly<…>` (`}: Readonly<FooProps>)`, Sonar S6759; lint-enforced via `no-restricted-syntax`).
- No bare aliases of primitives (`type Id = string` adds no safety); use `string` with a comment, or a real union.

## Patterns

- **Section form recipe:** `defaultValues` from the store on mount → RHF + yup resolver → Save validates → `setSection(...)` → success snackbar → `reset(savedValues)` to clear dirty state. Dirty sections show an "Unsaved changes" chip; `beforeunload` warns if any is dirty.
- Form-only types and store ↔ form converters (`to…FormValues` / `from…FormValues`) live in the section's `helpers.ts`.
- Cross-item yup rules read the root form values via `this.from` (e.g. `this.from?.at(-1)?.value`).
- Ordered lists (skills, strengths, languages, duties) use `MoveButtons` from `components/shared/atoms`; dated items (positions, previous jobs, education) have none — they're sorted newest-first in the output.
- RHF field refs go on the input (`inputRef={ref}`, never `{...field}` onto a MUI `TextField` root), so focus-on-error and focus-on-append work.
- Appearance pickers are controlled and store-free; only `AppearanceSection` calls `setAppearance` (applies instantly, no Save). Read stored appearance through `resolveAppearance` (unknown template/palette/photo values fall back to defaults) before any lookup.
- `src/test/setup.ts` runs a global `afterEach(cleanup)` (needed with `globals: false`) — don't add per-file cleanup.
- **Persisted shape change:** bump `STORE_VERSION` in `src/store/migrations.ts` and add a migration step in `migrate`. Never ship a shape change without it. Missing fields are deep-merged from defaults.
- **Storage failures:** `safeLocalStorage` never throws; it dispatches a `cv-storage-error` window event (`STORAGE_ERROR_EVENT`). UI listens to it and shows an error snackbar; data stays in memory.
- **PDF templates:** only react-pdf primitives (no MUI) and TTFs registered from `public/fonts/`.
  - Templates read a `CvView` from `buildCvView(cv, appearance)` (sorted, formatted, filtered); never the raw store.
  - PDF style sizes are px strings (`'12px'`), never pt, rem or bare numbers (except `fontWeight`, `lineHeight`, `minPresenceAhead`).
  - Every link goes through `isSafeHref` (`http(s):`, `mailto:`); photos must be PNG/JPEG data URLs.
  - Long words (URLs) break via `splitLongWord` in the hyphenation callback; keep-together blocks use `wrap={false}`.
  - The preview builds the PDF in `usePdfPreview` (500ms debounce, newest build wins) and draws page 1 with pdfjs.
- **Colours:** only from theme or palette tokens. No raw hex outside `src/theme/`.
- **Downloads:** read the store at click time. `renderPdfBlob` / `renderDocxBlob` live in `utils/` and load the heavy libraries inside themselves. DOCX sizes go through `components/shared/docx/units.ts`.
- **JSON backup:** `createBackup` / `parseBackup` with `persistedStateSchema`; update both, plus a migration, with any persisted shape change.
- **JSON import:** the header's "Import JSON" (with a hint, so people with a backup skip the form) opens a dialog (full screen below `sm`).
  - Pick step: drop zone or file picker, `.json` up to 1 MB.
  - `checkBackupFile`, then `parseBackup` (`app` marker, `version` → `migrate`, `persistedStateSchema`), then a summary of name, job title and counts.
  - If the current CV isn't empty, confirm "Replace your current CV?", then `replaceAll(state)`.
  - `replaceAll` bumps `revision` (not persisted); section forms are keyed `<section>-${revision}`, so they re-initialise.
- **Dialogs:** call `useInertBackground(open)` so the page behind is `inert` (MUI only sets `aria-hidden`). Not for menus and popovers (MUI's MenuList traps focus and closes on Tab). A dialog nested inside another dialog may rely on the outer dialog's call (as `ConfirmReplaceDialog` does).
- **Axe:** `expectNoAxeViolations` in `src/test/axe.ts` (colour contrast is off: jsdom can't lay out a page). Every violation is a defect to fix in its component.
- Dates are `YearMonth` strings (`"2025-12"`), rendered like `Apr 2020 – present`.

## Accessibility and semantics checklist

- Exactly one `h1`; landmarks `header`, `main`, `aside` (Preview), `footer`.
- Each form area is a `section` with `aria-labelledby` pointing at its `h2`.
- Repeating items use `fieldset` + `legend`; lists of items use `ul`.
- Icon buttons have an explicit `aria-label` ("Remove position 2").
- Everything is keyboard operable with visible focus; labels and error text tied to inputs.

## Workflow

- Plans are executed in lanes by Sonnet subagents. Parallel lanes run in git worktrees under `.claude/worktrees/` (excluded from git, lint, format and tests). The orchestrator reviews and merges.
- Dev server is defined in `.claude/launch.json` (`dev`, port 5173).
- Commits use conventional prefixes (`feat:`, `fix:`, `docs:`, `chore:`, `test:`) and end with the `Co-Authored-By` trailer.

## Definition of done

`lint`, `typecheck`, `test`, `build` and `format:check` all green, and the change checked in the browser.
