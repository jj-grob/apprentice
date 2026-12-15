# Changelog

## v0.1.0 (December 2026)

The first public version.

- **Plan from your own material.** An eight-question intake, then Apprentice sorts the manuals, transcripts and notes you paste in, names what's missing, and builds a session-by-session plan sized to your time and deadline.
- **Guided sessions.** Each session opens with recall (or a first try in session 1), teaches one idea with a worked example, sets practice with a "done when", and ends with a self-check.
- **Stuck? help** in steps: a nudge, then where to look, then the answer. Whatever stopped you comes back in your next recall.
- **Finishing a session** asks whether you reached the "done when": Done it, Partly or Not yet. Undo, Mark not done, and Move my plan forward when you fall behind.
- **Export and import.** Markdown for any AI, or a JSON data file you can load back in.
- **Lesson checks.** 14 code checks run against any plan (`node evals/run.mjs`), and the app flags control names your materials don't mention.
- **Readable source** in `src/`, built into a single `index.html` with `node scripts/build.mjs`. Every prompt is in `PROMPTS.md`.
