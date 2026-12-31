---
title: "Claude Code in Zed: running several sessions in parallel without losing control"
date: "2026-11-30"
path: "/blog/2026/11/30/claude-code-zed-parallel-sessions"
parent: "blog"
excerpt: "Several Claude Code sessions, each in its own git worktree. I review in the main checkout in Zed, and nothing gets coded or pushed without my go-ahead."
tags: ["2026", "claude-code", "zed", "git"]
published: true
---

A year ago, I wrote all my code myself. A lot has changed since: these days, AI agents write most of my production code, several at once. Here's how I keep them in check.

_Updated in December 2026: sessions now keep their worktree until `/go-push`, and I review with `git switch --detach`._

> **TL;DR**
>
> - 2 or 3 Claude Code sessions run in parallel in Zed, each in its own git worktree
> - I review every diff in the main checkout, and only I change what it shows (`git switch --detach`)
> - two slash commands gate everything: `/go-code` once I've checked the plan, `/go-push` once I've reviewed the diff (or `/go-code-push` for small tasks)
> - small stacked PRs, and review feedback goes in new commits on top

## The context

Most of this comes from [betagouv/ma-cantine](https://github.com/betagouv/ma-cantine), a public-sector web app I work on. It can also be applied to [openfoodfacts/open-prices](https://github.com/openfoodfacts/open-prices) which I maintain in my free time.
- both are open-source, with dozens of daily users
- both are released often, so what gets merged reaches users quickly
- both stacks are Django + Vue
- both use a Kanban board to track tasks, each one requiring 1 or multiple PRs (I like stacks :))
- in betagouv the CI is long, and workers are shared among the org, so every push has a cost
- other developers review the PRs (*may review PRs, the norm has now become the exception), so they should be small and easy to follow
- small PRs are also great for `release-please` changelog & releases, and of course tracking changes with `git blame`

So we're not vibe coding here (well not yet 😅). Real people rely on these apps every day, and my name is on every commit and every PR. Agents write most of the code, but I'm still accountable for what ships: I check the plan, I review every diff, and I decide what gets pushed.

## The tools I use

Beginning of November I finally switched from VS Code to [Zed](https://zed.dev/). I also upgraded my Claude subscription to Max. The goal was to give more room to agents, less to the code, but still be in control and review changes easily before pushing.

Claude Code runs in Zed's Agent Panel, usually 2 or 3 sessions at once, each on its own task. Running several agents in parallel is easy. Keeping control is the hard part: what gets coded, what my editor shows, what gets pushed. Here's the setup I ended up with after a month:

- each session works in **its own git worktree**
- I review in **the main checkout**, open in Zed
- nothing gets coded or pushed **without my go-ahead**

The rules live in my global `~/.agents/AGENTS.md` and a few skills, shared by all my coding agents, so they apply to every project.

## The loop in 6 steps

Here's the layout:

```text
ma-cantine/                 ← main checkout, open in Zed. Only I change its branch
├── .env
└── .claude/worktrees/
    ├── fix-export/         ← session 1
    └── new-filter/         ← session 2
```

And the loop, for each session:

1. **Plan**: the session explores the code (read-only), presents a plan (PRs, files touched, approach, open questions), then stops and waits for `/go-code`.
2. **Worktree**: it creates its own worktree in `.claude/worktrees/<name>/`.
3. **Branch**: it branches off the base branch (`staging` on ma cantine), with a name prefixed `raphodn/`.
4. **Commit**: it codes and commits locally. The worktree stays, ready for my feedback.
5. **Review**: it ends its report with the command to run, in its own block so I can copy it in one click. I run it myself in the main checkout and review the diff in Zed.
6. **Push**: nothing is pushed before I run `/go-push`. Once it's done, the session removes its worktree (the branch stays).

![The loop: I start a session, it presents a plan, I check it until /go-code, it creates a worktree and branch, codes and commits, I git switch --detach and review, then either feedback, which leads to new commits, or /go-push, after which it removes the worktree](../images/blog-claude-code-zed-loop.png)

In practice, steps 2, 3 and 4 are just:

```bash
git worktree add -b raphodn/new-filter .claude/worktrees/new-filter origin/staging
# ... code, test, commit ...
```

And step 5, on my side:

```bash
git switch --detach raphodn/new-filter
```

When I have feedback, I give it to the session: it applies it in new commits on top, and I run the same command to review again. After the push, it cleans up with `git worktree remove .claude/worktrees/new-filter`.

The worktrees are only for the sessions: I never open them. There's one place to review, and it's the main checkout.

![Zed: commit history and a commit diff in the main checkout on the left, a Claude Code session running /summary in the Agent Panel, and my list of threads on the right](../images/blog-claude-code-zed.png)

## The golden rule

**A session never runs `git switch` or `git checkout` in the main checkout. Only I change its branch.**

Several sessions run in parallel, and I'm in Zed: the main checkout is shared by everyone. If a session changes its branch, the files change under everyone's feet:

- another session edits or tests the wrong branch
- my Zed suddenly shows different code
- uncommitted changes block the switch, or end up on the wrong branch

Hence the worktrees: each session gets its own folder and its own branch. The main checkout stays stable, and I decide what it shows.

Sessions work in their worktrees, I review in the main checkout, and nobody touches the other's folder.

## Only the command counts

Two slash commands gate everything: `/go-code` and `/go-push`.

Why a command, and not just "ok"? Because in a conversation, lots of things sound like a yes. "Looks good, but what about X?" is a question, not a green light. A question like "can't we already start the migration?" is me thinking out loud. Without a strict signal, an eager agent takes these as a go, and I end up reviewing a diff built on a plan I hadn't finished checking. With the command, a question gets an updated plan, and nothing else.

And yes I speak English to my agents, even on French projects, helps me maintain my English while working for the French administration :)

I started with plain keywords typed in the chat (`go code`, `go push`), then turned them into [skills](https://agentskills.io) that all my agents share. Two reasons:

- with `disable-model-invocation: true`, only I can run them: a session can't decide on its own that it got the go
- the procedure (worktree, commit rules, PR description, stack) lives in the skill and is only loaded when needed, so my `AGENTS.md` stays short

`/go-code` exists because checking the direction is cheaper than reviewing a diff: wrong assumptions are easier to catch in a 20-line plan than in a 300-line diff.

`/go-push` exists because of the long CI. I want to review locally first, and push the whole stack of PRs in one go.

For small tasks (a typo, a link, a dependency bump), I don't bother reviewing locally: `/go-code-push` does both in one go. I still check the plan first, and the session stops before pushing anyway if a test fails or the plan had to change. The review then happens on the PR.

Speaking of stacks: I ask for small stacked PRs (one per step), created with [gh stack](https://github.com/github/gh-stack) so GitHub knows they form a stack.

## Gotchas

### Put the worktree inside the repo

On ma-cantine, `manage.py` calls `load_dotenv()` without a path, so it looks for the `.env` file by walking up the folders. From `.claude/worktrees/<name>/`, it finds `ma-cantine/.env`. From a folder next to the repo, it finds nothing, and Django crashes at startup. Just make sure git ignores that folder: add `.claude/worktrees/` to the repo's `.gitignore`, or to `.git/info/exclude` if you'd rather not touch the project's files.

### "already used by worktree"

Git refuses to check out a branch in two places at once. While the session's worktree exists, a plain `git switch` in the main checkout fails with _already used by worktree_. And the other way round, a session can't create a worktree on the branch I'm currently reviewing.

I first had the sessions remove their worktree right after each commit, and recreate it for every bit of feedback. `--detach` is simpler: I get the same files at the same commit, but the branch itself stays free. Two things to know:

- a detached checkout doesn't follow the branch: after new commits, I run the command again
- I don't commit from there, as the commit wouldn't be on any branch. For a small tweak, I ask the session

### Touching a branch that's already pushed

The worktree is gone by then, so the session recreates one on the existing branch (no `-b` this time):

```bash
git worktree add .claude/worktrees/new-filter raphodn/new-filter
```

### New commits, not amend

Once a PR is pushed, changes go in new commits on top, rarely amend or force-push: reviewers need to see what changed since their last review. If the PR is in the middle of a stack, the session rebases the next branches onto it.

### Screenshots for frontend changes

For a PR that changes the UI, reviewers want before/after screenshots. I used to take them myself, now the session does it:

- it runs the app from a worktree: the backend can reuse the main checkout's virtualenv, but `node_modules` and the frontend build have to be redone
- it takes the "before" screenshot on the base branch, and the "after" one on its branch. No need for a full browser setup: a headless Chrome (the one Playwright downloads, for example) can do `--screenshot=after.png <url>`
- it checks the images itself before using them
- on `/go-push`, it attaches them to the PR. Recent versions of `gh` upload images: `gh pr create --attach ./after.png`, and `![after](./after.png)` references in the body are rewritten to the uploaded URL

## Links

- [Zed: Agent Panel](https://zed.dev/docs/ai/agent-panel) and [external agents](https://zed.dev/docs/ai/external-agents)
- [git worktree](https://git-scm.com/docs/git-worktree)
- [gh stack](https://github.com/github/gh-stack)
- [Shift left: steer AI before the code exists - Adrien Fallou, GitGuardian](https://adrienfallou.com/en/articles/shift-left-sequencing/)
- [Software Engineering Is Becoming Factory Engineering - Zach Lloyd, Warp](https://youtu.be/tUPPVhBBcoM)
