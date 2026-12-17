---
name: github-stacks
description: Use for stacked or dependent pull requests and `gh stack` commands.
---

# GitHub Stacks

Stack dependent changes that deserve separate reviews. Keep small changes
in one PR and independent changes on separate branches off the base.

Run `gh stack` non-interactively with explicit branch names. If missing,
install it with `gh extension install github/gh-stack`. If the repo disables
stacks (exit 9), use one PR and tell the user.

## Open

Start with `gh stack init <bottom>`. Commit each layer before adding the
next with `gh stack add <branch>`. For existing branches, pass them all
to `init` from bottom to top.

Run `gh stack submit --auto --open` (`--auto` alone creates drafts).
Use `gh stack view --json` to find each PR and follow `file-pr` to set
its title and description.

## Update

Fix the owning layer with `gh stack checkout <branch>`. Commit, then run
`gh stack rebase --upstack` and `gh stack push`. Recheck affected PRs.

When the base moves, `gh stack sync` rebases and pushes. If sync rolls back
on conflict, run `gh stack rebase`, stage resolutions and use
`gh stack rebase --continue` or `gh stack rebase --abort`. Push after a
successful rebase.

## Merge

Merging a layer includes every PR below it. Verify authorization, checks
and reviews for each one. Target the highest approved layer and pin its
verified head SHA. In T3 Code use `pull_request_merge` with `stack: true`
and `expectedHeadSha`.

Elsewhere use `PUT /repos/{owner}/{repo}/pulls/{pr}/merge-async` with
`sha` and `merge_method` (omit the method for a merge queue). Check
`GET` on the same path plus `/{uuid}` until the operation finishes.
Confirm each PR actually merged, including queued PRs. Recheck any
changed head before retrying.
