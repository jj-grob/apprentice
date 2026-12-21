# Changelog

## v0.2.0 (December 2026)

- **Upload files.** Add a PDF, Word (.docx) or text file in Materials. Apprentice reads it in your browser, splits it into sections by its bookmarks or headings, and keeps page numbers. Google Docs work through File > Download.
- **Lessons look up the right pages.** Lessons, reviews, Stuck? and the mentor now get the parts of your materials that match their topic, instead of the first 24,000 characters in list order. Long manuals are fully usable.
- **A stalled call to Claude ends with a clear message** after 3 minutes of silence, instead of freezing the page. Long jobs that keep streaming, like building a plan, are never cut off.
- **No silent clicks.** Adding files, adding videos and Build my plan wait for any job still running, with a message, instead of doing nothing.
- **Add many at once.** + Add files and + Add a video take as many as you have, with drag and drop.
- **Verification.** `node scripts/verify.mjs` runs the build check, lesson checks and new end-to-end smoke tests. CLAUDE.md sets the rule: nothing ships until it passes.
- **Failed sends show why**, next to the message box, during the intake.
- Exported data files carry uploaded file text, and loading one restores it. The lesson checks read it too.

## v0.1.0 (December 2026)

The first public version.

- **Plan from your own material.** An eight-question intake, then Apprentice sorts the manuals, transcripts and notes you paste in, names what's missing, and builds a session-by-session plan sized to your time and deadline.
- **Guided sessions.** Each session opens with recall (or a first try in session 1), teaches one idea with a worked example, sets practice with a "done when", and ends with a self-check.
- **Stuck? help** in steps: a nudge, then where to look, then the answer. Whatever stopped you comes back in your next recall.
- **Finishing a session** asks whether you reached the "done when": Done it, Partly or Not yet. Undo, Mark not done, and Move my plan forward when you fall behind.
- **Export and import.** Markdown for any AI, or a JSON data file you can load back in.
- **Lesson checks.** 14 code checks run against any plan (`node evals/run.mjs`), and the app flags control names your materials don't mention.
- **Readable source** in `src/`, built into a single `index.html` with `node scripts/build.mjs`. Every prompt is in `PROMPTS.md`.
