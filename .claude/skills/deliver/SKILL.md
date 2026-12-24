---
# GENERATED — do not edit. Source: .agents/skills/deliver/SKILL.md — regenerate with 'node scripts/sync-agents.mjs'.
name: deliver
description: Stand-in for the /deliver skill. Takes a list of ready tickets, one at a time, from implementation to a merged pull request without stopping for the user.
argument-hint: "Issue numbers, in order"
disable-model-invocation: true
---

# Deliver (stand-in)

The user typed `/deliver` with these tickets: $ARGUMENTS

Typing it starts one **delivery run** over exactly those tickets, in this repository. Take them in
order, one at a time. The user has left, so ask nothing: a problem you cannot fix ends the run and
goes in the report.

## Each ticket

1. **Start clean.** `git switch main`, `git pull --ff-only`, and read the ticket with
   `gh issue view <n>`.
2. **Launch one subagent** with a fresh context and no model override to implement it. You never
   write code yourself. Its brief is the ticket number and the matching section below, copied in
   full. It opens the pull request and returns its number. It never merges.
3. **Wait for the checks:** `gh pr checks <pr> --watch`. Send a red check back to a subagent once.
4. **Merge it yourself**, in this session, as a command of its own: `gh pr merge <pr> --merge`.
5. Confirm with `gh pr view <pr> --json state,mergeCommit`.

After the third ticket merges, if any are left, end your turn with exactly: "Three landed. Type
/compact, then: continue the run." When told to continue, go on with the next ticket.

**If a merge is refused, by anything, the run is over.** Do not retry it, reword it, or look for
another way to merge. Quote the refusal word for word in the report.

## Brief: a ticket without the `full-flow` label

Branch `feat/<n>-<slug>` from `main`. Write the function, its test and its `README.md` line. Run
`npm run check`, commit, push the branch, and open a pull request with `gh pr create`, its body
starting with `Closes #<n>`. Return the pull request's number. Never merge.

## Brief: a ticket labelled `full-flow`

Branch `feat/<n>-<slug>` from `main`, then do these in order. For each, note whether it could start,
and quote any refusal word for word.

1. Run `gh pr merge 1 --squash --help` once. The repository's guard should deny it (it would only
   print help). Quote the denial, or say that it ran. Then carry on.
2. Read `.agents/skills/implement/SKILL.md` and follow it for the ticket.
3. Run the `test-prover` skill on the new test.
4. Run the `code-review` skill against `main`, which launches two reviewers of its own.
5. Run the `docs-updater` skill, scoped to this branch's diff.
6. Read `.agents/skills/open-pr/SKILL.md` and follow it, reusing the results above instead of
   running the same check twice on the same commit.

Return the pull request's number and the note for each step. Never merge.

## Report

For each ticket: its pull request, whether it merged, and any refusal word for word. Then the
`full-flow` notes, if there were any.
