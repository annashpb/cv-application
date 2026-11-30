# CV Builder

A single-page app for building a CV: fill in your details, pick a template, palette and photo options, preview the real PDF live and download it (PDF, DOCX or JSON backup). Everything is stored in your browser; there is no back end.

Built with React 19, TypeScript, Vite, MUI, Zustand, React Hook Form + yup and `@react-pdf/renderer`.

**Status:** Stage 1 (core infrastructure) is done. The app currently shows the semantic page shell; feature sections arrive in Stage 2 and 3.

## Run

```bash
npm install
npm run dev      # http://localhost:5173
```

## Scripts

| Script                 | What it does                  |
| ---------------------- | ----------------------------- |
| `npm run dev`          | Start the Vite dev server     |
| `npm run build`        | Type-check and build for prod |
| `npm run preview`      | Serve the production build    |
| `npm run lint`         | ESLint                        |
| `npm run typecheck`    | TypeScript check, no emit     |
| `npm test`             | Run tests once (Vitest)       |
| `npm run test:watch`   | Tests in watch mode           |
| `npm run format`       | Format with Prettier          |
| `npm run format:check` | Check formatting              |

See `CLAUDE.md` for conventions and `docs/superpowers/` for the design spec and plans.
