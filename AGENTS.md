# AGENTS.md

- Site heading looks are applied as classes defined in `src/styles.css` (`.display`, `.eyebrow`, `.h2`, `.h3`, `.h4`) rather than ad-hoc text-size utilities, so a heading level stays consistent wherever it is used. The subtitle line under each case study's title wears `.h3`.
- Tabular content reuses the shared Table components inside a rounded wrapper with bold header cells and `text-foreground/90` body cells, so new tables on any case study read as the same table. Most tables keep the outline (`overflow-hidden rounded-sm border border-foreground/20` around `<Table className="min-w-[820px]">`); the User Journey tables drop the outline and every internal rule — the `.journey-table` class in `src/styles.css` zeroes all borders — so their rows read as plain bands rather than a boxed grid.

- A highlighted table row's outline is drawn on its cells, not on the row: the shared Table drops a row's own border on the last row, and cell borders win where they collapse.
- The site's highlight surface is the persona card's own treatment — card fill, a white/10 blurred veil, and a thin amber `#ffa348` outline on light paper (the theme border colour on dark). Reuse it verbatim instead of inventing another tint when something must read as highlighted.
- A surface whose colour must stay the same in both themes gets its own token pair in `src/styles.css` (values in `:root`, published through `@theme inline`, used as `bg-*` / `text-*`) instead of `bg-foreground` / `text-background`, which invert with the theme and would flip such a surface to the opposite colour.
- Repeated case-study panels the user edits independently (e.g. the Affiliate AI panels) get one component file per placement, including copies of any nested parts they render (e.g. flow diagrams), so a visual edit to one never changes the others.
- A picture whose frame clips its own corners (`overflow-hidden` wrapper sized to the picture) wears its drop shadow on that wrapper, never on the picture itself — the wrapper clips a shadow drawn by its own child, so the drop disappears.
- Document-based AI case studies keep supplied Markdown in src/content and render it through a dedicated study component within AIProjectPageContent, so source wording and emphasis remain intact while sharing the site's page format.
- Tech Pack copy decision details live in a copy-only component with images supplied by its route, so the original study remains independent.
- Copy-page orange text uses a separate text token scoped to its page wrapper, so text color edits never recolor shared borders, fills, or other studies.
- Affiliate copy decision tabs live in a copy-only component and its route supplies explicit side-nav sections, so new content and navigation never affect the original study.
- Affiliate copy Solution stories live in a copy-only component using existing blue highlight tokens and artwork, so their content and placement stay independent of the original study.
- Notifications copy page /work/atlas2 is an independent copy of the Notifications study with its own route file and data entry, so edits to one never affect the other.
- Historical studies at /work/grid-mobile-archive and /work/fjord3 use isolated route and catalog snapshots, so retrieving old work never overwrites current studies.
- Site fonts are self-hosted from `public/fonts` with `@font-face` rules in `src/styles.css`; preload only the homepage's LCP font so third-party font CSS never delays the first paint.
- The homepage is prerendered at build time with automatic static-path discovery disabled; add another route only after confirming it is identical for every visitor, so per-visitor pages keep SSR.
