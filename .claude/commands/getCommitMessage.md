Run `git diff HEAD` and `git status` to see all changes between the last commit and the working directory: staged, unstaged **and untracked files**. Then write a clear, descriptive commit message in the format below.

**Untracked files:** if `git status` lists untracked files, read their contents (with the Read tool or `head -80`) to understand them. Always produce a commit message. Don't stop or ask just because the changes are only in untracked files.

## Step 1: Safety check

Before writing the message, check that none of these would be committed:

- the task brief (`docs/task-brief.pdf`) or `initial.md`
- `.env*`, `.claude/settings.local.json`
- `node_modules/`, `dist/`, `coverage/`

If any of them appear as staged or untracked-but-not-ignored, warn the user at the top of your answer.

## Step 2: Find the issue

Take the issue number from the branch name (`feature/<n>-…`, `fix/<n>-…`, `chore/<n>-…`). If the branch name has no number, write `Refs #?` and mention that the user should fill it in.

## Step 3: Write the message

```
<TYPE>: <short summary>

<detailed description>

<breaking changes, if any>

Refs #<issue>
```

Where `<TYPE>` is one of:
- `FEAT`: new feature
- `FIX`: bug fix
- `DOC`: documentation only
- `REFACTOR`: code restructuring without behaviour change
- `TEST`: adding or updating tests
- `CHORE`: maintenance, dependencies, tooling, config
- `PERF`: performance improvement
- `STYLE`: formatting, naming (no logic change)
- `MERGE`: merging a branch (say what was merged and why; list notable incoming changes)

### Body format

Use **short bullet-point sections** grouped by topic when the change covers several areas. Use plain prose when the change is simple enough to need no grouping.

```
Short explanation of why the change was needed.

Area one:
- Replaced X with Y to avoid Z
- Added W to support V

Area two:
- Removed Q (no longer needed after the above)
```

### Writing style rules

- Summary line: imperative mood, at most 72 characters, specific enough to understand without the body.
- Body bullets: one concrete action per bullet, saying what was added, replaced or removed.
- Use bullet points instead of prose paragraphs whenever they're clearer.
- Mention REQ-IDs (from `docs/requirements.md`) when the change implements requirements.
- If the changes cover unrelated topics, suggest splitting them into separate commits and give a message for each.
- Do not write that this commit message was created with the support of Claude.

---

Write the commit message in the chat for the user to review. **Do not commit.**
