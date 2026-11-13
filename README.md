# Talk Accordion (demo plugin): checkpoint `step-5-test`

Demo blocks for the talk "How to Code Accessible Gutenberg Blocks" (WordPress Accessibility Meetup, 3 December 2026).

**You are on `step-5-test`.** No new block code. The keyboard pass written down as a Playwright test.

| Branch | What it adds |
| --- | --- |
| `step-0` | The scaffolded block: it runs, and outputs the title and panel as plain text. |
| `step-1-markup` | render.php outputs a heading that contains a button, then a panel. |
| `step-2-state` | aria-expanded, aria-controls and hidden, driven by one Interactivity API action. |
| `step-3-editor` | edit.js: an editable title, a heading-level control limited to 2 to 6, a warning when the title is empty. |
| `step-4-focus-motion` | A visible focus style, a chevron that survives forced-colors mode, reduced motion respected. |
| **`step-5-test`** | No new block code. The keyboard pass written down as a Playwright test. |
| `step-6-warn` | Colour support, rules.js and the pre-publish panel. One shared test for "this item has no title". |
| `step-7-block` | BLOCK_PUBLISHING set to true: publishing is locked while a rule fails. |

`main` is the finished plugin and is the same code as `step-6-warn`. Compare any two steps with `git diff step-1-markup step-2-state -- src`.

## What is on every branch

- **Accordion Item (talk demo)**, the block built live. Source in `src/accordion-item/`. This is the only block that changes between branches.
- **Carousel (talk demo)**, one block with a broken version and a fixed one, and its child **Carousel Slide**. Finished on every branch.
- `broken.html`, the div-based accordion from the opening demo.
- `demo-content.php`, which creates the demo pages when the plugin is activated: `/accordion-demo/`, `/broken-accordion-demo/`, `/carousel-demo/` and a draft post for the real-time checks. The early steps have no title field, so they depend on it.
- `blueprints/`, one WordPress Playground blueprint per branch. See its README.
- `build/`, committed, because Playground installs a branch as it is and runs no build.

## Build and test

    npm install
    npm run build        # or: npm start
    npm run test:unit    # no WordPress needed
    WP_BASE_URL=http://your-site npm run test:e2e   # the keyboard pass, against a site with this plugin active

## A known gap on this branch

The empty-title check here is `trim()`, as typed live in the talk. It misses a title that is only a non-breaking space, which is what pasting from Word can produce. `step-6-warn` replaces it with one shared test, `hasVisibleText()`.
