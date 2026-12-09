# AdfluenceHub — frontend

Next.js 16 (App Router) + TypeScript. Currently ships the **CIM (Competition
Intelligence) module**: the landing / Create CIM flow at `/cim` and the
workspace dashboard at `/cim/dashboard`.

**New to the codebase or wiring up the backend?** Read
[docs/ARCHITECTURE.md](docs/ARCHITECTURE.md). It covers the full structure,
what happens on each page and where to call the API.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on http://localhost:3000 |
| `npm run build` / `npm start` | Production build / serve |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint (Next core-web-vitals + TypeScript rules) |
| `npm test` | Unit tests (Node test runner via `tsx`) |
| `npm run test:visual` | Visual + interaction regression against the design baseline (needs the app running) |
| `npm run validate` | typecheck → lint → test → build |

`/`, `/prototype` and `/dashboard` redirect to the CIM routes.

## Stack

| Concern | Library | Where |
| --- | --- | --- |
| Styling | SCSS Modules + CSS custom properties | `src/styles`, `*.module.scss` |
| UI primitives | Radix UI (Dialog, Popover, DropdownMenu, Tabs, Switch, ToggleGroup) | `src/components/ui` |
| Icons | Lucide (brand logos in `src/components/icons`) | |
| Charts | Apache ECharts (tree-shaken, lazy-loaded, SVG renderer) | `src/components/data-display/chart-container` |
| Forms | React Hook Form + Zod | e.g. `features/cim/hooks/useCreateCimForm.ts` |
| Client state | Zustand | `features/*/store` |
| Server state | TanStack Query | `features/*/hooks`, provider in `src/lib/query` |

TanStack Table is not installed yet — no screen renders a data table. Add it
with the first one.

## Structure

```
src/
  app/                      routing only: layouts, pages, metadata
    (platform)/             shell for product modules (header, query provider)
      cim/                  /cim, /cim/dashboard
    globals.scss            tokens + base styles (imported once)
  features/<module>/        everything one product module owns
    components/  sections/  views/      UI (views = page-level composition)
    hooks/  store/  services/           data + state
    schemas/  types/  utils/  constants/
    index.ts                the module's public API — import from here only
  components/
    ui/                     generic primitives (button, input, select, modal, …)
    layout/                 app-header, page-header, page-container
    data-display/           chart-container, empty-state
    icons/
  styles/
    abstracts/              tokens (SCSS maps), functions, mixins — no CSS output
    themes/                 colour palette → semantic roles; emits :root custom properties
    base/
    chart-theme.ts          token colours for chart libraries
  config/                   navigation, session placeholder
  lib/                      cross-cutting infrastructure (API client, query client)
```

## Conventions

**Styling**
- Every component has a sibling `*.module.scss` that starts with `@use "abstracts" as *;`.
- Use tokens, never raw values: `color("text-muted")`, `space(12)`, `radius(10)`,
  `font-size("12-5")`, `shadow("card")`, `z("modal")`. Unknown tokens fail the build.
  Half-pixel type steps are quoted (`font-size("13-5")`) — unquoted, Sass reads `13-5` as subtraction.
- Inline `style` only for data: brand colours (passed as CSS variables, e.g.
  `brandColorVars(brand)`), percentage widths, chart sizes/positions.
- To tune a shared component from a feature, set its documented custom property
  (`--button-px`, `--button-color`, `--card-padding`, `--page-width`, …) instead of
  overriding its properties — CSS-module load order is not guaranteed.

**Components** — put a component in `components/` only when more than one module
needs it; otherwise it stays in its feature. Radix provides behaviour and
accessibility; styling is ours.

**Server/client** — pages are Server Components and fetch only what the first
paint needs (`/cim/dashboard` fetches the small overview). Interactive views are
Client Components. Heavy, on-demand UI is lazy-loaded: the Create CIM modal,
the dashboard's Influencers/Content tabs (and their data), and ECharts.

**Data** — every endpoint is declared in `features/<module>/services/*.endpoints.ts`
with a `useMock` switch: put the real path there and set `useMock: false`
(base URL in `.env.local`, see `.env.example`). The dashboard is split into
small endpoints (overview, performance, composition, creator overlap, hashtags,
creators, posts); each section fetches its own parts in parallel and has its
own loading and error state. Components never call services directly; they
use the feature's query hooks. Full guide: [docs/ARCHITECTURE.md §7](docs/ARCHITECTURE.md#7-calling-the-real-api).

**State** — page-scoped state uses a context-provided Zustand store (see
`features/cim/store/dashboard.store.tsx`), so every visit starts fresh;
session-wide state uses a module-level store (`workspaces.store.ts`).

**Forms** — one Zod schema per form, with cross-field rules in a single
refinement so every problem is reported together; React Hook Form owns the values.

## Testing

- **Unit** (`*.test.ts`): utilities, schema, stores.
- **Calculation oracle**: `features/cim/utils/dashboard/prototype-equivalence.test.ts`
  runs the original prototype logic (kept verbatim in `__fixtures__`) side by side
  with the TypeScript port over 37 filter combinations and asserts identical
  numbers, labels and insight text. Any change to dashboard maths shows up here.
- **Visual regression** (`scripts/visual-regression.mjs`): renders the original
  design (`design-export/`, plus the app's own later edits listed as `patches`)
  and the app, then compares screenshots — statically and after every step of
  scripted user flows. `--mask-graphics` hides icons, charts and photos, which
  were intentionally re-implemented (Lucide, ECharts, next/image).

## Adding a module

1. `src/features/<module>/` with the folders above and an `index.ts`.
2. Routes in `src/app/(platform)/<module>/` that import from `@/features/<module>`.
3. Give its entry in `src/config/navigation.ts` an `href` and `match` prefix.
4. Reuse `components/ui` and the tokens; promote a component out of the feature
   only when a second module needs it.

## Design source

`design-export/` is the original design-tool export. It is the visual baseline
for `test:visual` and is not used by the app.
