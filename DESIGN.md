# Data Observatory

The homepage moves from a pipeline overview to five inspectable projects, a reverse chronological timeline, skills, education and training, public code, then contact. Professional work is described separately from personal experiments. Keep illustrative and recorded evidence labelled.

## Identity and layout

- Use DM Sans for the name, section titles and reading text. Use IBM Plex Mono for pipeline stages, dates, technologies and provenance.
- The default background is midnight (#05070D). Blue (#4169FF) identifies primary actions. Cyan (#00E5FF) marks selections and ultraviolet (#895CFF) distinguishes the lower pipeline. Use the theme tokens in `src/styles.css` and `src/observatory.css` for text and surfaces.
- Keep the angular AM geometry in `src/brand.mjs`. The five existing project covers retain their individual palettes. They are illustrations.
- Use the same floating navigation, focus styles, theme, command dialog and contact controls across all six pages. Keep direct links and native disclosures usable if a script fails.

## Pipeline and controls

The stack is a schematic of ingestion, transformation, validation and reporting. The histogram is illustrative. Select a layer or use its keyboard button to inspect a stage. Select again or press Escape to reset. Movement follows the pointer and scroll position. The stage geometry uses static projected planes with CSS perspective and SVG signals so the scene needs no GPU context or WebGL fallback library.

Run `node scripts/observatory.mjs` after changing the projection, color or sample generation. Commit both sizes of the resulting WebPs and run `npm run build` to regenerate hashes and social previews. The checked-in rasters avoid projecting thousands of samples in each browser.

The system motion preference applies until overridden in the footer. Stop signals offscreen and in background tabs. Keep focus visible, respect zoom and test 320, 390, 768, 1024 and 1440 CSS pixels, including both themes and no-script browsing.

## Evidence

Update the portfolio history in `src/content.mjs` from the named Git revision using the documented non-merge author query. Preserve zero months, snapshot date and commit link together. Use the stack fields for repository filters. The network pairs each discipline with a related project. Employer tools appear as context and are not necessarily dependencies of those projects.

Keep the archived projects, legacy aliases, published routes, résumé, project fixture provenance and recording intact. The games map only places North America and Japan. PAL and Other remain aggregates in the regional bars.
