# AdfluenceHub frontend — architecture and API integration guide

This guide explains how the codebase is organised, what happens between a URL
being opened and pixels appearing, where every piece of state lives, and
exactly where to plug in the real backend APIs. The [README](../README.md)
covers scripts and conventions in brief; this is the long version.

**Contents**

1. [The big picture](#1-the-big-picture)
2. [Folder map: what lives where](#2-folder-map-what-lives-where)
3. [What happens when a page loads](#3-what-happens-when-a-page-loads)
4. [Flow: CIM landing page and Create CIM](#4-flow-cim-landing-page-and-create-cim)
5. [Flow: CIM dashboard](#5-flow-cim-dashboard)
6. [State: where every piece of data lives](#6-state-where-every-piece-of-data-lives)
7. [Calling the real API](#7-calling-the-real-api) ← start here when wiring the backend
8. [API contracts the UI expects](#8-api-contracts-the-ui-expects)
9. [Styling system](#9-styling-system)
10. [Shared component catalogue](#10-shared-component-catalogue)
11. [Testing](#11-testing)
12. ["Where do I change…?" quick reference](#12-where-do-i-change-quick-reference)
13. [Known gaps and placeholders](#13-known-gaps-and-placeholders)

---

## 1. The big picture

The app is a **Next.js 16 (App Router)** project in TypeScript. Today it ships
one product module, **CIM (Competition Intelligence)**, with two screens:

| URL | Screen |
| --- | --- |
| `/cim` | Landing page: intro, list of created workspaces, Create CIM modal |
| `/cim/dashboard` | Workspace dashboard: scorecard, charts, Influencers and Content tabs |

`/` redirects to `/cim`; the old URLs `/prototype` and `/dashboard` redirect to
the new ones (see `next.config.ts`).

**All data is mock data today.** Every endpoint is declared in one file,
`features/cim/services/cim.endpoints.ts`, with a `useMock` switch. Connecting
the backend means pasting the real path there and flipping the switch, one
endpoint at a time (§7). The dashboard is split into seven small endpoints, so
each section loads, and fails, on its own.

The layers, from the outside in:

```
 URL
  │
  ▼
 next.config.ts ── redirects (/, /prototype, /dashboard)
  │
  ▼
 src/app/                 ROUTING ONLY — layouts + pages (Server Components)
  │   (platform)/layout.tsx   header + TanStack Query provider for every module
  │   cim/page.tsx            renders <CimLandingView/>
  │   cim/dashboard/page.tsx  fetches the overview on the server, renders <CimDashboardView/>
  ▼
 src/features/cim/        THE MODULE — everything CIM owns
  │   views/       page-level composition (one per screen)
  │   sections/    big blocks of a page (filter bar, each dashboard section, modal)
  │   components/  smaller CIM-only pieces (cards, charts, pickers)
  │   hooks/       React hooks: data fetching (TanStack Query), form logic
  │   store/       client state (Zustand)
  │   services/    DATA ACCESS — endpoints config, one function + one mock per endpoint
  │   utils/       pure functions: calculations, filtering, formatting
  │   schemas/     Zod validation
  │   types/ constants/
  ▼
 src/components/          SHARED UI used by any module (buttons, modal, charts…)
 src/styles/              design tokens + global styles
 src/lib/                 cross-cutting infrastructure (API client, query client)
 src/config/              navigation, current-user placeholder
```

The direction of dependencies is strictly one-way:
`app → features → components / lib / styles`. Shared code never imports from a
feature, and one feature never imports another feature's internals. A feature
exposes what others may use through its `index.ts`.

---

## 2. Folder map: what lives where

### Project root

| Path | Purpose |
| --- | --- |
| `next.config.ts` | Redirects; tells Sass where `@use "abstracts"` resolves from |
| `tsconfig.json` | `@/…` import alias → `src/…` |
| `eslint.config.mjs` | Lint rules (Next + TypeScript); ignores `design-export/` and the test fixture |
| `package.json` | Scripts and pinned dependency versions |
| `public/images/cim/` | Sample avatars and post thumbnails used by the mock data |
| `scripts/visual-regression.mjs` | Screenshot comparison against the original design |
| `.env.example` | API base URL and mock-latency settings; copy to `.env.local` |
| `design-export/` | Original design-tool export; visual-test baseline only — **not used by the app** |
| `AGENTS.md` | Written by `next dev` itself; leave it alone |

### `src/app/` — routing

| File | Kind | What it does |
| --- | --- | --- |
| `layout.tsx` | Server | `<html>`/`<body>`, global stylesheet, default page title |
| `globals.scss` | — | Imports tokens, CSS reset, typography, global base styles (once) |
| `(platform)/layout.tsx` | Server | Shell for every product module: `QueryProvider`, `AppHeader`, `<main>` |
| `(platform)/layout.module.scss` | — | Shell layout |
| `(platform)/cim/page.tsx` | Server | Sets the title and renders `CimLandingView` |
| `(platform)/cim/dashboard/page.tsx` | Server, async | **Calls `fetchDashboardOverview()` on the server** and passes it to `CimDashboardView`; sections fetch the rest in the browser |

`(platform)` in brackets is a *route group*: it shares a layout but doesn't
appear in the URL.

### `src/features/cim/` — the CIM module

```
features/cim/
├── index.ts                      public API: views, fetchDashboardOverview, DEMO_WORKSPACE_ID, types
├── views/
│   ├── CimLandingView.tsx        /cim screen: header, intro OR workspace list, lazy Create CIM modal
│   └── CimDashboardView.tsx      /cim/dashboard screen: store provider, tabs, all sections
├── sections/
│   ├── landing-intro/            empty state with the podium illustration + "Start" button
│   ├── workspace-list/           grid of created workspaces + "created" notice
│   ├── create-cim-modal/         the whole Create CIM form (dialog)
│   └── dashboard/
│       ├── DashboardHeader.tsx   title, back link, Percentages switch, tab list
│       ├── FilterBar.tsx         brand show/hide chips, sponsorship select, platform toggle
│       ├── ScorecardSection.tsx  score rings per brand (top of the page, unnumbered)
│       ├── MovedSection.tsx      01 monthly line chart
│       ├── BoostedSection.tsx    02 boosted vs organic
│       ├── MixSection.tsx        03–05 composition charts (tiers, formats, categories; one component, 3 uses)
│       ├── SharedCreatorsSection.tsx  06 bubble overlap chart
│       ├── HashtagsSection.tsx   07 most used hashtags table
│       ├── CreatorsView.tsx      "Influencers" tab (lazy-loaded)
│       ├── PostsView.tsx         "Content" tab (lazy-loaded)
│       └── sections.module.scss  styles shared by the dashboard sections
├── components/                   smaller CIM-only building blocks
│   ├── brand-chip-stack/ brand-entry-card/ brand-picker/ build-type-option/
│   ├── category-picker/ podium-illustration/ workspace-card/
│   └── dashboard/                BrandMark, BoostToggle, DashboardSection (section frame), PartitionGate
│                                 (loading/error/empty per section), LearningPanel, ScoreCard, MovedChart,
│                                 MixChart, ExplorerParts
├── hooks/
│   ├── useBrandDirectory.ts      TanStack Query: brands that can be added to a CIM (+ query keys)
│   ├── useCreateCim.ts           TanStack mutation: create a workspace
│   ├── useCreateCimForm.ts       React Hook Form controller for the Create CIM modal
│   ├── useDashboardData.ts       TanStack Query: one hook per dashboard endpoint (+ query keys)
│   └── useDashboardScope.ts      visible brands + metric context; useScopedBrands joins parts onto brands
├── services/                     ◀ DATA ACCESS
│   ├── cim.endpoints.ts          ★ every endpoint: method, path, useMock switch — plug the API in here
│   ├── cim.service.ts            fetchBrandDirectory(), createCim(), newWorkspaceId()
│   ├── cim-dashboard.service.ts  fetchDashboardOverview(), fetchBrandPerformance(), fetchBrandComposition(),
│   │                             fetchCreatorOverlap(), fetchHashtags(), fetchCreators(), fetchPosts()
│   └── mock/
│       ├── brand-directory.mock.ts
│       ├── dashboard/            one mock per dashboard endpoint (overview, performance, composition,
│       │                         creator-overlap, hashtags, creators, posts)
│       └── dashboard.mock.ts     all parts combined — tests only, never loaded by the app
├── store/
│   ├── workspaces.store.ts       session list of created workspaces (global Zustand store)
│   └── dashboard.store.tsx       dashboard UI state (Zustand, one store per mounted dashboard)
├── schemas/create-cim.schema.ts  Zod rules + messages for the Create CIM form
├── types/                        cim.types.ts (workspace, form payload), dashboard.types.ts (brand parts, responses)
├── constants/                    cim.constants.ts, dashboard.constants.ts, dashboard.copy.ts (text)
└── utils/
    ├── brands.ts                 brand lookups, palette colours, duplicate detection
    └── dashboard/                pure "model builders" — one per section (see §5)
        ├── metrics.ts scope.ts format.ts parts.ts (joins per-brand parts)
        ├── scorecard.ts moved.ts boosted.ts mix.ts shared.ts hashtags.ts explorer.ts
        └── __fixtures__/         original prototype logic, used only by the oracle test
```

**Naming rule of thumb:** *view* = a whole screen, *section* = a large block of
a screen, *component* = a reusable piece. A *service* talks to the outside
world; a *hook* connects services and state to React; a *util* is a pure
function with no React and no I/O.

### `src/components/` — shared UI

| Folder | Contents |
| --- | --- |
| `ui/` | Button, IconButton, Input, FormField (+ label/help/error/summary), FormSection, Badge, Card, Tag, Popover, Select, MultiSelect, SelectTrigger, DropdownMenu, Modal, Switch, SegmentedControl |
| `layout/` | AppHeader + AppNav, PageHeader, PageContainer |
| `data-display/` | ChartContainer (ECharts wrapper, tooltip helpers, `useElementWidth`), EmptyState |
| `icons/` | PlatformIcon (Instagram / YouTube logos) |

### `src/styles/`, `src/lib/`, `src/config/`

| Path | Contents |
| --- | --- |
| `styles/abstracts/` | Token maps (`_variables.scss`), accessor functions (`color()`, `space()`, …), mixins |
| `styles/themes/` | Colour palette → semantic colour roles; emits `:root` CSS variables |
| `styles/base/` | Reset, typography, global element styles |
| `styles/chart-theme.ts` | Reads the CSS colour variables at runtime for ECharts |
| `lib/api/client.ts` | `apiFetch()`: base URL from env, JSON, cookies, `ApiError` |
| `lib/api/endpoint.ts` | `EndpointConfig` + `callEndpoint()`: mock-or-API switch, `{param}` paths, query strings |
| `lib/query/QueryProvider.tsx` | Creates the TanStack `QueryClient` (default `staleTime` 60 s, 1 retry, no refetch on focus) |
| `config/navigation.ts` | Header menu (groups and items; items with an `href` are live links) |
| `config/session.ts` | **Placeholder** signed-in user (initial "A", context "Self") |

---

## 3. What happens when a page loads

### Opening `/cim/dashboard`

```
Browser requests /cim/dashboard
 │
 ├─ next.config.ts redirects?           no match → continue
 │
 ├─ SERVER
 │   app/layout.tsx                      <html><body>, globals.scss
 │   app/(platform)/layout.tsx           <QueryProvider> <AppHeader/> <main>
 │   app/(platform)/cim/dashboard/page.tsx
 │      overview = await fetchDashboardOverview(id)   ◀ endpoint "dashboardOverview" (small, fast)
 │      return <CimDashboardView workspaceId initialOverview={overview} />
 │   → HTML with header + filter bar; each section as a loading placeholder
 │
 └─ BROWSER (hydration)
     CimDashboardView                    "use client"
       <DashboardStoreProvider>          fresh Zustand store for this visit (holds workspaceId)
         useDashboardOverview(initial)   seeds the overview cache — no second request
         <DashboardHeader/> <FilterBar/> render from the overview
         sections start their requests IN PARALLEL:
           Scorecard, Moved, Boosted ─┐
           Mix ×3 (+ composition)     ├─ "brandPerformance" (one shared request)
           Hashtags (+ hashtags)     ─┘
           Shared creators            ── "creatorOverlap"
         each section swaps its placeholder for content when its parts land
         Influencers / Content tabs   ── "creators" / "posts", fetched on first open
```

### Opening `/cim`

```
SERVER  page.tsx → <CimLandingView/>   (no data fetched on the server)
BROWSER CimLandingView
          reads useWorkspacesStore → no workspaces? show LandingIntro : WorkspaceList
          after 300 ms, preloads the Create CIM modal's code in the background
        Clicking "Create CIM" mounts <CreateCimModal/>
          useBrandDirectory() → fetchBrandDirectory()   ◀ service call (browser)
```

### Server Components vs Client Components

- Files in `src/app/` are **Server Components**: they run on the server, can
  `await` data, and send HTML.
- Files beginning with `"use client"` run in the browser (and are pre-rendered
  on the server). Anything with state, effects, event handlers, Zustand or
  TanStack Query hooks must be a Client Component.
- Heavy code that isn't needed for the first paint is loaded on demand with
  `next/dynamic` or `import()`:
  - the Create CIM modal;
  - the Influencers and Content tabs;
  - ECharts itself (`chart-container/echarts.ts`).

---

## 4. Flow: CIM landing page and Create CIM

Step by step, from button to new workspace card:

| # | What happens | Where |
| --- | --- | --- |
| 1 | User clicks **Create CIM** or **Start** | `views/CimLandingView.tsx` → `openModal()` |
| 2 | Modal code is loaded (already preloaded) and mounted | `next/dynamic` in `CimLandingView.tsx` |
| 3 | Form state is created: React Hook Form + Zod resolver | `hooks/useCreateCimForm.ts` |
| 4 | Brand picker options are fetched | `hooks/useBrandDirectory.ts` → `services/cim.service.ts: fetchBrandDirectory()` |
| 5 | Category list is read from a constant | `constants/cim.constants.ts: CIM_CATEGORIES` |
| 6 | User fills the form; adds up to `MAX_BRANDS` (5) brands, picks a primary | `sections/create-cim-modal/CreateCimModal.tsx`, `components/brand-*` |
| 7 | User clicks **Create**; `handleSubmit` validates with `createCimSchema` | `schemas/create-cim.schema.ts` |
| 8a | Invalid → every problem is listed live ("N fields need attention"); cards with errors expand | `getCreateCimIssues()` in the schema file |
| 8b | Valid → form values are converted to the API payload | `toCreateCimInput()` → `CreateCimInput` |
| 9 | The mutation runs (button shows "Creating CIM…") | `hooks/useCreateCim.ts` → `services/cim.service.ts: createCim()` ◀ **API call** |
| 10 | On success the new workspace is added to the list and a notice shown | `store/workspaces.store.ts: addCreated()` |
| 11 | Modal closes; `WorkspaceList` re-renders with the new card | `sections/workspace-list/WorkspaceList.tsx` |

Workspace card menu actions (`components/workspace-card/WorkspaceCard.tsx`):

| Action | Today |
| --- | --- |
| Duplicate | `workspaces.store.ts: duplicate()` — local copy only |
| Delete | `workspaces.store.ts: remove()` — local only |
| Open, Edit | **No action yet** (see §13) |

Created workspaces live only in memory: a page refresh clears them, because
there is no "list workspaces" API yet.

---

## 5. Flow: CIM dashboard

### How a section turns data into pixels

Every dashboard section follows the same pipeline:

```
 overview (server) + the section's parts (endpoints, in parallel)
      │
      ▼
 <PartitionGate>                 placeholder → content, or error + Retry
      │
      ▼
 useScopedBrands(part, part2?)   hooks/useDashboardScope.ts
   reads filters from the dashboard store (hidden brands, platform, sponsorship,
   per-section "Incl. boosted"), joins the parts onto the brands, and returns:
     visible   – brands currently shown, with their part data
     primary   – the workspace's primary brand
     context() – the MetricContext a section passes to the maths
      │
      ▼
 build<Section>(…)               utils/dashboard/<section>.ts   (pure, unit-tested)
   turns raw numbers + filters into a ready-to-render model:
   formatted values, chart series, colours, callouts, insight text
      │
      ▼
 <Section> component             sections/dashboard/<Section>.tsx
   lays out the model; charts go through <ChartContainer> (ECharts)
```

| Section (UI) | Endpoints | Model builder | Chart component |
| --- | --- | --- | --- |
| `ScorecardSection` | performance | `scorecard.ts: buildScorecard` | `components/dashboard/ScoreCard` |
| `MovedSection` | performance | `moved.ts: buildMoved`, `movedTooltip` | `components/dashboard/MovedChart` |
| `BoostedSection` | performance | `boosted.ts: buildBoosted` | CSS bars |
| `MixSection` ×3 (tiers, formats, categories) | performance + composition | `mix.ts: buildMix`, `mixBarTooltip`, `mixDrillTarget` | `components/dashboard/MixChart` |
| `SharedCreatorsSection` | creatorOverlap | `shared.ts: buildSharedCreators` | CSS bubbles |
| `HashtagsSection` | hashtags + performance | `hashtags.ts: buildHashtags` | table |
| `CreatorsView` (Influencers tab) | creators | `explorer.ts: filterCreators`, `creatorDrillChips` | `ExplorerParts: CreatorCard` |
| `PostsView` (Content tab) | posts + creators | `explorer.ts: filterPosts`, `postDrillChips` | `ExplorerParts: PostCard` |

All of them also use the overview (brands and filter ratios). Each section file
has two parts:
- an exported outer component that fetches its parts and renders
  `PartitionGate`;
- an inner component that builds the model and draws the section, rendered
  only once the data is there.

Shared maths lives in `metrics.ts`. That file holds the post, engagement, view
and ER% totals, and the weighting for the platform, sponsorship and boosted
filters. Number formatting (`1.2K`, `3.4%`) is in `format.ts`.

### Filters, all handled in the browser

| Control | Store action | Effect |
| --- | --- | --- |
| Brand chips (eye icon) | `toggleBrand` | Hides a brand everywhere (at least one stays visible) |
| Content: All sponsored / Sponsored / Likely / Organic | `setSponsor` | Re-weights all counts using `sponsorMix` |
| Platform: All / Instagram / YouTube | `setPlatform` | Re-weights using each brand's `split` |
| "Incl. boosted" switch per section | `toggleBoost(section)` | Excludes boosted posts in that section using `boostShare` |
| Metric tabs inside sections | `setMoveMetric`, `setMixMetric`, `setBoostMetric` | Which measure a chart shows |
| "Seen from" (Shared creators) | `setFocus` | Which brand is the centre bubble |

**Important for the API:** the filters don't request new data. Sections derive
every filtered view from their parts using the overview's `sponsorMix`,
`boostShare` and `split` ratios. See §7.8 for how to handle this when the
backend can filter for real.

### Drill-downs (chart → Influencers / Content tab)

Clicking chart elements switches tab and applies a filter, all through the
dashboard store:

| Click | Store call | Result |
| --- | --- | --- |
| Scorecard card, Moved legend | `openCreators({ brand })` | Influencers tab, one brand |
| Mix bar segment | `openCreators({ brand, cat? }, tier?)` or `openPosts({ brand }, format)` | Influencers or Content tab, filtered |
| Shared creators bubble | `openCreators({ brand })` | That brand's creators |
| Shared creators link marker or row (circles touching only) | `openCreators({ brand, with })` | Creators who work with **both** brands |

The banner on the tab (`DrillBanner`) shows each filter as a removable chip.
**Back to chart** returns to the dashboard tab, and the drill state is kept.

---

## 6. State: where every piece of data lives

| Data | Lives in | Lifetime | Who writes it |
| --- | --- | --- | --- |
| Brand directory | TanStack Query cache `["cim","brand-directory"]` | Session (`staleTime: Infinity`) | `useBrandDirectory` |
| Dashboard parts (overview, performance, composition, creator-overlap, hashtags, creators, posts) | TanStack Query, one key each: `["cim","dashboard",workspaceId,part]` | Fresh for 5 min | Overview: server + `useDashboardOverview`; others: hooks in `useDashboardData.ts` |
| Created workspaces | `workspaces.store.ts` (global Zustand) | Until page refresh | `useCreateCim` → `addCreated`; card menu |
| Create CIM form values | React Hook Form inside `useCreateCimForm` | While the modal is open | Form fields |
| Which brand cards are expanded | `useState` in `useCreateCimForm` | While the modal is open | Card headers |
| Workspace id, dashboard filters, tabs, drills, toggles | `dashboard.store.tsx` (Zustand **per dashboard**) | One visit; fresh each time | View (id), filter bar, sections, drill clicks |
| Current user | `config/session.ts` constant | Static placeholder | — |

Rules this codebase follows:

- **Server data → TanStack Query.** Caching, loading and error states,
  refetching and deduplication all come from Query. Server data is never
  copied into Zustand.
  - The exception is `workspaces.store.ts`. It stands in only until a list
    endpoint exists (§7.6).
- **UI state → Zustand or `useState`.** Page-scoped state uses the
  context-provided store, so two dashboards never share filters.
- **Form state → React Hook Form.** Zod is the single source of validation
  rules.

---

## 7. Calling the real API

### 7.1 How it is wired

Every API call follows the same path:

```
 Section / view
   → hook                 features/cim/hooks/useDashboardData.ts, useBrandDirectory.ts, useCreateCim.ts
     → service function   features/cim/services/cim-dashboard.service.ts, cim.service.ts
       → callEndpoint()   src/lib/api/endpoint.ts
           useMock: true  → returns the mock (features/cim/services/mock/…)
           useMock: false → apiFetch(base URL + path)   src/lib/api/client.ts
```

Components never call `fetch` directly. The pieces are:

| File | Purpose |
| --- | --- |
| **`features/cim/services/cim.endpoints.ts`** | **The one file to edit.** Every endpoint the module calls: method, path and a `useMock` switch |
| `src/lib/api/endpoint.ts` | `callEndpoint()`: serves the mock, or fills the path and calls the API |
| `src/lib/api/client.ts` | `apiFetch()`: base URL, JSON headers, cookies, `ApiError` on non-2xx responses |
| `features/cim/services/*.service.ts` | One function per endpoint, each paired with its mock |
| `features/cim/services/mock/**` | One mock file per endpoint, an exact example of the expected response |
| `.env.local` (copy from `.env.example`) | `NEXT_PUBLIC_API_BASE_URL` and friends |

### 7.2 Connecting an endpoint (the everyday task)

1. Copy `.env.example` to `.env.local`, set `NEXT_PUBLIC_API_BASE_URL`, and
   restart `npm run dev`.
2. Open `features/cim/services/cim.endpoints.ts`, find the endpoint, put your
   path in `path` and set `useMock: false`:

   ```ts
   brandPerformance: { method: "GET", path: "/v1/cim/{workspaceId}/performance", useMock: false },
   ```

   - `{workspaceId}` is filled in (URL-encoded) automatically.
   - A full `https://…` URL also works and ignores the base URL.
3. Make sure the response matches the type named in the endpoint's comment;
   §8 lists every field. The mock file next to it is a complete example. If
   the backend's field names differ, convert them **inside the service
   function**, not in the components:

   ```ts
   export async function fetchBrandPerformance(workspaceId: string, init?: RequestInit) {
     const raw = await callEndpoint<BackendPerformance>(CIM_ENDPOINTS.brandPerformance, forWorkspace(workspaceId, init), () => …);
     return toPerformanceResponse(raw); // map field names here
   }
   ```

Endpoints switch one at a time; the others keep serving mock data. Nothing
else changes: hooks, caching, loading and error states are already in place.

### 7.3 The dashboard endpoints and who uses them

The dashboard isn't one big response. Each endpoint returns one part, and each
section fetches only the parts it needs. All requests start in parallel, and
each section shows its own placeholder until its parts arrive. A slow
endpoint delays only the sections that use it. A failing endpoint shows
**Couldn't load this section · Retry** in those sections only.

| Endpoint (`cim.endpoints.ts`) | Default path | Response type | Mock | Used by | When |
| --- | --- | --- | --- | --- | --- |
| `dashboardOverview` | `/cim/workspaces/{workspaceId}/overview` | `DashboardOverview` | `mock/dashboard/overview.mock.ts` | Header, filter bar, **every** section (brands + filter ratios) | **On the server**, before the page renders |
| `brandPerformance` | `…/performance` | `PerformanceResponse` | `…/performance.mock.ts` | Scorecard, How it moved, Boosted, the 3 mix charts, Hashtags | Page load (one request shared by all of them) |
| `brandComposition` | `…/composition` | `CompositionResponse` | `…/composition.mock.ts` | Creator tier / Post format / Category mix | Page load |
| `creatorOverlap` | `…/creator-overlap` | `CreatorOverlapResponse` | `…/creator-overlap.mock.ts` | Shared creators | Page load |
| `hashtags` | `…/hashtags` | `HashtagsResponse` | `…/hashtags.mock.ts` | Most used hashtag | Page load |
| `creators` | `…/creators` | `CreatorsResponse` | `…/creators.mock.ts` | Influencers tab; Content tab (posts point at creators) | **When the tab is first opened** |
| `posts` | `…/posts` | `PostsResponse` | `…/posts.mock.ts` | Content tab | **When the tab is first opened** |

Landing page endpoints:

| Endpoint | Default path | Body → response | Mock | Used by |
| --- | --- | --- | --- | --- |
| `brandDirectory` | `GET /cim/brands` | → `DirectoryBrand[]` | `mock/brand-directory.mock.ts` | Create CIM brand picker |
| `createWorkspace` | `POST /cim/workspaces` | `CreateCimInput` → `CimWorkspace` | built in `cim.service.ts` (1.5 s delay) | Create CIM submit |

**Caching.** Each part has its own TanStack Query key
(`["cim","dashboard",workspaceId,"performance"]` and so on;
`dashboardQueryKeys` in `useDashboardData.ts`). Data stays fresh for 5
minutes. Every section that uses a part shares the one request and its cached
result. If a request fails, it is retried once before the error shows.

**How a section joins its parts.**
- Per-brand parts are objects keyed by brand id.
- `useScopedBrands(performance, composition)` in `hooks/useDashboardScope.ts`
  joins them onto the visible brands from the overview.
- A brand missing from a part is left out of that section. If no brand has
  data, the section shows "No data for the brands shown".
- The loading, error and empty states all come from `PartitionGate`, in
  `components/dashboard/PartitionGate.tsx`.

**Previewing loading states with mocks:** set
`NEXT_PUBLIC_MOCK_LATENCY_MS=800` in `.env.local` and restart. Every mocked
endpoint then waits that long.

### 7.4 Authentication

**In the browser:** `apiFetch` sends `credentials: "include"`, so the
session cookie goes with every call. If the API is on another domain, it must
allow CORS with credentials. Alternatively, proxy it through Next:
1. Add `rewrites()` in `next.config.ts`, mapping `/api/:path*` to the backend.
2. Set `NEXT_PUBLIC_API_BASE_URL=/api`.
3. Set the absolute address in `API_BASE_URL` for server calls.

**On the server:** only the overview is fetched there, in
`app/(platform)/cim/dashboard/page.tsx`. A server request doesn't carry the
browser's cookie automatically, so forward it:

```tsx
import { cookies } from "next/headers";

const cookie = (await cookies()).toString();
const overview = await fetchDashboardOverview(workspaceId, { headers: { cookie } });
```

Every service function accepts this optional `init` argument. For bearer
tokens, pass `{ headers: { Authorization: \`Bearer ${token}\` } }` instead. To
add a token to *every* browser call, add the header in `apiFetch`
(`src/lib/api/client.ts`).

### 7.5 Adding a new endpoint

Example: a "list workspaces" endpoint.

1. **Type** the response in `features/cim/types/` (e.g. reuse `CimWorkspace[]`).
2. **Mock** it: `features/cim/services/mock/workspaces.mock.ts`.
3. **Declare** it in `cim.endpoints.ts`:
   `workspaces: { method: "GET", path: "/cim/workspaces", useMock: true }`.
4. **Service** function in `cim.service.ts`:

   ```ts
   export const fetchWorkspaces = () => callEndpoint(CIM_ENDPOINTS.workspaces, {}, () => WORKSPACES_MOCK);
   ```

5. **Hook** in `features/cim/hooks/`:

   ```ts
   export const useWorkspaces = () =>
     useQuery({ queryKey: [...cimQueryKeys.all, "workspaces"], queryFn: fetchWorkspaces });
   ```

   For writes, use `useMutation`. In `onSuccess`, call
   `queryClient.invalidateQueries({ queryKey: [...cimQueryKeys.all, "workspaces"] })`
   so lists refresh.
6. **Use** the hook in the section, and render it through `PartitionGate`, or
   check `isPending` / `isError`.

Query strings: `callEndpoint(endpoint, { params, query: { page: 2 } }, mock)`.
Request bodies: `{ body: input }`, which is sent as JSON.

### 7.6 Workspaces from the API instead of the local store

Today `workspaces.store.ts` holds the created workspaces in memory, so they're
lost on refresh. Once list, delete and duplicate endpoints exist:

1. Add them as in §7.5: `fetchWorkspaces`, `deleteWorkspace(id)` and
   `duplicateWorkspace(id)`, with mutations that invalidate the list.
2. In `useCreateCim.ts`, replace `onSuccess: addCreated` with an
   `invalidateQueries` on the list key. Keep the "… is ready." notice in a
   small UI store.
3. In `CimLandingView.tsx` and `WorkspaceList.tsx`, read from `useWorkspaces()`
   instead of `useWorkspacesStore`.

### 7.7 One dashboard per workspace

Every dashboard request already carries a workspace id: it fills the
`{workspaceId}` placeholder, is part of the query key, and lives in the
dashboard store. Today the id is the constant `DEMO_WORKSPACE_ID` in
`constants/cim.constants.ts`, and the route is `/cim/dashboard`. To open real
workspaces:

| Change | File |
| --- | --- |
| Move the page to `app/(platform)/cim/[id]/dashboard/page.tsx` and use the route id (below) | `src/app/…` |
| Redirect the old `/cim/dashboard`, or keep it for the demo | `next.config.ts` |
| Card menu **Open** → `router.push(\`/cim/${workspace.id}/dashboard\`)` | `components/workspace-card/WorkspaceCard.tsx` |
| Optional: `loading.tsx` / `error.tsx` beside the page, for the overview request | `src/app/…/[id]/dashboard/` |

```tsx
// app/(platform)/cim/[id]/dashboard/page.tsx
export default async function CimDashboardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params; // params is a Promise in Next 15+
  const overview = await fetchDashboardOverview(id);
  return <CimDashboardView workspaceId={id} initialOverview={overview} />;
}
```

No service, hook or section changes are needed.

### 7.8 Dashboard filters

The platform, sponsorship and "Incl. boosted" filters **don't send new
requests**. Sections recompute from the parts, using ratios in the overview:

| Overview field | Used for |
| --- | --- |
| `brands[].split` `{ ig, yt }` | Platform filter |
| `sponsorMix[brandId]` `{ sp, likely, org }` | Sponsorship filter |
| `boostShare[brandId]` | "Incl. boosted" switches |

**Option A (recommended to start).** The backend returns those ratios. Filters
stay instant, and the calculation tests keep passing.

**Option B: the backend filters for real.** Pass the filters as query values
and put them in the query key, so each combination is cached:

```ts
// hooks/useDashboardData.ts — inside usePart()
const filters = useDashboardStore(useShallow((s) => ({ platform: s.platform, sponsor: s.sponsor })));
useQuery({
  queryKey: [...dashboardQueryKeys.part(workspaceId, part), filters],
  queryFn: () => fetcher(workspaceId, filters), // service passes { query: filters } to callEndpoint
  placeholderData: keepPreviousData,            // keep the old charts while the new ones load
});
```

The backend then returns filtered numbers. Make the ratios neutral (e.g. the
selected platform's `split` = 1), or simplify `utils/dashboard/metrics.ts`, so
the numbers aren't filtered twice.

### 7.9 Other data that is hard-coded today

| Data | Where | Make it dynamic by |
| --- | --- | --- |
| Category list in Create CIM | `constants/cim.constants.ts: CIM_CATEGORIES` | New endpoint (§7.5) + pass the result to `CategoryPicker` |
| Platforms, date ranges, max brands, brand palette | `constants/cim.constants.ts` | Usually product constants; keep them unless the API owns them |
| Month labels on charts (`Jun … May`) | `constants/dashboard.constants.ts: MONTHS` | Derive from the period in the overview |
| Avatar and post images | `constants/dashboard.constants.ts: AVATAR_IMAGES, POST_IMAGES` | Add `avatarUrl` / `imageUrl` to `Creator` / `Post`; use them in `utils/dashboard/explorer.ts` |
| Signed-in user | `config/session.ts` | Read the session in `app/(platform)/layout.tsx` and pass it to `AppHeader` |
| "Last 12 Months" pill on the dashboard | `sections/dashboard/FilterBar.tsx` | Static text; wire it to the workspace's `dateRange` |

---

## 8. API contracts the UI expects

The TypeScript types are the contract. If an endpoint returns its shape, the
UI works unchanged. All dashboard types are in
`features/cim/types/dashboard.types.ts`, and the landing types are in
`cim.types.ts`. Every mock file is a complete, valid example.

### Landing page

**`GET brandDirectory` → `DirectoryBrand[]`**

```ts
[{ id: "lakme", name: "Lakme", short: "LK" }]   // short = 2-letter initials
```

**`POST createWorkspace`: body `CreateCimInput` → `CimWorkspace`**

```ts
// Body
{
  title: string;
  platforms: ("Instagram" | "YouTube")[];
  dateRange: "Last 30 Days" | "Last 3 Months" | "Last 6 Months" | "Last 12 Months" | "Custom Range";
  buildType: "category" | "brand";
  categories: string[];                          // used when buildType = "category"
  brands: { brandId: string; color: string }[];  // 1–5, colour from the palette
  primaryBrandId: string;
}
// Response: the same fields plus
{ id: string; brands: { brandId: string; color: string; initials: string }[] }
```

If the API doesn't return brand `initials`, add them in `createCim()` with
`initialsFor(directory, brandId)`, as the mock does.

### Dashboard

**`GET dashboardOverview` → `DashboardOverview`**

| Field | Type | Meaning |
| --- | --- | --- |
| `title` | string | Workspace title in the header |
| `updatedLabel` | string | e.g. "Updated 31 May" |
| `comparisonLabel` | string | e.g. "Lakme vs 4 others" |
| `periodLabel` | string | e.g. "12 months to May 2026" |
| `brands[]` | `BrandIdentity` | Display order. `{ id, name, short, color, primary?, split: { ig, yt } }`; `color` = colour chosen at CIM creation; `split` = share of activity per platform (sums to 1) |
| `sponsorMix` | `{ [brandId]: { sp, likely, org } }` | Share of posts per sponsorship bucket (sums to 1) |
| `boostShare` | `{ [brandId]: number }` | Share of posts that are boosted (0–1) |

**Per-brand parts.** Each is an object keyed by brand id, e.g.
`{ "lakme": { … }, "maybelline": { … } }`:

| Endpoint | Fields per brand |
| --- | --- |
| `brandPerformance` → `PerformanceResponse` | `posts`: 12 numbers, posts per month, oldest first · `engPerPost`: avg engagements per post · `reach`: avg views/reach per post · `influencers`: creators the brand worked with |
| `brandComposition` → `CompositionResponse` | `tiers` (4), `formats` (4), `categories` (7): % of posts per bucket, in the order of `TIER_NAMES`, `FORMAT_NAMES`, `CATEGORY_NAMES` (`constants/dashboard.constants.ts`) |
| `creatorOverlap` → `CreatorOverlapResponse` | `influencers` · `unique`: creators who work only with this brand · `overlap`: `{ [otherBrandId]: number }` creators shared with each other brand |

**`GET hashtags` → `Hashtag[]`**: `{ tag: "#monsoonmakeup", trend: number, er: number }`.

**`GET creators` → `Creator[]`**

| Field | Meaning |
| --- | --- |
| `handle`, `name`, `initials`, `verified` | Identity |
| `tier` | `"Nano" \| "Micro" \| "Macro" \| "Mega"` |
| `brand` | The creator's main brand id |
| `alsoWorksWith?` | Other brand ids the creator also works with; powers the Shared creators two-brand drill-down |
| `platform` | `"ig" \| "yt"` |
| `followers`, `posts`, `avgViews`, `avgEng`, `er` | Card stats (`er` is a percentage, e.g. 2.2) |
| `formats`, `cats` | Formats and categories they post in (for the Mix drill-downs) |
| `face` | Index into the sample avatar list; replace with an image URL (§7.9) |

**`GET posts` → `Post[]`**: `creator` (**index into the creators
response**), `brand`, `format`, `date`, `caption`, `likes`, `comments`,
`views`, `shares`, `saves`, `er`.

> If your posts API returns a creator id or handle instead of an index, map it
> to the index in `fetchPosts()`, which can call `fetchCreators()`. Or change
> `Post.creator` and the one lookup in `utils/dashboard/explorer.ts: filterPosts`.

---

## 9. Styling system

- **SCSS Modules.** Each component has its own `Component.module.scss`.
  Class names are scoped automatically, so they never clash.
- **Tokens, never raw values.** Every module begins with
  `@use "abstracts" as *;` and uses accessors such as `color("text-muted")`,
  `space(12)`, `radius(10)`, `font-size("12-5")`, `shadow("card")` and
  `z("modal")`.
  - An unknown token name fails the build.
  - Half-pixel steps must be quoted (`"12-5"`).
- **Where tokens are defined:**
  - `styles/abstracts/_variables.scss`: spacing, type, radii, shadows,
    z-index, control heights;
  - `styles/themes/_colors.scss`: palette and semantic roles;
  - all of them are emitted as `:root` CSS variables.
- **Primary colour** is `#1F36C7`. Brand colours in charts come from the data.
- **Inline `style` is only for data-driven values:** brand colours (as CSS
  variables via `brandColorVars()`), widths in %, chart sizes and positions.
- **Tuning a shared component from a feature:** set its custom property
  (`--button-px`, `--card-padding`, `--page-width`, …). Don't override its
  CSS, because module load order isn't guaranteed.
- **`z()` returns a CSS variable.** For arithmetic, use
  `calc(#{z("raised")} + 1)`. Plain `z("raised") + 1` produces invalid CSS.
- **Charts:**
  - ECharts colours come from `styles/chart-theme.ts`, which reads the CSS
    variables at runtime.
  - Charts are fluid: `useElementWidth()` measures the card, and the chart
    lays itself out for that width.

---

## 10. Shared component catalogue

| Component | Import | Notes |
| --- | --- | --- |
| Button / IconButton | `@/components/ui/button` | Variants and sizes; `leadingIcon` |
| Input | `@/components/ui/input` | `bare` variant for embedding |
| FormField, FieldLabel, FieldHelp, FieldError, FormErrorSummary | `@/components/ui/form-field` | Wires label, help text, error and ARIA |
| FormSection | `@/components/ui/form-section` | Titled group of fields |
| Select, MultiSelect, SelectTrigger | `@/components/ui/select` | Popover-based; `data-invalid` for errors |
| Popover | `@/components/ui/popover` | Radix; no collision flipping, 4 px offset |
| DropdownMenu | `@/components/ui/dropdown` | Radix, non-modal |
| Modal | `@/components/ui/modal` | Radix Dialog; `dismissOnBackdrop` option |
| Switch, SegmentedControl | `@/components/ui/switch`, `…/segmented-control` | Radix Switch / ToggleGroup |
| Badge, Tag, Card | `@/components/ui/badge`, `…/tag`, `…/card` | |
| PageHeader, PageContainer | `@/components/layout/…` | Breadcrumb + title + actions; full-width page wrapper |
| AppHeader | `@/components/layout/app-header` | Blue top bar; menu from `config/navigation.ts` |
| ChartContainer | `@/components/data-display/chart-container` | Lazy ECharts, SVG renderer, `onEvents`, HTML overlays as children |
| EmptyState | `@/components/data-display/empty-state` | `md` / `lg` |
| PlatformIcon | `@/components/icons` | Instagram / YouTube |

Put a component in `src/components/` only when a second module needs it.
Until then it stays inside its feature.

---

## 11. Testing

| Command | What it checks |
| --- | --- |
| `npm run typecheck` | TypeScript across the project |
| `npm run lint` | ESLint |
| `npm test` | Unit tests (`src/**/*.test.ts`, Node test runner via `tsx`) |
| `npm run test:visual -- --mask-graphics` | Screenshot comparison with `design-export/`, static and after scripted clicks; needs `npm run dev` running |
| `npm run validate` | typecheck → lint → test → build |

**The unit tests:**

| File | What it covers |
| --- | --- |
| `schemas/create-cim.schema.test.ts` | Form rules and messages |
| `store/workspaces.store.test.ts` | Workspace list actions |
| `utils/brands.test.ts` | Brand helpers |
| `utils/dashboard/explorer.test.ts` | Creator filters, including the two-brand filter |
| `utils/dashboard/shared.test.ts` | Which shared-creator pairs get a link |
| `utils/dashboard/parts.test.ts` | Joining per-brand parts; every dashboard endpoint is workspace-scoped |
| `src/lib/api/endpoint.test.ts` | Mock/API switch, `{param}` paths, query strings, headers, `ApiError` |
| `utils/dashboard/prototype-equivalence.test.ts` | The **calculation oracle** |

The calculation oracle runs the original prototype maths (`__fixtures__`) and
the TypeScript version over 37 filter combinations, and requires identical
numbers and text. Any accidental change to dashboard maths fails it.

**When you connect the API**, tests keep importing the mock files directly,
so they don't need a backend. Don't delete `services/mock/`. The oracle uses
`mock/dashboard.mock.ts`, which combines the per-endpoint mocks.

---

## 12. "Where do I change…?" quick reference

| I want to… | Go to |
| --- | --- |
| Plug in a real endpoint | `features/cim/services/cim.endpoints.ts`: set `path`, `useMock: false` (§7.2) |
| Set the API base URL | `.env.local` (copy `.env.example`) |
| Add an auth header to every call | `src/lib/api/client.ts: apiFetch` (§7.4) |
| Rename/convert fields from the backend | The endpoint's function in `features/cim/services/*.service.ts` |
| Change what an endpoint's mock returns | `features/cim/services/mock/…` |
| Add a new endpoint | Type → mock → `cim.endpoints.ts` → service → hook → section (§7.5) |
| See loading states with mocks | `NEXT_PUBLIC_MOCK_LATENCY_MS=800` in `.env.local` |
| Change the dashboard's maths | `features/cim/utils/dashboard/*.ts` (the oracle test will flag differences) |
| Change insight and "learning" text | `features/cim/constants/dashboard.copy.ts` |
| Change form validation or messages | `features/cim/schemas/create-cim.schema.ts` |
| Change max brands, categories, date ranges | `features/cim/constants/cim.constants.ts` |
| Add a header menu link | `src/config/navigation.ts` (give the item an `href`) |
| Change a colour, spacing or font size everywhere | `src/styles/abstracts/_variables.scss`, `src/styles/themes/_colors.scss` |
| Add a page | `src/app/(platform)/<module>/<route>/page.tsx` importing a view from `@/features/<module>` |
| Add a new product module | README → "Adding a module" |
| Change redirects | `next.config.ts` |
| Show the real signed-in user | `src/config/session.ts` → read the session in `app/(platform)/layout.tsx` |

---

## 13. Known gaps and placeholders

These are intentionally unfinished. They match the design prototype or wait
on the backend.

| Item | Where | Status |
| --- | --- | --- |
| All endpoints on mocks | `services/cim.endpoints.ts` | Set paths + `useMock: false` per §7.2 |
| Workspace list lost on refresh | `store/workspaces.store.ts` | Needs list API (§7.6) |
| Workspace card **Open** / **Edit** | `components/workspace-card/WorkspaceCard.tsx` | No action; Open needs the `[id]` route (§7.7) |
| Dashboard always shows `DEMO_WORKSPACE_ID` | `app/(platform)/cim/dashboard/page.tsx` | §7.7 |
| No route-level loading/error screen for the overview | `app/(platform)/cim/**` | Add `loading.tsx` / `error.tsx` (sections already have their own) |
| "Percentages" switch | `DashboardHeader.tsx` | Stored in state, not yet used by any chart (as in the prototype) |
| "More actions" (⋯) button, **Settings** tab | `DashboardHeader.tsx` | Visual only |
| "Last 12 Months" pill | `FilterBar.tsx` | Static text |
| Creator card **List** / **Analyze** buttons | `components/dashboard/ExplorerParts.tsx` | Visual only |
| `alsoWorksWith` on creators | `services/mock/dashboard/creators.mock.ts` | Sample data for the shared-creators demo; needs the API |
| Bubble counts vs. creators listed | Shared creators | Bubbles show totals (e.g. 126); the mock has only 20 creators, so drill-downs list a handful |
| Signed-in user | `config/session.ts` | Placeholder |
| Phone and tablet layouts | Dashboard grids | Fluid width only; no small-screen layouts yet |
| TanStack Table | — | Not installed; add with the first real data table |
