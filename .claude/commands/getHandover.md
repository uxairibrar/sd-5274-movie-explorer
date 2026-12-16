Update `.claude/HANDOVER.md` so the next session can continue without this conversation. This is the only file you change.

## Steps

1. Read the current `.claude/HANDOVER.md` (it may be empty or missing).
2. Gather the current state:
   - `git branch --show-current`, `git status --short`, `git log --oneline -5`
   - open issues and PRs if relevant: `gh issue list --state open --limit 20`, `gh pr list`
   - what this conversation changed, decided or left open
3. Rewrite the file using the structure below.

## Structure

```
# Handover

_Last updated: <date>_

## Current state
- Active issue / branch, what is done, what is uncommitted

## Next
- The single next step (issue, phase, first action)

## Decisions not yet in the docs
- Decisions the user confirmed that are not yet in docs/ or the issues

## Open questions
- Questions waiting for the user's answer

## Optional, later
- Nice-to-have items that were discussed but not approved
```

## Rules

- Keep it short: about 20–30 lines. It is read at the start of every session.
- Remove anything that is finished or has since been written into `docs/` or an issue. The handover is a bridge, not a history.
- Only record decisions the user actually confirmed; put suggestions under "Open questions" or "Optional, later".
- No secrets (API keys, tokens), even if they came up.
- Show the updated file in the chat when done.
