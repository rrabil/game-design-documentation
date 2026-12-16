# AGENTS.md

Standing context for AI agents that work in this repo.

## What this repo is

Calydon: High-Level Design Document. A 2011 game design document for an action-adventure RPG, rebuilt in 2026 as a docs-as-code website with MkDocs and the Material theme.

It uses the Docs That Work Kit. The kit's checks verify the agent-ready output on every build.

## Where things are

| Path | What it holds |
|---|---|
| `docs/` | The pages. Each page becomes an HTML page and a Markdown twin. |
| `mkdocs.yml` | Site settings and the page order |
| `sample.meta.yml` | Facts about the sample. The portfolio copies this file. |
| `hooks/docs_that_work.py` | A copy of the kit's MkDocs hook. It builds the Markdown twins, page directives, `llms.txt`, the 404 page list, `robots.txt`, and the "Use with AI" menu. |
| `hooks/use-with-ai.js`, `hooks/use-with-ai.css` | Copies of the kit's "Use with AI" menu. The hook puts them on each page. Do not edit them here. Copy them again from the kit's `menu/` folder. |
| `agent-docs.config.yml` | Settings for the weekly afdocs score of the live site |
| `.github/workflows/` | The build and deploy workflow |
| `.claude/settings.json` | Turns on the `docs` and `dev` plugins from Richard's shared skills library, [rrabil/skills](https://github.com/rrabil/skills). Other agents can use `npx skills add rrabil/skills`. |

## Rules

- The numbered sections (`docs/01-*.md` to `docs/12-*.md`) are the 2011 text. Do not change their wording. Formatting fixes are allowed. Typo and grammar fixes are allowed only when Richard approves them (he approved a set on 2026-12-16).
- Write a `description` in the front matter of every page. `llms.txt` uses it.
- Link to other pages by their `.md` file, for example `[Section 7](07-interface.md)`.
- Never put scores or grades in `sample.meta.yml`.
- `extra.use_with_ai` in `mkdocs.yml` turns the "Use with AI" menu on. Now set to the first three options. `true` shows all five options. A list shows only those options, in that order.
- Keep `top_pages` in `sample.meta.yml` and `pages` in `agent-docs.config.yml` the same.

## Skills

- Before a push, use the library's `precheck` skill. It runs the same checks as the build workflow.
- To review pages, use `docs-review`. To check pages for AI readers, use `ai-readiness`. The numbered sections are 2011 text, so report problems in them, but do not change their wording.

## Commands

- `pip install -r requirements.txt` installs MkDocs and the Material theme.
- `mkdocs serve` shows a live preview at http://127.0.0.1:8000.
- `mkdocs build --strict` builds the site, the twins, and `llms.txt` into `site/`.
