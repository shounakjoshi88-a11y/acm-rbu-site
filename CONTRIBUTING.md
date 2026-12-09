# Contributing

This repo uses one Next.js app and one build. `themes/` is the source of truth for the two live pages. Please keep changes small and reviewable.

## Before you start

- Read the [root README](README.md).
- Read the README in the folder you are changing.
- Create a branch from `main`. Use names like `fix/nav-mobile`, `feat/events-page` or `docs/ci-guide`.
- Do not commit to `main` directly. Open a pull request.

## Local checks

Install once, then run the same checks CI runs:

```bash
npm install
npm run check     # source rules and registry validation
npm run build     # generate pages, run next build, write dist/
npm run verify    # output files and route markers
npm run serve     # optional local preview at http://127.0.0.1:4174
```

All four checks must pass before you open a pull request. If a check fails, fix the cause. Do not disable a check to get a green build.

## Branch and commit rules

- One pull request per idea. Do not mix a theme change with CI changes.
- Use short commit messages in the form `Add`, `Fix`, `Update`, `Remove` followed by the thing changed.
- Do not commit `dist/`, `out/`, `.next/`, `public/`, `generated/` or `node_modules/`. They are generated or ignored.
- Do not commit secrets, tokens, API keys or personal data that is not already published by the chapter.
- Do not add dependencies unless the change needs them. Mention new dependencies in the PR description.

## Pull request rules

Use the PR template. A reviewer should be able to understand:

- what changed and why,
- which folders were touched,
- whether the look changed,
- how you checked it.

Required before merge:

1. CI is green on the pull request.
2. At least one reviewer approved.
3. Visual changes include screenshots or a clear description of what to check.
4. No unresolved review threads.
5. The branch is up to date with `main`.

These are enforced by the **Protect main** repository ruleset. It targets the default branch, requires the `Source checks, build and output checks` status check, requires one approving review, dismisses stale reviews on new pushes, requires review threads to be resolved, and blocks deletion and force pushes. There are no bypass actors.

Squash or merge as the reviewer prefers. Do not merge a red build.

## What CI checks

`npm run check` verifies:

- every registered theme has `index.html` and `README.md`,
- every folder under `themes/` is registered in `site.config.mjs`,
- README files contain no em dashes,
- required npm scripts and the Node engine are declared.

`npm run build` verifies the real build works:

- theme assets copy into `public/`,
- page modules generate from the theme HTML,
- Next.js exports both routes.

`npm run docs:check` checks local README links, images and em dashes in active docs.

`npm run verify` checks the published output:

- `dist/index.html` and `dist/next/index.html` exist,
- classic assets and faculty photos exist,
- the retired network page is gone,
- expected page markers are present,
- `dist/` stays under 25 MB.

`npm run a11y` checks the built pages for image `alt` text, button labels, page language and the main landmark.

CI also runs `npm audit --audit-level=high` so high severity dependency issues block a merge.

A build artifact is uploaded on every CI run for inspection.

## Adding a theme

1. Copy `themes/_template` to `themes/<name>`.
2. Write the page in that folder with relative asset paths.
3. Register it in `site.config.mjs`.
4. Add a `NAV` entry and a sitemap URL if it is public.
5. Add React components under `components/` and a route under `app/`.
6. Add a README in the theme folder.
7. Run all checks and attach screenshots of desktop and mobile.

Folders starting with `_` are ignored. An unregistered folder fails CI on purpose.

## Content rules

Do not invent facts. Names, roles, dates, events and quotes come from the chapter or its official sources. If a source is down, say so instead of guessing. The coordinator photos are local. Student photos fall back to initials when the chapter blog is unavailable.

## Design rules

Keep the established palette, type and spacing. New work should look like it belongs to the same site. Motion should answer a user action, not decorate a page. Support reduced motion and keyboard focus. If a change affects a theme, update that theme's README.

## Getting help

If CI fails, read the job log, reproduce locally with the four commands above, and fix the first reported problem. If the failure is unclear, include the job URL in your PR comment.
