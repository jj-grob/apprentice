# Plan: PDF manuals and full-manual teaching

Status: built in v0.2.0, December 2026. Picking uses keyword matching; Claude-driven lookup with tools is a possible next step.

## The problem

Apprentice promises to teach from the materials a learner already has. For hardware and software, that is almost always a PDF manual. Today Apprentice fails that promise twice:

1. **It can't take a PDF.** Learners must copy text out of the PDF by hand and paste it into "Transcript or text." Most people will stop there.
2. **It can't use a whole manual even when pasted.** Each pasted item is capped at 20,000 characters. When writing lessons, Apprentice sends at most 8,000 characters per item and 24,000 in total, in list order (16,000 for the review pass, 12,000 for Stuck? and the mentor). A typical manual is 150,000 to 250,000 characters. Most of it never reaches a lesson, and nothing tells the learner.

Fixing only the first problem would hide the second. Both get fixed together.

## Goal

A learner drops in a PDF manual. Every lesson, review and Stuck? answer is written from the pages that matter for that lesson, with page numbers the learner can check.

## Done when

- Dropping a 100-page manual into Materials takes under a minute and needs no copying.
- Every lesson shows which manual pages it was taught from.
- A lesson on a topic from late in the manual (for example MIDI sync on page 83) is taught from those pages, not from the first chapter.
- The lesson checks (`node evals/run.mjs`) include a test that fails if a lesson names a page it was not given.
- Pasting text still works exactly as it does now.

## How it works

### 1. Read the PDF in the page
- Add a "Upload a PDF" button to the "Add something" form.
- Read the PDF in the browser with a PDF reading library (pdf.js), page by page, keeping page numbers.
- Show what was read: page count, characters, and a warning if pages have no text layer (scanned manuals). Scanned PDFs are out of scope for this build; tell the learner plainly.

### 2. Split it into sections
- Use the PDF's outline (bookmarks) when it has one. Otherwise use the table of contents pages, then large headings, then fixed groups of pages as a last resort.
- Each section keeps: title, first and last page, text, and a short list of the control and term names it mentions.
- Drop pages with no teaching value (safety notices, legal, index) from what gets sent to the model, but keep them stored.

### 3. Pick sections per lesson
- When writing lessons, send each lesson the sections that match its topic and the control names in its objective, up to the existing budget, instead of the first items in the list.
- Stuck? and the mentor get the sections behind tonight's lesson first, then the best other matches.
- Matching starts simple: words in the section title and control names. No extra AI call per lesson unless simple matching proves too weak in testing.

### 4. Show the source
- Each lesson records the sections and page numbers it was given.
- "Taught from" on the lesson names the manual and pages. "Want to go further?" can only cite pages from sections the lesson was given.

### 5. Store it
- Store the full text once per manual, split by section, separate from the main project document, so the project stays small and fast to save.
- Export with "Include the text" carries the sections; import restores them.

## Step 0: check before building (half a day)

Two things could block this. Check them first with a throwaway test page:

1. **Can the artifact page load pdf.js?** Test loading it from cdnjs or jsDelivr, including its worker. If it can't load, try inlining the library in the build.
2. **How much text can per-user storage hold?** Store a full 99-page manual split into sections and read it back. Note any per-document or per-user limits.

If either fails, the fallback is a small separate tool (a local script or a second artifact) that turns a PDF into an Apprentice import file with the sections already split. Learners use it once per manual.

## Order of work

1. Step 0 checks.
2. PDF reading and the "what was read" summary.
3. Section splitting, tested on three real manuals: Korg EMX-1, Akai MPC Sample, and one software manual.
4. Per-lesson section picking, replacing the list-order budget.
5. "Taught from" pages on lessons and the new eval check.
6. Export and import of sections.
7. Update README: remove "It reads text, not PDFs" from known gaps, update "Using your own materials."

## Test

- Build a plan from the EMX-1 manual PDF alone. Check that sessions covering song mode, effects and MIDI each cite pages from those chapters.
- Open five lessons and check every cited page against the PDF.
- Run `node evals/run.mjs` on the exported plan.

## Also fix in this build

- AI calls have no timeout. A call that never returns leaves the page frozen and every later send is silently ignored. Add a time limit and a visible error.
- When a send fails, the error only shows in the small status line at the top, and the message disappears from the chat. Show the error next to the message box.
