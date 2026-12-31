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

## Rules and gotchas

### Only I change the main checkout's branch

Several sessions run in parallel, and the main checkout is shared. If a session ran `git switch` there, another session would end up on the wrong branch, my Zed would suddenly show different code, and uncommitted changes could land on the wrong branch. So sessions only work in their worktrees, and I decide what the main checkout shows.

To review, I run `git switch --detach raphodn/<name>`: same files, but the branch stays free for the session's worktree (a plain `git switch` fails with _already used by worktree_). A detached checkout doesn't follow new commits, so I run it again after each one, and I don't commit from there.

### Only the command counts

In a conversation, lots of things sound like a yes: "looks good, but what about X?" is a question, not a go. So two slash commands gate everything:

- `/go-code`: checking a 20-line plan is cheaper than reviewing a 300-line diff
- `/go-push`: the CI is long, so I review locally first and push the whole stack at once
- `/go-code-push`, for small tasks (a typo, a link, a dependency bump): I still check the plan, and the session stops before pushing if a test fails or the plan had to change

They're [skills](https://agentskills.io) shared by all my agents, with `disable-model-invocation: true` so only I can run them. The procedure lives in the skill, so my `AGENTS.md` stays short.

And yes, I speak English to my agents, even on French projects: it helps me keep my English up while working for the French administration :)

### Put the worktree inside the repo

On ma-cantine, `load_dotenv()` looks for the `.env` file by walking up the folders. From `.claude/worktrees/<name>/` it finds the repo's one; from a folder next to the repo, Django crashes at startup. Just add `.claude/worktrees/` to `.gitignore` (or `.git/info/exclude`).

### Small stacked PRs, new commits after review

One PR per step, created with [gh stack](https://github.com/github/gh-stack). Once a PR is pushed, feedback goes in new commits on top, so reviewers see what changed, and the next branches of the stack get rebased. If the worktree is already gone, the session recreates it on the existing branch (no `-b`):

```bash
git worktree add .claude/worktrees/new-filter raphodn/new-filter
```

### Screenshots for frontend changes

The session takes the "before" screenshot on the base branch and the "after" one on its branch (a headless Chrome can do `--screenshot=after.png <url>`), checks them itself, and attaches them on `/go-push` with `gh pr create --attach ./after.png`.

## Room for improvement

- **A more agent-first tool.** Zed is still an editor first, with agents on the side. I keep switching back and forth between Zed and GitHub (PRs, CI, reviews), so ideally I'd find a tool built around agents, with seamless GitHub integration.
- **Connecting the issues and plans to the agents.** Tasks live on GitHub for some projects and in Notion for others, and I still have to copy text over sometimes. The agents should be able to read the task, and update it, directly.
- **More automation.** I still start every session by hand, and review every diff myself.
  - a session that picks up an issue on its own, in its own worktree
  - an automatic review pass before pushing, so I only look at diffs that have already passed a first check. Probably a `/go-code-and-review` skill one day, for the tasks where I want that review
- **Always-on agents.** Today my sessions live on my laptop, and stop when I close it. I'd like to explore agents that keep running on my VPS, with Hermes, and that I can reach from anywhere.

## Links

- [Zed: Agent Panel](https://zed.dev/docs/ai/agent-panel) and [external agents](https://zed.dev/docs/ai/external-agents)
- [git worktree](https://git-scm.com/docs/git-worktree)
- [gh stack](https://github.com/github/gh-stack)
- [Shift left: steer AI before the code exists - Adrien Fallou, GitGuardian](https://adrienfallou.com/en/articles/shift-left-sequencing/)
- [Software Engineering Is Becoming Factory Engineering - Zach Lloyd, Warp](https://youtu.be/tUPPVhBBcoM)
