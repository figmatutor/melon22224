---
name: Showcase page (node 50:7707)
description: The melon showcase page at Figma node 50:7707 — file key history and the existing src/pages/Page.tsx implementation
type: project
---

The melon project's showcase page corresponds to Figma node `50:7707`. There are (at least) two Figma file keys for what is essentially the same design:

- `rgRB04LobyH6xVCDv3ZdQ7` — used in the current `src/pages/Page.stories.tsx` `FIGMA_URL`; the existing `src/pages/Page.tsx` was built from this.
- `q4UNg8LKGSpA9hstALIXQm` — a newer URL handed to the figma-implementer agent on 2026-05-11 ("실습 공유 파일" variant of the same slug). Same node id `50:7707`.

**Why:** The team appears to have duplicated/renamed the Figma file; the design is "the showcase landing page" composed entirely of existing design-system components (Navbar, Banner, Card, ChartList, LoginPanel, Slider, Stepper, Tab/TabList, Button, Footer).

**How to apply:** Before re-implementing the page from a "new" Figma URL, diff it against the existing `src/pages/Page.tsx` — it may be the same layout, in which case the change is just updating the `FIGMA_URL` constant in `Page.stories.tsx` (and possibly re-exporting images). Page-level files: `src/pages/Page.tsx`, `src/pages/Page.stories.tsx`. Showcase images live in `public/images/showcase/` (currently: `banner-vertical.png`, `banner-horizontal.png`, `card-compact.png`, `card-detailed.png`) and are referenced as `/images/showcase/<file>`. Card data and section copy in the current Page.tsx are placeholder-ish ("Title", "Various Artists", repeated 6×) — verify against the real design.
