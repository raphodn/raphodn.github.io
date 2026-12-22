---
title: "Claude Code in Zed: running several sessions in parallel without losing control"
date: "2026-11-30"
path: "/blog/claude-code-zed-parallel-sessions"
parent: "blog"
excerpt: "Several Claude Code sessions, each in its own git worktree. I review in the main checkout in Zed, and nothing gets coded or pushed without my keyword."
tags: ["2026", "claude-code", "zed", "git"]
published: true
---

My last post here dates from 2020, so it's about time :sweat_smile:

One month ago, I switched from VS Code to [Zed](https://zed.dev/), and took a Claude Max subscription. Since then, my day looks like this: Claude Code runs in Zed's Agent Panel, usually 2 or 3 sessions at once, each on its own task.

Running several agents in parallel is easy. Keeping control is the hard part: what gets coded, what my editor shows, what gets pushed. Here's the setup I ended up with after a month:

- each session works in **its own git worktree**
- I review in **the main checkout**, open in Zed
- nothing gets coded or pushed **without my keyword**

## The context

Most of this comes from [ma cantine](https://github.com/betagouv/ma-cantine), an open-source public-sector web app (Django + Vue) I work on. Two things shape the workflow:

- the CI is long, so every push has a cost
- other developers review the PRs, so they should be small and easy to follow

The rules themselves live in my global `~/.claude/CLAUDE.md`, so they apply to every project.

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

1. **Worktree**: the session creates its own worktree in `.claude/worktrees/<name>/`.
2. **Branch**: it branches off the base branch (`staging` on ma cantine), with a name prefixed `raphodn/`.
3. **Plan**: it presents a plan (PRs, files touched, approach, open questions), then stops and waits for `go code`.
4. **Commit**: it codes, commits locally, then removes its worktree (the branch stays).
5. **Review**: it ends its report with the command to run, in its own block so I can copy it in one click. I run it myself in the main checkout and review the diff in Zed.
6. **Push**: nothing is pushed before I reply `go push`.

In practice, steps 1, 2 and 4 are just:

```bash
git worktree add -b raphodn/new-filter .claude/worktrees/new-filter origin/staging
# ... code, test, commit ...
git worktree remove .claude/worktrees/new-filter
```

And step 5, on my side:

```bash
git switch raphodn/new-filter
```

When I have feedback, I give it to the session: it applies it in new commits on top, and I review again. The worktrees are only for the sessions: I never open them. There's one place to review, and it's the main checkout.

<!-- TODO screenshot: Zed with the Agent Panel (several threads) and the diff of a branch in the main checkout -->

## The golden rule

**A session never runs `git switch` or `git checkout` in the main checkout. Only I change its branch.**

Several sessions run in parallel, and I'm in Zed: the main checkout is shared by everyone. If a session changes its branch, the files change under everyone's feet:

- another session edits or tests the wrong branch
- my Zed suddenly shows different code
- uncommitted changes block the switch, or end up on the wrong branch

Hence the worktrees: each session gets its own folder and its own branch. The main checkout stays stable, and I decide what it shows.

Sessions work in their worktrees, I review in the main checkout, and nobody touches the other's folder.

## Only the keyword counts

Two keywords gate everything: `go code` and `go push`. Here's the (trimmed) excerpt from my `CLAUDE.md`:

```markdown
- For any change beyond a trivial fix, first present the plan and stop:
  the PRs (as a stack), the files touched, the approach, the choices you
  made on your own, and the open questions.
- Don't write code, create branches or commits until I reply with the keyword `go code`.
- Only the keyword counts: questions like "can't we already start X?" or
  approvals like "ok for X" are not a go.
- Don't push or open a PR by default: commit locally, then stop and let me
  review first. Push / open the PR only when I reply with the keyword `go push`.
```

Why a keyword, and not just "ok"? Because in a conversation, lots of things sound like a yes. "Looks good, but what about X?" is a question, not a green light. A question like "can't we already start the migration?" is me thinking out loud. Without a strict keyword, an eager agent takes these as a go, and I end up reviewing a diff built on a plan I hadn't finished checking. With the keyword, a question gets an updated plan, and nothing else.

`go code` exists because checking the direction is cheaper than reviewing a diff: wrong assumptions are easier to catch in a 20-line plan than in a 300-line diff.

`go push` exists because of the long CI (and the bots that react to every push). I want to review locally first, and push the whole stack of PRs in one go. Speaking of stacks: I ask for small stacked PRs (one per step), created with [gh stack](https://github.com/github/gh-stack) so GitHub knows they form a stack.

One last detail: the agent puts the "Reply `go code` to ..." request alone in the last paragraph of its reply. With 3 sessions waiting, a request buried mid-paragraph is easy to miss.

## Gotchas

### Put the worktree inside the repo

On ma cantine, `manage.py` calls `load_dotenv()` without a path, so it looks for the `.env` file by walking up the folders. From `.claude/worktrees/<name>/`, it finds `ma-cantine/.env`. From a folder next to the repo, it finds nothing, and Django crashes at startup.

Lesson: any tool that looks for its config in parent folders will work out of the box if the worktree lives inside the repo. Just make sure git ignores that folder: add `.claude/worktrees/` to the repo's `.gitignore`, or to `.git/info/exclude` if you'd rather not touch the project's files.

### "already used by worktree"

Git refuses to check out a branch in two places at once. If the session's worktree still exists, my `git switch` in the main checkout fails with _already used by worktree_. Hence the rule: remove the worktree right after committing, before reporting back.

It also works the other way round: a session can't create a worktree on the branch I'm currently reviewing (_already checked out_). For a small tweak, I make it myself in the main checkout. Otherwise, I commit my changes, switch to another branch, and let the session take over.

### Touching a branch that's already committed

The session recreates a worktree on the existing branch (no `-b` this time), commits, and removes it again:

```bash
git worktree add .claude/worktrees/new-filter raphodn/new-filter
```

### New commits, not amend

Once a PR is pushed, changes go in new commits on top, never amend or force-push: reviewers need to see what changed since their last review. If the PR is in the middle of a stack, the session rebases the next branches onto it.

### Screenshots for frontend changes

For a PR that changes the UI, reviewers want before/after screenshots. I used to take them myself, now the session does it:

- it runs the app from a worktree: the backend can reuse the main checkout's virtualenv, but `node_modules` and the frontend build have to be redone
- it takes the "before" screenshot on the base branch, and the "after" one on its branch. No need for a full browser setup: a headless Chrome (the one Playwright downloads, for example) can do `--screenshot=after.png <url>`
- it checks the images itself before using them
- on `go push`, it attaches them to the PR. Recent versions of `gh` upload images: `gh pr create --attach ./after.png`, and `![after](./after.png)` references in the body are rewritten to the uploaded URL

My rule in `CLAUDE.md` is blunt: "take the screenshots and attach them yourself on `go push`; never ask me to drag them in".

## Takeaways

- **Worktrees for isolation**: one folder and one branch per session, nobody steps on anyone.
- **The main checkout for review**: one place, mine, and only I change its branch.
- **Keywords for the gates**: `go code` before the code, `go push` before the push. Everything in between is cheap and local.
- **Rules in a file**: all of the above lives in `CLAUDE.md`, not in my head or in each prompt.

That last point matters for what's next: I'll likely switch to [Mistral](https://mistral.ai/) at the beginning of 2027. The workflow is plain git plus a rules file, so I'm hoping most of it carries over. I'll report back :smile:

## Links

- [Zed: Agent Panel](https://zed.dev/docs/ai/agent-panel) and [external agents](https://zed.dev/docs/ai/external-agents)
- [Claude Code docs](https://code.claude.com/docs/en/overview)
- [git worktree](https://git-scm.com/docs/git-worktree)
- [gh stack](https://github.com/github/gh-stack)
- [ma cantine on GitHub](https://github.com/betagouv/ma-cantine)
