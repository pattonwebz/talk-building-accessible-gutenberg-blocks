# Talk Accordion (demo plugin): checkpoint `block-4-countdown`

Demo blocks for the talk "How to Code Accessible Gutenberg Blocks" (WordPress Accessibility Meetup, 3 December 2026).

**You are on `block-4-countdown`.** Countdown: the date as server-rendered text, the time left in words in `role="timer"`, changing once a minute.

The accordion is built live in eight steps. After it come five blocks core does not ship, one commit each, on top of `step-6-warn`. Each is one block with a broken and a fixed version and an "Accessible version" switch in its sidebar; its demo page shows both.

| Branch | What it adds |
| --- | --- |
| `step-0` | The scaffolded block: it runs, and outputs the title and panel as plain text. |
| `step-1-markup` | render.php outputs a heading that contains a button, then a panel. |
| `step-2-state` | aria-expanded, aria-controls and hidden, driven by one Interactivity API action. |
| `step-3-editor` | edit.js: an editable title, a heading-level control limited to 2 to 6, a warning when the title is empty. |
| `step-4-focus-motion` | A visible focus style, a chevron that survives forced-colors mode, reduced motion respected. |
| `step-5-test` | No new block code. The keyboard pass written down as a Playwright test. |
| `step-6-warn` | Colour support, rules.js and the pre-publish panel. One shared test for "this item has no title". |
| `step-7-block` | BLOCK_PUBLISHING set to true: publishing is locked while a rule fails. A side branch off `step-6-warn`. |
| `block-1-dialog` | Dialog: `showModal()` in one action, a heading that names it, a close button in `<form method="dialog">`, and FocusTrap so Tab wraps inside it. Brings `src/shared/` (rules, a second pre-publish panel, the demo switch). |
| `block-2-image-compare` | Image comparison: a native range input laid over two images, with a label and `aria-valuetext`. Brings `assets/` and a second checks draft. |
| `block-3-filter-list` | Filterable list: a real label, and the result count in `role="status"`, written after typing pauses. |
| **`block-4-countdown`** | Countdown: the date as server-rendered text, the time left in words in `role="timer"`, changing once a minute. |
| `block-5-rating` | Star rating: one `role="img"` with a text alternative written from the number the author picks. Adds the tests for all five blocks. |

`main` is the finished plugin and is the same commit as `block-5-rating`. Compare any two steps with `git diff block-1-dialog block-2-image-compare -- src`.

Not on this branch yet: `rating`. Their demo pages are not created here.

## What is on this branch

- **Accordion Item (talk demo)**, the block built live, as it is on `step-6-warn`. `src/accordion-item/` does not change on the `block-N` branches.
- **Carousel (talk demo)** and its child **Carousel Slide**, finished on every branch.
- The blocks core does not ship that have arrived so far, in `src/`: `dialog`, `image-compare`, `filter-list`, `countdown`. `src/shared/` holds their rules, a second pre-publish panel (warn only, shown on posts with a dialog or an image comparison) and the "Accessible version" switch.
- `demo-content.php`, which creates the demo pages when the plugin is activated: `/accordion-demo/`, `/broken-accordion-demo/`, `/carousel-demo/`, a draft post for the real-time checks, then `/dialog-demo/`, `/image-compare-demo/`, `/filter-list-demo/`, `/countdown-demo/` and a second draft post with a dialog and a comparison for the checks to find.
- `blueprints/`, one WordPress Playground blueprint per branch. See its README.
- `build/`, committed, because Playground installs a branch as it is and runs no build.

## Build and test

    npm install
    npm run build        # or: npm start
    npm run test:unit    # no WordPress needed
    WP_BASE_URL=http://your-site npm run test:e2e   # the keyboard passes, against a site with this plugin active

24 unit tests on this branch. The tests for the five blocks (`tests/blocks.test.mjs`, `tests/blocks.spec.js`) arrive with `block-5-rating`.
