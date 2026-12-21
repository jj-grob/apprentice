# Apprentice

**Learn by design. Turn curiosity into capability.**

Apprentice turns the material you already have into a learning plan built around what you want to be able to do, then guides you through it one short session at a time.

**[See a finished plan](https://jj-grob.github.io/apprentice/#example)**: no sign-in, opens a sample plan in your browser.<br>
**[Build your own in Claude](https://claude.ai/artifact/4FJpjqbHhwddRoBwraTxqg)**: free, needs a Claude account. Your project is private to you.

Built for goals like learning a drum machine or synth, design software such as Blender, a language before a trip, or a new camera.

![A session in Apprentice: start the optional timer, jump to Practice, then Finish session, check the "done when", and see what's next](docs/session.gif)

## Why I built this

Technology should adapt to the person using it, not the other way around. Learning content rarely works that way. Most of it is shaped around the people who publish it: manuals written like spec sheets, hour-long videos, courses that move at someone else's pace.

I spend a lot of my time learning new equipment and software, for work and for my own creative projects. I built Apprentice to change how that learning happens, not just what gets learned.

**Bring everything you have.** Manual pages, video transcripts and chapter lists, articles, course notes, your own notes, links to examples you admire. Apprentice sorts it, shows you what's missing, and shapes it around your goal: what you want to be able to do, by when, in the time you actually have.

**Then it guides you, one session at a time.** Each session opens by pulling back what you learned last time. It teaches one idea with a worked example built from your own sources, and sets practice with a clear finish line. Anything you got stuck on comes back in the next session.

**The method comes from the people who study how skill is built.** Robert and Elizabeth Bjork, Henry Roediger, K. Anders Ericsson, John Sweller and others spent their careers on it, and their principles shape every plan and lesson.

Apprentice is free, open source, and runs inside Claude. Start with your own goal; the built-in sample plan is there only to show you what a finished plan looks like.

## What it does

Apprentice helps you build a personal learning plan based on your goals, the time you have and what research tells us about how people learn. Then it teaches you one short session at a time.

1. **Define your goal.** Eight short questions: what you want to learn, why, what you'll be able to do and by when, what good looks like to you, the least that would feel worth it, what you already know, and when and where you'll practice.
2. **Gather your materials.** Add the manuals, videos, courses and notes you already have. Apprentice sorts them and reads any text you paste in, such as video transcripts or manual pages, so it can teach from your own sources.
3. **Build your plan.** You get a session-by-session plan up to your deadline, sized to the time you really have and placed on the days you chose.
4. **Learn with a guide.** Every session teaches before it asks anything of you. If you get stuck, help comes in steps. Whatever stopped you comes back in your next session so the gap closes.

## What a session looks like

Every session follows the same research-backed shape:

| Part | What happens |
|---|---|
| **First try** or **Recall** | Session 1 opens with a short attempt before any teaching. Every session after that opens with questions you answer from memory. |
| **Lesson** | One main idea, taught on the page: key points, a step-by-step worked example, and what to watch for. It says whether it's teaching from your materials or from general knowledge. |
| **Practice** | An exercise Apprentice writes for you, with steps and a clear "done when." |
| **Check your work** | You compare your work with one of your own examples of good, using two or three specific questions. |
| **Want to go further?** | Optional links to the exact page, section, tab or video in your materials that goes deeper. |
| **Why this works** | The principle behind tonight's design, and the actual research finding it comes from. |

A **Stuck?** button sits under each part. It gives you a nudge first, then shows you where to look, then walks you through the fix, one step at a time. You only open the next step if you need it.

### Finishing a session

**Finish session** sits in the left panel the whole time, and lights up when the optional timer runs out. Finishing asks one question first: did you reach tonight's "done when"? Choose **Done it**, **Partly** or **Not yet**. All three move you on, but Partly and Not yet send tonight's goal into your next session's recall, so finishing a session never counts as mastering it. Finished one by mistake? Use **Undo**, or **Mark not done** in the Plan tab.

If you fall behind, Today offers to move your remaining sessions onto your practice days, one a day, and tells you whether that still meets your deadline. Two sessions in one day is allowed, with a short note that recall works better after a night's sleep.

## The method

Apprentice draws on principles from decades of research on how people learn and build skill. Plans and lessons are written to follow them. A separate review pass then checks each lesson against them and fixes what's off, and the app itself checks a few rules in code: session length, one session per day, and recall at the start of every session.

| Principle | What it means in a session | Research behind it |
|---|---|---|
| Know where you are going | A specific goal and examples of what good looks like | Locke & Latham (goal setting); Ericsson (how experts picture good work) |
| Start from what you know | Worked examples first for beginners, less help as you improve | Sweller & Cooper, 1985 (worked-example effect) |
| One idea at a time | One main idea per lesson, extras cut | Mayer (how people learn from lessons) |
| Pull it from memory | Recall questions before notes | Roediger & Karpicke, 2006 (testing effect) |
| Try before you're taught | A short first attempt before the lesson | Kornell, Hays & Bjork, 2009 |
| Space it out, then mix it up | Skills come back after growing gaps and get mixed together | Cepeda et al. (spacing); Rohrer & Taylor, 2007 (interleaving) |
| Hard is good | Practice that feels harder often sticks better | Bjork & Bjork (desirable difficulties); Shea & Morgan, 1979 |
| Do the real thing early | Practice on the real skill from the first session | Scott Young (Ultralearning); Klein (expert judgment) |
| Practice at your edge | Work on what you can't do yet, with a finish line | Ericsson (deliberate practice) |
| Check your own work | Self-review against your examples, no outside reviewer needed | Ericsson |
| Close gaps as you go | Smallest help first; what stopped you comes back next session | Bloom (mastery learning); Kapur (productive struggle) |
| Short, focused sessions | 20 to 30 minutes for beginners, 45 at most | Ericsson; Oakley; Walker et al. (sleep and motor skill) |
| Decide when and where | Sessions sit on the days and times you chose | Gollwitzer (implementation intentions) |
| Keep your reason in view | Lessons tie back to why you're learning | Deci & Ryan (motivation) |

## Using your own materials

**Upload your files.** Add a PDF manual, a Word file (.docx) or a text file in Materials. Apprentice reads the whole file in your browser, splits it into sections using its bookmarks or headings, and keeps the page numbers. For a Google Doc, choose File, then Download, then PDF or Microsoft Word, and upload that.

**Every lesson looks up the pages it needs.** When Apprentice writes a lesson, a review, a Stuck? answer or a mentor reply, it picks the parts of your files and pasted text that match that topic, and cites the pages it used. A 100-page manual works: a lesson on MIDI sync is taught from the MIDI pages, not from the first chapter.

Apprentice can't watch videos or open links. To let it teach from a video, paste the transcript. On YouTube, open the description and choose "Show transcript." Scanned PDFs with no text layer can't be read yet. For a playlist or course, add the videos you plan to use as separate items, each with its own link, so lessons can point to exactly the right one.

The plan builder is told to use every material you give it, and the review pass flags any material that no lesson has used yet.

## How it runs

Apprentice is one HTML file (`index.html`) that runs as a **Claude artifact**. It uses the artifact runtime for three things:

- **AI calls** for the intake, plan building, lessons, review, Stuck? help and the mentor
- **Per-user storage**, so each person's project is private to them
- **Sign-in**, to know whose project to load

Opened anywhere else, such as [GitHub Pages](https://jj-grob.github.io/apprentice/#example) or your own computer, the page loads and the sample plan works, and it says up front that the mentor and plan builder are off. Adding `#example` to the address opens the sample plan directly.

## Taking your plan elsewhere

**Plan > Export plan** gives you the whole plan two ways: as Markdown with a short brief at the top, so you can paste it into any AI and keep going, or as a JSON data file with every lesson, your progress, how each session went and what you got stuck on.

## Checking lesson quality

Lessons are written by a model, so they are checked in two ways. A review pass, also run by the model, rewrites anything that breaks the method. Then plain code checks every lesson against pass or fail rules, such as these:

- every session opens with a first try or recall
- 3 to 5 key points, with a worked example
- practice has a "done when"
- the parts fit the time
- every control name the lesson uses appears in your own materials

The app shows that last one to you on the lesson itself. To run the full set on a plan:

```
node evals/run.mjs                      # the cases in evals/cases
node evals/run.mjs my-plan.json         # a plan you exported
```

Before any release, run every check at once:

```
npm i --no-save jsdom@24 pdfjs-dist@3.11.174
node scripts/verify.mjs --pdf your-manual.pdf
```

This checks the build, runs the lesson checks, and runs smoke tests that load the real page in a simulated browser with a stand-in for Claude. They cover a long plan build, a stalled call, a failed send, adding several files and videos at once, and lessons pulling the right pages from a real manual.

`evals/cases/known-bad.json` is a plan broken on purpose; the run passes only if the checks catch exactly those breaks. See [evals/README.md](evals/README.md).

## The code

The published page is one file, but the source is split so you can read it:

```
src/index.html        page markup, with include markers
src/css/              tokens and type, layout, setup screens (fonts are their own file)
src/js/00-19-*.js     the app, in the order it runs: method rules, storage, AI, intake,
                      materials, plan, Stuck?, lessons, timer, finishing, catch-up, views
PROMPTS.md            every prompt sent to the model, generated from src/
scripts/build.mjs     inlines src/ into index.html and writes PROMPTS.md
evals/                lesson checks and test cases
tests/smoke.mjs       the page in a simulated browser, end to end
scripts/verify.mjs    every check in one command
CLAUDE.md             verification rules for anyone changing the code
```

No dependencies. Edit `src/`, then run `node scripts/build.mjs`. `node scripts/build.mjs --check` tells you if `index.html` is out of date. The design system is in [DESIGN.md](DESIGN.md).

## How it was built

J.J. Grob built Apprentice with Claude, testing it on his own learning goals. The method comes from the researchers in the table above. The interface went through Impeccable's design process in Claude Code. Each version was tested in a browser against a board of lenses: learning science, interface craft, learner flow, evals and open-source readability.

## Status

"Apprentice" is a working name. The learning methods it uses are supported by research; the app itself is still being tested.

Early, and being tested on one real learning project. Known gaps:

- Lessons are written a few sessions ahead. They don't rewrite themselves after each session, but recall and Stuck? adapt to how sessions went.
- It reads PDF, Word and text files, not video or scanned pages. Paste video transcripts.
- It runs only inside Claude for now.

## Feedback

Tried it? [Tell me how it went](https://github.com/jj-grob/apprentice/issues/new/choose), whether you only looked at the sample plan or finished a week of sessions. What got in the way is the most useful part.

## License

MIT. See [LICENSE](LICENSE).

## Credits

Built with Claude. The teaching method draws on the published work of the researchers named above. No affiliation or endorsement is implied.
