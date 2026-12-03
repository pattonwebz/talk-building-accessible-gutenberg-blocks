# Talk Accordion (demo plugin): checkpoint `block-5-rating`

Demo blocks for the talk "How to Code Accessible Gutenberg Blocks" (WordPress Accessibility Meetup, 3 December 2026).

**You are on `block-5-rating`.** Star rating: one `role="img"` with a text alternative written from the number the author picks. Adds the tests for all five blocks.

Repository: https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks

Each row below links to a live copy in [WordPress Playground](https://playground.wordpress.net/) (it installs that branch in your browser, nothing to set up) and to the branch on GitHub.

The accordion is built live in eight steps. After it come five blocks core does not ship, one commit each, on top of `step-6-warn`. Each is one block with a broken and a fixed version and an "Accessible version" switch in its sidebar; its demo page shows both.

| Branch | What it adds | Try it |
| --- | --- | --- |
| `step-0` | The scaffolded block: it runs, and outputs the title and panel as plain text. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/step-0/blueprints/step-0.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/step-0) |
| `step-1-markup` | render.php outputs a heading that contains a button, then a panel. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/step-1-markup/blueprints/step-1-markup.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/step-1-markup) |
| `step-2-state` | aria-expanded, aria-controls and hidden, driven by one Interactivity API action. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/step-2-state/blueprints/step-2-state.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/step-2-state) |
| `step-3-editor` | edit.js: an editable title, a heading-level control limited to 2 to 6, a warning when the title is empty. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/step-3-editor/blueprints/step-3-editor.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/step-3-editor) |
| `step-4-focus-motion` | A visible focus style, a chevron that survives forced-colors mode, reduced motion respected. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/step-4-focus-motion/blueprints/step-4-focus-motion.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/step-4-focus-motion) |
| `step-5-test` | No new block code. The keyboard pass written down as a Playwright test. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/step-5-test/blueprints/step-5-test.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/step-5-test) |
| `step-6-warn` | Colour support, rules.js and the pre-publish panel. One shared test for "this item has no title". | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/step-6-warn/blueprints/step-6-warn.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/step-6-warn) |
| `step-7-block` | BLOCK_PUBLISHING set to true: publishing is locked while a rule fails. A side branch off `step-6-warn`. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/step-7-block/blueprints/step-7-block.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/step-7-block) |
| `block-1-dialog` | Dialog: `showModal()` in one action, a heading that names it, a close button in `<form method="dialog">`, and FocusTrap so Tab wraps inside it. Brings `src/shared/` (rules, a second pre-publish panel, the demo switch). | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/block-1-dialog/blueprints/block-1-dialog.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/block-1-dialog) |
| `block-2-image-compare` | Image comparison: a native range input laid over two images, with a label and `aria-valuetext`. Brings `assets/` and a second checks draft. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/block-2-image-compare/blueprints/block-2-image-compare.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/block-2-image-compare) |
| `block-3-filter-list` | Filterable list: a real label, and the result count in `role="status"`, written after typing pauses. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/block-3-filter-list/blueprints/block-3-filter-list.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/block-3-filter-list) |
| `block-4-countdown` | Countdown: the date as server-rendered text, the time left in words in `role="timer"`, changing once a minute. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/block-4-countdown/blueprints/block-4-countdown.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/block-4-countdown) |
| **`block-5-rating`** | Star rating: one `role="img"` with a text alternative written from the number the author picks. Adds the tests for all five blocks. | [Playground](https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/pattonwebz/talk-building-accessible-gutenberg-blocks/block-5-rating/blueprints/block-5-rating.json) · [Branch](https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks/tree/block-5-rating) |

`main` is the finished plugin and is the same commit as `block-5-rating`. Compare any two steps with `git diff block-1-dialog block-2-image-compare -- src`.

## What is on this branch

- **Accordion Item (talk demo)**, the block built live, as it is on `step-6-warn`. `src/accordion-item/` does not change on the `block-N` branches.
- **Carousel (talk demo)** and its child **Carousel Slide**, finished on every branch.
- The blocks core does not ship that have arrived so far, in `src/`: `dialog`, `image-compare`, `filter-list`, `countdown`, `rating`. `src/shared/` holds their rules, a second pre-publish panel (warn only, shown on posts with a dialog or an image comparison) and the "Accessible version" switch.
- `demo-content.php`, which creates the demo pages when the plugin is activated: `/accordion-demo/`, `/broken-accordion-demo/`, `/carousel-demo/`, a draft post for the real-time checks, then `/dialog-demo/`, `/image-compare-demo/`, `/filter-list-demo/`, `/countdown-demo/`, `/rating-demo/` and a second draft post with a dialog and a comparison for the checks to find.
- `blueprints/`, one WordPress Playground blueprint per branch. See its README.
- `build/`, committed, because Playground installs a branch as it is and runs no build.

## Build and test

    npm install
    npm run build        # or: npm start
    npm run test:unit    # no WordPress needed
    WP_BASE_URL=http://your-site npm run test:e2e   # the keyboard passes, against a site with this plugin active

44 unit tests. `tests/blocks.spec.js` is the keyboard pass for the five blocks; its editor tests need an admin session, which WordPress Playground's `--login` provides.
