# AGENTS.md

Personal website, built with Gatsby 2 and deployed to GitHub Pages. See the [README](README.md) for the setup and the Gatsby plugins.

## Checks

- Before committing: `yarn lint`, `yarn format:check` and `yarn build` (same as the CI). There are no tests: `yarn test` is a placeholder.
- Every push to `main` deploys to production.
- The stack is old (Gatsby 2, React 16, ESLint 5, Prettier 1): follow the docs of these versions, and don't upgrade dependencies unless asked.

## Content

- Prefer Markdown over JS for text pages. Posts go in `src/posts/`, lists in `src/pages/lists/`, projects in `src/pages/projects/`.
- The URL comes from `path` in the frontmatter, not from the file name. When changing it, add the old one to `redirectFrom`.
- `published: false` only hides a page from the indexes: its URL is still built and public. Don't commit private drafts.
- Lists appear on `/lists` automatically. A project also needs an entry in `src/data/projects/projects.json`, and a new top-level page one in `src/data/sitemap/sitemap.json`.
- Don't invent facts, dates or opinions: this is a personal site, ask instead.

## Privacy

- The repo is public. `cv/` is git-ignored because it contains private data: never commit it or copy personal details from it.

## Commits

- Single title line, no description.
- AI-assisted commits end with an `Assisted-by: <agent>:<model-id>` trailer (e.g. `Assisted-by: Mistral-Vibe:mistral-5-0-flash`), never `Co-Authored-By`.
