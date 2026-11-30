# CV Builder

Single-page app: fill in CV data, pick a template and palette, see a live preview of the real PDF, download PDF/DOCX/JSON. Browser-only (localStorage), no back end.

**Status:** Stage 1 done (core infrastructure); next: Stage 2 — General & Experience sections.
Spec: `docs/superpowers/specs/2026-11-30-cv-builder-design.md` · Plans: `docs/superpowers/plans/`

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
  app/            App.tsx, App.styles.ts, index.ts
  components/<name>-section/   Name.tsx, Name.styles.ts, helpers.ts, schema.ts, index.ts
    photo-field/  child used only by its parent, nested (e.g. crop-dialog/ inside)
  components/cv-document/      react-pdf root: classic-template/ material-template/ fancy-template/
  shared/atoms/       e.g. form-text-field/, section-heading/
  shared/molecules/   e.g. form-section/, rich-text-field/, month-year-field/
  shared/pdf/         react-pdf atoms/molecules reused across templates
  hooks/    one hook per file (useDebouncedValue.ts)
  utils/    one util per file (formatYearMonth.ts), test beside it
  store/    useCvStore.ts, defaults.ts, migrations.ts, storage.ts
  theme/    theme.ts, palettes.ts (fonts.ts to come)
  types/index.ts   ALL shared types live here
public/fonts/      self-hosted TTFs for react-pdf (Source Serif 4, Roboto, Inter; added in Stage 3)
```

- Directories kebab-case; component files PascalCase; styles in `<Name>.styles.ts`.
- Pure helpers and constants in `helpers.ts`; yup schema in its own `schema.ts` (not in helpers); barrel `index.ts` per component dir.
- Child used by one parent → nested dir; reused → `shared/atoms` or `shared/molecules`.
- Tests next to code: `GeneralSection.test.tsx`, `helpers.test.ts`.

## Patterns

- **Section form recipe:** `defaultValues` from the store on mount → RHF + yup resolver → Save validates → `setSection(...)` → success snackbar → `reset(savedValues)` to clear dirty state. Dirty sections show an "Unsaved changes" chip; `beforeunload` warns if any is dirty.
- **Persisted shape change:** bump `STORE_VERSION` in `src/store/migrations.ts` and add a migration step in `migrate`. Never ship a shape change without it. Missing fields are deep-merged from defaults.
- **Storage failures:** `safeLocalStorage` never throws; it dispatches a `cv-storage-error` window event (`STORAGE_ERROR_EVENT`). UI listens to it and shows an error snackbar; data stays in memory.
- **PDF templates:** only react-pdf primitives (no MUI) and TTFs registered from `public/fonts/`.
- **Colours:** only from theme or palette tokens. No raw hex outside `src/theme/`.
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
