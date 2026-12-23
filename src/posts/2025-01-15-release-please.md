---
title: "Automating PR naming, releases and the changelog with release-please"
date: "2025-01-15"
path: "/blog/2025/01/15/release-please"
parent: "blog"
excerpt: "Squash & merge, Conventional Commits PR titles and release-please: every merged PR becomes a changelog line, and a release is one PR to merge."
tags: ["2025", "git", "ci", "release-please"]
published: true
---

On [ma cantine](https://github.com/betagouv/ma-cantine), shipping to production used to be a manual checklist, and nobody could easily answer "what changed in the last release?". There was no changelog, just a long list of merged PRs.

Last December, we switched to [release-please](https://github.com/googleapis/release-please-action). Now every merged PR becomes a line in the changelog, and a release is just one PR to merge. Here's how we got there, step by step.

## One merged PR = one commit = one changelog line

release-please reads the commit history of the main branch to build the changelog. So the first step was to make that history clean:

- **squash & merge only**: a PR often ends up with many commits ("fix typo", "address review"...) that have no reason to live in the main branch. Squashing turns the whole PR into a single commit, and with the right setting ("default to pull request title"), its message is the PR title
- **delete the branch after merging**: a GitHub setting, so old branches don't pile up

A nice side effect: `git blame` now leads straight to the PR and its explanations, instead of to some "wip" commit. Fewer commits on the main branch also means simpler rebases.

Another side effect: it pushes us to make smaller-easy-to-review PRs :)

## PR titles as Conventional Commits

Since the PR title becomes the commit message, it has to follow the [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) format: a type, an optional scope, and a description.

```text
feat(Achats): Sécurité: scan les factures via un antivirus
fix(Cantines): ...
docs: ...
```

Nobody remembers that on their first try, so a GitHub Action checks it on every PR: [action-semantic-pull-request](https://github.com/amannn/action-semantic-pull-request). If the title doesn't match, the check fails, and you rename the PR before merging. No commit to rewrite, just a title to edit.

## release-please

Then the [release-please action](https://github.com/googleapis/release-please-action) itself. It runs each time something is merged into the main branch, and keeps a release PR up to date: the next version number, plus the changelog entries for every PR merged since the last release.

When we want to release, we merge that PR. release-please then:

- updates `CHANGELOG.md`
- creates the git tag
- creates the GitHub release, with the same notes

The config maps each commit type to a section of the changelog. Our users and team are French, so the sections are too. A trimmed version of `release-please-config.json`:

```json
{
  "changelog-sections": [
    { "type": "feat", "section": "Nouveautés" },
    { "type": "improve", "section": "Améliorations" },
    { "type": "fix", "section": "Corrections (bugs, typos...)" },
    { "type": "docs", "section": "Documentation" },
    { "type": "refactor", "section": "Technique" },
    { "type": "chore", "section": "Technique" }
  ],
  "packages": {
    ".": { "release-type": "simple" }
  }
}
```

The scope ends up in bold at the start of the line, so `feat(Achats): ...` becomes "**Achats:** ..." under "Nouveautés". With a consistent set of scopes (one per part of the app), the changelog reads well, even for non-developers.

## The `improve` keyword

Conventional Commits only define a handful of types, and none of them fit a big chunk of our PRs: changes that improve an existing feature for users (a clearer error message, a new column in a table, a better form). That's not really a `feat`, not a `fix`, and certainly not a `refactor`.

At first, we mapped `refactor` to the "Améliorations" section. It didn't last: refactors are code improvements, invisible to users, and they ended up mixed with UI changes. So we added our own type, `improve`:

- `feat`: a new feature
- `improve`: an improvement of an existing feature, visible to users
- `refactor`: a code change, invisible to users (now under "Technique")

Custom types need to be declared in two places: in the PR title check (its `types` option), and in the release-please config, to get their own section. Later, `docs` also got its own "Documentation" section, instead of being lost in "Technique".

## Bonus: less clicking on PRs

While we were at it, the [auto-assign-action](https://github.com/kentaro-m/auto-assign-action) saves a few clicks on every PR, with one config file per job:

- automatically assign the PR to its author
- automatically add the reviewers

## Links

- [the issue that started it all](https://github.com/betagouv/ma-cantine/issues/4379) and [ma cantine's changelog](https://github.com/betagouv/ma-cantine/blob/main/CHANGELOG.md)
- [release-please action](https://github.com/googleapis/release-please-action) and [action-semantic-pull-request](https://github.com/amannn/action-semantic-pull-request)
- [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)
- another project using it: [open-prices releases](https://github.com/openfoodfacts/open-prices/releases)
