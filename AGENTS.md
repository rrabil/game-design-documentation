# AGENTS.md

Standing context for AI agents that work in this repo.

## What this repo is

Calydon: High-Level Design Document. A 2011 game design document, rebuilt in 2026 as a docs-as-code website with MkDocs and the Material theme. In December 2026, Richard had the design text updated to match his current decisions for the game.

It uses two shared repos:

- The [Docs That Work Kit](https://github.com/rrabil/docs-that-work-kit) gives the site its agent-ready output, its checks, and its weekly release notes job.
- The [skills library](https://github.com/rrabil/skills) gives AI agents the writing and review skills.

## Where things are

| Path | What it holds |
|---|---|
| `docs/` | The pages. Each page becomes an HTML page and a Markdown twin. |
| `mkdocs.yml` | Site settings and the page order |
| `sample.meta.yml` | Facts about the sample. The portfolio copies this file. |
| `docs/release-notes.md` | The release notes page, for readers. Always the last menu item. `docs/javascripts/release-notes.js` adds its filter buttons. |
| `CHANGELOG.md` | The full record of changes, for builders. The weekly job writes it. |
| `release-notes.yml` | Settings for the weekly release notes job |
| `hooks/docs_that_work.py` | A copy of the kit's MkDocs hook. It builds the Markdown twins, page directives, `llms.txt`, the 404 page list, `robots.txt`, and the "Use with AI" menu. |
| `hooks/use-with-ai.js`, `hooks/use-with-ai.css` | Copies of the kit's "Use with AI" menu. The hook puts them on each page. |
| `agent-docs.config.yml` | Settings for the weekly afdocs score of the live site |
| `.github/workflows/` | Three workflows. See [Workflows](#workflows). |
| `.github/release.yml`, `.github/pull_request_template.md` | Copies from the kit's `template/.github/` folder. The template has the `Release note:` line. |
| `checks/kit-updates/` | The weekly check for changes in the kit and the skills library. See its `README.md`. |
| `.claude/settings.json` | Turns on the `docs` and `dev` plugins from Richard's shared skills library, [rrabil/skills](https://github.com/rrabil/skills). `autoUpdate` is on, so Claude Code gets new versions by itself. Other agents can use `npx skills add rrabil/skills`. |

## Rules

- The numbered sections (`docs/01-*.md` to `docs/12-*.md`) hold the design. Change their wording only when Richard asks for it, for example to match new design decisions. Keep the section order and numbers. Where no newer decision exists, keep the 2011 wording.
- Keep each redacted passage redacted. This repo is public. Never put redacted story details in a page, a branch name, a commit, or a pull request, even if a private source spells them out.
- Write a `description` in the front matter of every page. `llms.txt` uses it.
- Link to other pages by their `.md` file, for example `[Section 7](07-interface.md)`.
- Never put scores or grades in `sample.meta.yml`.
- `extra.use_with_ai` in `mkdocs.yml` turns the "Use with AI" menu on. Now set to the first three options. `true` shows all five options. A list shows only those options, in that order.
- Keep `top_pages` in `sample.meta.yml` and `pages` in `agent-docs.config.yml` the same.

## Workflows

| File | When it runs | What it does |
|---|---|---|
| `ci.yml` | Each pull request, each push to `main`, and Mondays | Calls the kit's shared workflows. On a pull request, it runs Vale, the link check, the build, and the kit's checks. On a push to `main`, it also deploys to GitHub Pages. On Mondays, it checks the live site and its links. |
| `release-notes.yml` | Mondays | Calls the kit's weekly job. The job adds merged changes to `CHANGELOG.md`, writes an entry in `docs/release-notes.md`, and opens one pull request from the branch `release-notes/next`. A person reviews and merges it. |
| `kit-updates.yml` | Mondays | Opens one issue, with the label `kit-updates`, when the kit or the skills library changes, or when a copied file no longer matches its original. |

- The site follows the kit's `main` branch, because the kit has no version tags yet. A change to the kit's shared workflows applies here on the next run, with no pull request.
- Vale errors, the build, and the kit's hard checks must pass before a deploy. The link check and the afdocs score only report.
- The release notes job needs the repo secret `CLAUDE_CODE_OAUTH_TOKEN`. It also needs the repo setting "Allow GitHub Actions to create and approve pull requests".

## Copies of kit files

Do not edit these files here. Change the original in the kit, then copy it again.

| Copy in this repo | Original in the kit |
|---|---|
| `hooks/docs_that_work.py` | `generators/mkdocs/docs_that_work.py` |
| `hooks/use-with-ai.js`, `hooks/use-with-ai.css` | `menu/` |
| `.github/workflows/release-notes.yml` | `template/.github/workflows/release-notes.yml` |
| `.github/release.yml`, `.github/pull_request_template.md` | `template/.github/` |

`checks/kit-updates/sources.json` lists the first four files, and the check compares them each week. The check also reports any change in the kit's `template/` folder, which covers the last two files and the source of `ci.yml`. To handle a report, follow `checks/kit-updates/README.md`.

To change how a kit file looks on this site, put the override in `docs/stylesheets/extra.css`.

## Release notes and changelog

- Do not add lines to `CHANGELOG.md` in a pull request. The weekly job adds one line for each pull request after the merge.
- In each pull request description, write a `Release note:` line. Use one sentence for readers, or `none` if readers do not need to know.
- On the release notes page, keep the format of the existing entries: a `## Week of <Month D, YYYY>` heading, then a bold group label on its own line (`**New**`, `**Improved**`, or `**Fixed**`), then a list. The filter buttons read this format.
- The kit's `docs/release-notes-how-it-works.md` explains the full system.

## Skills

- Before a push, use the library's `precheck` skill. It runs the same checks as `ci.yml`.
- To review pages, use `docs-review`. To check pages for AI readers, use `ai-readiness`. Report problems in the numbered sections, but do not change their wording unless Richard asks.

## Commands

- `pip install -r requirements.txt` installs MkDocs and the Material theme.
- `mkdocs serve` shows a live preview at http://127.0.0.1:8000.
- `mkdocs build --strict --site-dir build` builds the site, the twins, and `llms.txt` into `build/`.
- `node <kit>/checks/run.mjs --sample .` runs the kit's checks on `build/`. `<kit>` is a clone of the kit, after `npm ci`.
- `vale sync`, then `vale docs/ README.md`, runs the style check.
- `node checks/kit-updates/check.mjs` compares this repo with the kit and the skills library.
