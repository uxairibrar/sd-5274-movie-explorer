Audit the current state of the project against the task brief and report what is done, partly done, missing or at risk. This is a read-only check: **do not change any files.**

## Sources

1. `docs/requirements.md`: the brief turned into a checklist (REQ-IDs with acceptance criteria). **This is the main reference.**
2. The original task brief (`docs/task-brief.pdf`, git-ignored). If it is present, use it to catch anything `requirements.md` missed or got wrong. If it is absent, say so and continue with `requirements.md`.
3. `docs/traceability.md`: what the project claims is done.
4. `docs/decisions.md`: open decisions that block requirements.

If $ARGUMENTS is given (for example `REQ-008`, `core` or `favorites`), audit only that scope.

## Steps

1. Read the sources above.
2. For each requirement in scope, look for evidence in the code. Don't trust `traceability.md` alone: open the files it points to.
   - Check the acceptance criteria, not just whether a file exists.
   - Where possible, run `npm run lint`, `npm run type-check`, `npm run test` and `npm run build`, and use the results as evidence.
3. Check the deliverables:
   - `README.md` explains how to install, run, test and lint, and lists the dependencies.
   - No private material is tracked: `git ls-files` must not contain `docs/task-brief.pdf` or `initial.md`.
4. Compare what you found with `traceability.md` and note where they disagree.

## Report format

```
## Brief audit: <date>

Summary: Blockers x/7 · Core y/18 · Boosters z/9

### ❌ Missing / broken (Blockers and Core first)
- REQ-xxx <title>: <what is missing>, <where it should be>

### 🟡 Partial
- REQ-xxx <title>: <what is done> / <what is left>

### ✅ Done
- REQ-xxx <title>: <evidence: file or test>

### ⚠️ Risks and inconsistencies
- traceability.md says ✅ but …
- open decision D-xxx blocks REQ-xxx

### Next steps
1. <highest-impact fix first>
```

Keep it short: one line per requirement. List Blockers and Core gaps before anything about Boosters.
