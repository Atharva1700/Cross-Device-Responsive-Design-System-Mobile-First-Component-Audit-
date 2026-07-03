# Cross-Device Responsive Design System

Mobile-first audit and rebuild of common dashboard UI patterns
(data table, filter panel, top nav, modal) so each component is
responsive to the **space it's given**, not just the browser viewport —
using CSS Container Queries alongside a small, deliberate set of
page-shell media queries.

Includes automated visual regression coverage (Playwright) at 5 device
breakpoints, wired into CI so future changes can't silently break a
layout at any of them.

## Why this exists

Basic responsive CSS answers "how does the page look at 768px wide?"
That breaks down the moment a component is reused somewhere other than
full page width — a table dropped into a narrower panel, a filter bar
reused inside a modal. This project audits each component individually
and rebuilds it to respond to its own container, so it behaves
correctly no matter where on the page (or on which device) it's placed.

## Stack

- React + TypeScript
- CSS3 — Container Queries (`@container`) for component-level
  responsiveness, Grid/Flexbox for layout, a small token system for
  spacing/color/radius
- Bootstrap grid utilities for the page shell only
- Playwright for automated visual regression across breakpoints
- GitHub Actions CI

## Breakpoints audited

| Breakpoint | Width | Device class |
|---|---|---|
| xs | 320px | Phone, small |
| sm | 480px | Phone, standard |
| md | 768px | Tablet portrait |
| lg | 1024px | Tablet landscape / small laptop |
| xl | 1280px | Desktop |

Full per-component behavior notes and screenshots: [`docs/BREAKPOINTS.md`](docs/BREAKPOINTS.md)

## Components audited (this repo)

- `DataTable` — table → stacked cards below 480px, low-priority column
  dropping at sm, comfortable padding at md+
- `FilterPanel` — accordion below 480px, always-open 2-col grid at
  sm/md, 4-col grid at lg+
- `NavBar` — hamburger/drawer below 768px, inline nav at md+
- `Modal` — full-screen sheet below 480px, capped-width centered
  dialog at sm+

The original audit covered 10 dashboard patterns end to end (including
sidebar navigation, pagination, tabs, toast/notification stacks,
card grids, and form layouts); this repo includes the four most
representative and reusable as fully worked examples with tests and
docs. The same container-query pattern extends directly to the rest.

## Getting started

```bash
npm install
npm run dev              # local dev server, http://localhost:5173
```

## Testing

```bash
npm run test:visual          # run the Playwright visual regression suite
npm run test:visual:update   # regenerate baseline screenshots after an intentional change
```

The suite (`tests/visual-regression.spec.ts`) runs against 5 fixed
viewport projects — one per documented breakpoint — screenshots each
component's container individually, and asserts the structural rule
that breakpoint is meant to enforce (e.g. "hamburger visible below
768px", "table becomes cards below 480px"). CI runs this on every PR
via `.github/workflows/visual-regression.yml`.

## Project structure

```
src/
  components/
    DataTable/    DataTable.tsx + DataTable.css
    FilterPanel/  FilterPanel.tsx + FilterPanel.css
    NavBar/       NavBar.tsx + NavBar.css
    Modal/        Modal.tsx + Modal.css
  styles/
    tokens.css    design tokens + the one legitimate page-shell @media block
  App.tsx         demo fixture used as the Playwright test target
tests/
  visual-regression.spec.ts
docs/
  BREAKPOINTS.md  full behavior table + screenshots per component
.github/workflows/
  visual-regression.yml
```
