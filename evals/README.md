# Lesson checks

Apprentice's lessons are written by a model. These checks are plain code, with no AI, so they give the same answer every time. Run them before and after you change a prompt, and read the failures.

```
node evals/run.mjs                  # every case in evals/cases and evals/local
node evals/run.mjs path/to/plan.json
```

## The checks

Each check is pass or fail on one lesson. A **must** failure makes the run fail. A **should** failure is a warning worth reading.

| Check | Severity | Rule |
|---|---|---|
| opens-right | must | Session 1 opens with a first try; every later session opens with 2 to 4 recall questions. |
| recall-are-questions | should | Recall items are real questions or tasks, not statements. |
| teaches-3-to-5-points | must | The lesson teaches 3 to 5 key points. |
| points-are-specific | should | Each key point is at least 8 words. |
| teaches-not-sends | must | No key point just sends the learner to a video or book. |
| worked-example | must | A worked example with at least 3 steps. |
| first-session-light | should | Session 1 has at most 3 points and at most 5 example steps. |
| practice-has-finish-line | must | Practice has a task, 2 or more steps and a "done when". |
| self-check | must | Check your work has at least 2 questions. |
| fits-the-time | must | The parts add up to 15 to 60 minutes. |
| why-has-research | should | "Why this works" names a principle and a research finding. |
| links-are-safe | must | Every "go further" link is https. |
| says-its-source | should | The lesson names its source, or says it's general knowledge. |
| controls-in-materials | should | Every control name used appears in the learner's pasted materials. |

## Cases

- `cases/example-travel-spanish.json`: the built-in example project.
- `cases/known-bad.json`: the example with lessons broken on purpose. It lists the failures it should trigger, and the run passes only if the checks catch exactly those. This tests the checks themselves.
- `local/`: put your own exported plans here (**Plan > Export plan > Download data (.json)**). Git ignores this folder, so your plans stay private.

## Adding a check

Add an entry to `CHECKS` in `checks.mjs` with an id, a severity, a one-line rule and a test. Then break a lesson in `known-bad.json` so the new check fails, add its id to `expectFailures`, and run again.
