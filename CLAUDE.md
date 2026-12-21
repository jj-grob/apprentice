# Working on Apprentice

## Verification before done

These rules apply to every change, however small.

- **Never call a task done without proving it works.** Run `node scripts/verify.mjs` and read the output. It must pass.
- **Compare against main.** Run `node scripts/verify.mjs --compare main.html` (save main first with `git show main:index.html > main.html`). Know which behaviors changed, and say so.
- **Test the real job, not a short version of it.** A plan build streams for minutes. Time limits, retries and loading must be tested on long and stalled calls, not only on quick ones. `tests/smoke.mjs` does this with a stand-in for Claude.
- **Test with real material.** For anything touching files or lessons, run `--pdf` with a real manual.
- **Ask: would a staff engineer approve this?** If a check is missing for what you changed, add it to `tests/smoke.mjs` first, watch it fail on the old code, then make it pass.
- **No silent failures.** Every click either does what it says, waits its turn with a visible message, or shows an error that says why. A button that does nothing is a bug.
- **Only then deploy**, and say what was verified and what could not be (for example, the real Claude runtime, which tests can't reach).

## Build

Edit `src/`, then `node scripts/build.mjs`. The published page is the single `index.html`.
