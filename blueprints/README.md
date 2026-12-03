# Playground blueprints

One blueprint per checkpoint branch. Each installs the plugin from that branch and lands on a page that
already has content, so there is something to see at every step.

The content comes from the plugin: `demo-content.php` creates three demo pages and one draft post when the
plugin is activated. That file must be on every branch, including `step-0`.

| Blueprint | Lands on |
| --- | --- |
| `step-0`, `step-1-markup`, `step-2-state`, `step-4-focus-motion`, `step-5-test` | The accordion demo page, front end (`/?page_id=9101`) |
| `step-3-editor` | The accordion demo page, in the editor |
| `step-6-warn`, `step-7-block` | A draft with a low-contrast item and an untitled item, in the editor |

Also on every branch: the broken accordion at `/?page_id=9102` and both carousels at `/?page_id=9103`.

## Before sharing the links

1. **The account is filled in as `pattonwebz`.** Change it in all 8 files if the repository lives somewhere
   else: the URL is `https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks` and each file's `ref` is its own branch
   name (`step-0` … `step-7-block`).
2. **Each `meta` block must have `author` as well as `title`, or Playground refuses to boot.** This is not
   decoration: `meta.required` in the live schema is `["title","author"]`, and without it the site shows
   "Blueprint validation error … must have required property 'author'" instead of WordPress. Applied here;
   keep it if you hand-edit these files.
3. Commit the `build/` folder on every branch. Playground does not run a build.
4. A link looks like `https://playground.wordpress.net/?blueprint-url=` followed by the raw URL of the JSON
   file.
5. The repository `pattonwebz/talk-building-accessible-gutenberg-blocks` and its eight branches have to exist before the links work:
   the install step fetches them from GitHub. A git-installed plugin's folder is named from its URL and ref,
   so never add an `activatePlugin` step keyed on `<folder>/talk-building-accessible-gutenberg-blocks.php` — use the
   `options.activate` already in these files.

## Verified 13 Nov 2026

- All 8 files validate against the live schema (`playground.wordpress.net/blueprint-schema.json`), 8/8.
  Before the fix they were 0/8: every one showed a red "Blueprint validation error … must have required
  property 'author'" and WordPress never booted.
- Booted from these files with the WordPress Playground CLI on PHP 8.3. **With the git URL pointed at a
  repository that exists, the whole chain works end to end**: WordPress 7.1.4 comes up, the plugin installs
  from the branch and activates (confirmed in the plugins list, not just the log).
- `"wp": "7.1"` is accepted by Playground and resolves to the 7.1.x branch (7.1.4). The old note "if
  Playground rejects it, use `latest`" was wrong: it is not rejected.

## The one thing still missing: the repository

The links cannot boot until `https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks` exists with branches
`step-0`, `step-1-markup`, `step-2-state`, `step-3-editor`, `step-4-focus-motion`, `step-5-test`,
`step-6-warn` and `step-7-block`, each carrying both `build/` and `demo-content.php`.

Until then the boot stops at the install step with:

    Error when executing the blueprint step #2:
    Authentication required to access private repository: https://github.com/pattonwebz/talk-building-accessible-gutenberg-blocks

That message is misleading — GitHub answers 404 for a repository that does not exist, and Playground reads
any non-public answer as "private". It means "that repository is not reachable yet", not "your token is
wrong". Once the repository exists, no change to these files is needed.
