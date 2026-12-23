# From Data to Decisions

The homepage moves from an interactive data sculpture to five inspectable projects, a reverse chronological timeline, skills, education and training, public code, then contact. Professional work is described separately from personal experiments. Keep illustrative and recorded evidence labelled.

## Identity and layout

- Use DM Sans for the name, section titles and reading text. Use IBM Plex Mono for pipeline stages, dates, technologies and provenance.
- The default background is obsidian (#030508). Blue (#4169FF) identifies primary actions. Cyan (#00E5FF) marks selections and ultraviolet (#895CFF) adds depth to the orbits. Use the theme tokens in `src/styles.css`, `src/observatory.css` and `src/universe.css` for text and surfaces.
- Keep the angular AM geometry in `src/brand.mjs`. The five existing project covers retain their individual palettes. They are illustrations.
- Use the same floating navigation, focus styles, theme, command dialog and contact controls across all six pages. Keep direct links and native disclosures usable if a script fails.

## Pipeline and controls

The six selectable waypoints trace ingestion, storage, transformation, validation, analytics and visualization. Select a point, use the arrow keys on a point, or step through the explanations with the previous and next buttons. Drag the sculpture to rotate it. Vertical swipes still scroll the document. The knot depicts the path of the synthetic Prooflane records. The final bars use source order amounts, in dollars.

`src/controls.mjs` requests the renderer when the opening scene is visible, motion is enabled and the browser has idle time. The hashed `src/cosmos.mjs` module draws procedural strand and stream geometry in WebGL. It renders in a dedicated worker on browsers that support transferring the canvas. Other browsers can render on the main thread. A matching static first frame supports reduced motion, missing WebGL and context loss. The labels and controls are HTML. Keep essential text independent of graphics.

Run `node scripts/render-cosmos.mjs` after geometry changes with Playwright Chromium installed. Run `node scripts/project-art.mjs` for project illustration changes. These offline steps regenerate the local WebP originals. Commit both sizes and run `npm run build` to refresh social previews, page markup and asset hashes. Production hosting only needs the static package.

The system motion preference applies until overridden in the header or footer. Suspend rendering offscreen and in background tabs. Keep focus visible, respect zoom and check widths of 320, 360, 390, 430, 768, 1024, 1440 and 1920 CSS pixels, both themes and no-script browsing.

## Evidence

Update the portfolio history in `src/content.mjs` from the named Git revision using the documented non-merge author query. Preserve zero months, snapshot date and commit link together. Use the stack fields for repository filters. The network pairs each discipline with a related project. Employer tools appear as context and are not necessarily dependencies of those projects.

Keep the archived projects, legacy aliases, published routes, résumé, project fixture provenance and recording intact. The games map only places North America and Japan. PAL and Other remain aggregates in the regional bars.
