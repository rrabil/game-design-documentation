# Calydon: High-Level Design Document

A docs-as-code web edition of my 2011 game design document for *Calydon*, an action-adventure RPG built on the Neverwinter Nights Aurora Toolset.

**Live site:** https://gamedesigndoc.richardrabil.com/

Built with [MkDocs](https://www.mkdocs.org/) and the [Material](https://squidfunk.github.io/mkdocs-material/) theme. Each section of the document is one Markdown file in `docs/`. The sidebar order is set in `mkdocs.yml`.

## How publishing works

Every push to `main` runs the GitHub Actions workflow in `.github/workflows/ci.yml`. The workflow calls the shared checks in the [Docs That Work Kit](https://github.com/rrabil/docs-that-work-kit): the Vale style check, a link check, the site build, and the kit's own checks. If the required checks pass, it publishes the site to GitHub Pages. Each pull request runs the same checks but publishes nothing.

## Staying up to date

- **Release notes:** a weekly job adds merged changes to [`CHANGELOG.md`](CHANGELOG.md) and drafts an entry for the [release notes page](docs/release-notes.md). It opens a pull request, and nothing publishes until I merge it.
- **Shared parts:** a weekly check opens an issue when the kit or my [skills library](https://github.com/rrabil/skills) changes. See [`checks/kit-updates/README.md`](checks/kit-updates/README.md).

## Agent-ready output

The site uses the Docs That Work Kit, so AI agents can read it easily. During each build, the hook in `hooks/docs_that_work.py` adds these items:

- **`llms.txt`** at the site root. It lists every page, with the most important pages first.
- **A Markdown twin of each page** at `<page>/index.md`, for example `/01-quick-sheet/index.md`.
- **Pointers on each HTML page** that tell an agent where `llms.txt` and the page's twin are. People do not see them.
- **A list of the main pages on the 404 page**, and a `robots.txt`.
- **A "Use with AI" menu** beside each page title. People can copy the page as Markdown, or open the Markdown twin or `llms.txt`. The setting is `extra.use_with_ai` in `mkdocs.yml`.

`sample.meta.yml` holds the facts about this sample. `AGENTS.md` gives the rules for AI agents that edit this repo.

## Preview locally

```
pip install -r requirements.txt
mkdocs serve        # opens a live preview at http://127.0.0.1:8000
```

## Where the content came from

The section pages were first generated from the original Word document with [pandoc](https://pandoc.org/), using the scripts in `_source/` (`clean.lua` flattens table cells and strips Word formatting; `split.py` splits the document into one numbered page per section). After that first pass, the Markdown files are the source of truth and are edited by hand. The Word file stays local.

The activity diagrams in Section 6 were redrawn as [Mermaid](https://mermaid.js.org/) diagrams, so they live in the Markdown as text. Figure 4 is a crop of the original PDF, because its numbered callouts were drawn in Word on top of the screenshot.

## Notes

- Material for MkDocs has announced end of life on May 5, 2027. Its successor, [Zensical](https://zensical.org/), reads the same `mkdocs.yml`.
