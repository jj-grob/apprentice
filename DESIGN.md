---
name: Apprentice
description: Learn by design. A deep indigo session map beside a quiet reading pane.
colors:
  night: "#1B1F33"
  night-2: "#252A45"
  night-3: "#2E3454"
  night-line: "#30355A"
  moon: "#FFFFFF"
  mist: "#C3C7DB"
  dusk: "#9399B6"
  dim: "#5E648A"
  apricot: "#F0905F"
  periwinkle: "#7D86C9"
  reading-pane: "#FCFCFD"
  reading-pane-dark: "#0E1020"
  ink: "#151829"
  ink-dark: "#ECEDF5"
  ink-2: "#3A3E52"
  ink-2-dark: "#C6C9DA"
  mute: "#686C82"
  mute-dark: "#9CA1BA"
  line: "#E6E7EE"
  line-dark: "#272C47"
  panel: "#F3F4F8"
  panel-dark: "#1A1E36"
  raise: "#FFFFFF"
  raise-dark: "#1D2240"
  link-indigo: "#3E4697"
  link-indigo-dark: "#AEB4F2"
  banner-tint: "#E8EAF7"
  banner-tint-dark: "#252A4D"
  focus: "#4F59CF"
  focus-dark: "#AEB4F2"
typography:
  display:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "54px"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.038em"
  map-title:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "40px"
    fontWeight: 600
    lineHeight: 1.05
    letterSpacing: "-0.032em"
  headline:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "38px"
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: "-0.03em"
  page-title:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "clamp(30px, 3.6vw, 42px)"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.034em"
  timer:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "56px"
    fontWeight: 500
    lineHeight: 1
    letterSpacing: "-0.03em"
    fontFeature: "tnum"
  title:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "17px"
    fontWeight: 600
    lineHeight: 1.12
    letterSpacing: "-0.012em"
  reading:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "17.5px"
    fontWeight: 400
    lineHeight: 1.68
  body:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
    lineHeight: 1.5
  ruler:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "11.5px"
    fontWeight: 500
    lineHeight: 1
    fontFeature: "tnum"
  key:
    fontFamily: "Switzer, system-ui, sans-serif"
    fontSize: "0.72em"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "0.045em"
rounded:
  hint: "3px"
  sm: "9px"
  field: "10px"
  md: "11px"
  card: "12px"
  lg: "14px"
  xl: "16px"
  pill: "99px"
spacing:
  map-width: "432px"
  map-width-compact: "368px"
  gutter: "clamp(20px, 6vw, 88px)"
  topbar: "64px"
  measure: "40em"
  part-gap: "64px"
  part-pad: "40px"
  section-gap: "34px"
  stack: "18px"
components:
  button:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
    typography: "{typography.label}"
  button-hover:
    backgroundColor: "#F7F7FA"
  button-main:
    backgroundColor: "{colors.night}"
    textColor: "{colors.moon}"
    rounded: "{rounded.md}"
    padding: "0 18px"
    height: "44px"
  button-main-hover:
    backgroundColor: "#2A3050"
  button-main-dark:
    backgroundColor: "#E9EAF4"
    textColor: "{colors.ink}"
  button-inverse:
    backgroundColor: "{colors.moon}"
    textColor: "{colors.night}"
    rounded: "{rounded.md}"
    height: "44px"
  button-inverse-hover:
    backgroundColor: "#EEF0F8"
  map-button:
    backgroundColor: "transparent"
    textColor: "{colors.moon}"
    rounded: "{rounded.sm}"
    padding: "0 14px"
    height: "36px"
  map-button-hover:
    backgroundColor: "{colors.night-2}"
  tab:
    textColor: "{colors.mute}"
    rounded: "{rounded.sm}"
    padding: "0 12px"
    height: "36px"
  tab-active:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink}"
  input:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    height: "44px"
  banner:
    backgroundColor: "{colors.banner-tint}"
    textColor: "{colors.ink}"
  note-strip:
    backgroundColor: "{colors.panel}"
    textColor: "{colors.ink-2}"
    rounded: "{rounded.field}"
    padding: "9px 14px"
  key:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
    typography: "{typography.key}"
    height: "1.52em"
    padding: "0 0.46em"
  knob:
    backgroundColor: "{colors.raise}"
    textColor: "{colors.ink}"
    rounded: "{rounded.pill}"
    height: "1.52em"
  track-now:
    backgroundColor: "{colors.apricot}"
  track-passed:
    backgroundColor: "{colors.periwinkle}"
  track-ahead:
    backgroundColor: "{colors.night-3}"
---

# Design System: Apprentice

## Overview

**Creative North Star: "The Session You Can See"**

Apprentice is a split view. On the left is a deep indigo session map. It holds tonight's session: when it is, the title, the goal, an optional timer, and a track that shows the four parts sized by their minutes. On the right is a cool white reading pane. It holds the lesson and nothing else. The map tells you where you are. The pane is where you read and work.

The feeling to aim for is calm, focused and quietly confident. The page is flat and quiet. Hairlines split things up. Color is rare, so when it shows up it means something. One typeface, Switzer, does all the work, in three weights. Every number uses tabular figures, so times and counts line up and never jitter.

This world replaces the rejected V1.1 look (`reference/DESIGN-v1.1-rejected.md`). That look used cream paper, a book serif, cobalt measuring marks, small tracked uppercase labels and bars down one side of boxes. None of that belongs here. Read that file only as a record of what not to do.

**Key Characteristics:**
- Indigo map on the left (432px), cool white reading pane on the right.
- A timer track sized by minutes is the signature. Apricot marks the part you are on. Periwinkle marks the parts you have passed.
- Device controls in lesson text look like small physical keys (square, you press) and knobs (round, you turn).
- Switzer only, at 400, 500 and 600. Tabular figures for every number.
- Flat surfaces, hairlines, soft 9 to 16px corners. No side bars, no eyebrows.
- Light and dark modes through `light-dark()`. The map stays indigo in both.

## Colors

A cool, low-chroma indigo family carries the whole app, and one warm apricot breaks it only to say "you are here."

Color has three jobs, and only three: **now**, **progress shown**, and **text**. Everything else is neutral.

### Primary
- **Night Indigo** (night): the session map, the frame of the app. Also the fill of the main button in light mode and the mentor's avatar dot. Its steps (night-2, night-3, night-line) are for map hover fills, empty track segments, and the hairlines inside the map.

### Secondary
- **Apricot** (apricot): the "now" job. The part you are on in the track, its minutes label, the current session's dot in the plan list, the current session cell in the arc, the current intake question's circle, the live time in the timer line. Nothing else.
- **Periwinkle** (periwinkle): the "progress shown" job. Passed track segments, done sessions in the arc and the plan list, done intake steps, the welcome grid's done squares. It says "done", never "learned".

### Neutral
- **Moon, Mist, Dusk, Dim** (moon, mist, dusk, dim): the four text levels on the map. Moon for the title and the part you are on. Mist for the goal and labels. Dusk for the when line, ruler numbers and quiet facts. Dim for empty circle outlines.
- **Reading Pane** (reading-pane; dark: reading-pane-dark): the page ground on the right.
- **Ink, Ink 2, Mute** (ink, ink-2, mute, each with a dark value): the three text levels on the pane. Ink for headings and bold. Ink 2 for reading text. Mute for numbers, captions and source lines.
- **Line** (line): every hairline on the pane.
- **Panel** (panel): quiet filled boxes. Active tab, "Watch for", the note strip, tips, the trust note, the "me" chat bubble.
- **Raise** (raise): cards that sit on the page. Buttons, inputs, worked examples, the Stuck? box, material items, plan previews, keys.
- **Link Indigo** (link-indigo): links and summary toggles ("Preview lesson"). It is the text job, not a fourth color.
- **Banner Tint** (banner-tint): the example-project banner only.
- **Focus** (focus): the focus ring and input caret. On the map the ring turns white.
- **Reads marker**: in Materials, "Apprentice can teach from this" is Ink 2 text with a periwinkle check. There is no green and no status color system.

### Named Rules
**The Apricot Means Now Rule.** Apricot shows only where the learner is right now. If something is not the current part, session or question, it is not apricot. Not for warnings, not for links, not for decoration.

**The Done Is Not Learned Rule.** Periwinkle shows what you have done. Never pair it with words or shapes that suggest mastery, scores or streaks.

**The Three Jobs Rule.** Before adding a color, ask which job it does: now, progress, or text. If none, it stays neutral.

## Typography

**Display Font:** Switzer (with system-ui, sans-serif)
**Body Font:** Switzer (with system-ui, sans-serif)

**Character:** One clean grotesk in three weights. Headings are tight and firm (600, negative tracking). Reading text is open and easy (400 at 17.5px, 1.68 line height). The fonts are embedded as base64 woff2 in the file, weights 400, 500 and 600 only.

### Hierarchy
- **Display** (600, 54px, 1.02): the welcome line "Learn by design." on the map. 40px on phone.
- **Map Title** (600, 40px, 1.05): the session title on the map. 34px under 1180px, 30px on phone. Setup titles use 32px.
- **Headline** (600, 38px, 1.1): each session part in the reading pane, and the Plan page title. Smaller parts (Why this works, Want to go further?) use 30px. 30px and 25px on phone.
- **Page Title** (600, clamp 30 to 42px, 1.12): h1 on Intake, Materials, Skills, Mentor and Method.
- **Timer** (500, 56px, 1, tabular): the optional clock on the map. Dusk while idle, Moon while running. 48px under 1180px, 40px on phone.
- **Title** (600, 16 to 17px): section and item titles. Skill names, slot names, principle names, worked example title.
- **Reading** (400, 17.5px, 1.68): lesson points, lead lines and empty-state text. Cap the line at 40em.
- **Body** (400, 16px, 1.6): interface text, chat is 17px.
- **Label** (500, 13 to 14.5px): tabs, the when line, captions, minutes, counts, source lines.
- **Ruler** (500, 11.5px, tabular): minute marks beside the track.
- **Key** (600, 0.72em, +0.045em): device control names inside keys and knobs. They keep the lesson's own uppercase.

### Named Rules
**The Tabular Numbers Rule.** Every number (times, minutes, counts, dates, list numbers, the ruler) uses tabular figures.

**The No Eyebrow Rule.** No small tracked uppercase label above a heading. The when line above the map title is plain sentence case at 14px 500 in Dusk, and it carries real facts (day, session number, minutes).

## Layout

The app is a two-column grid. The map column is `--sidew` (432px, 368px under 1180px). The pane takes the rest. The map is sticky and full height, padded 34px top and 44px sides. The pane's top bar is 64px, sticky, with a light blur behind it.

The pane's left edge uses the gutter `--gut` (clamp 20px to 88px). The top bar tabs, the banner, the note strip and the reading pane all line up on that gutter. The reading pane is up to 900px wide (wide views 1160px), with 64px on top. Reading text stops at 40em.

Session parts stack on one page. Each new part has 64px above, a hairline, then 40px before its headline. Inside a part, items sit 16 to 28px apart. On the map, blocks sit about 34px apart.

Two-column rows (material slots, method principles) use a 15em label column and a 40px gap. Skills use three equal columns with 40px gaps, one column under 1000px.

**Responsive rule at 860px.** At 860px and below, the grid becomes one column: top bar, then the map, then the pane. The map is no longer sticky and is padded 24px 20px. The tall track is hidden and a compact horizontal track takes its place: four 6px bars sized by minutes, with the same apricot and periwinkle fills. The facts list and the welcome picture are hidden. Tabs scroll sideways. The intake list becomes a single progress line. Below 480px the done-note field and its button stack.

The whole session scrolls as one page. Do not split it into one part at a time.

## Elevation & Depth

Depth is mostly tone, not shadow. The indigo map sits behind; the pane is flat; cards are Raise with a 1px Line border. Shadows are few and soft, and they mean "this is the thing to act on."

### Shadow Vocabulary
- **Main button** (`box-shadow: 0 1px 2px #1b1f3340, 0 8px 18px -12px #1b1f33b0`): the light-mode primary button. Dropped in dark mode.
- **Inverse button** (`box-shadow: 0 1px 2px #00000040, 0 10px 24px -14px #000000c0`): the white button on the map.
- **Help lift** (`box-shadow: 0 1px 2px #1518290d, 0 10px 28px -18px #15182955`): the open Stuck? box, so help sits just above the lesson.
- **Composer lift** (`box-shadow: 0 1px 2px #1518290f, 0 12px 30px -20px #15182966`): the chat input at the bottom of Intake and Mentor.
- **Key press edge** (`box-shadow: 0 1px 1.5px #15182912` plus a 2px bottom border): keys and knobs look pressable.

### Named Rules
**The Flat Pane Rule.** The reading pane has no shadows at rest except the help box and the composer. Use Line borders and Panel fills for grouping.

## Shapes

Corners are soft and consistent. Buttons are 11px. Tabs and map buttons are 9px. Inputs and the note strip are 10px. Small boxes (Watch for, tips, material items, next-session card) are 12px. Larger cards (worked example, Stuck? box, trust note, export box) are 14px. Plan previews are 16px. Knobs are fully round; keys have a small square shoulder (0.42em). Status circles and the mentor dot are true circles.

Track segments are plain rectangles with a 4px rounded rail and 1.5px gaps. Compact bars are 6px tall with 2px corners.

Borders are 1px hairlines. The one heavier line is the 1px Ink rule under each skill column title.

### Named Rules
**The No Side Bar Rule.** Never put a colored bar down one side of a box or a list item. Group with a full hairline border, a Panel fill or space.

## Components

### Buttons
Quiet and solid. One weight (600, 15px), 44px tall, 11px corners.
- **Shape:** gently rounded (11px).
- **Default:** Raise fill, Line border, Ink text. Hover: border #CDD0DC and fill #F7F7FA.
- **Main:** Night fill and border, white text, the main button shadow. Hover #2A3050. In dark mode it flips to #E9EAF4 with Ink text and no shadow, and goes white on hover.
- **Inverse:** white on the map ("Start my plan"). Hover #EEF0F8.
- **Map button:** 36px, transparent with a #3A4068 border and Moon text ("Start timer", "See an example first" at 44px). Hover fills Night 2. A quiet version has no border and Dusk text.
- **Focus:** 2px Focus outline, 2px offset, following the 11px corner.
- **Disabled:** 45% opacity, no hover change. A disabled main button keeps its Night fill.
- **Loading:** the button text changes ("Thinking...") and the button disables. Long jobs show a status line beside the button with a 14px ring spinner (2px Line ring, Ink top, 0.8s turn).

### Tabs
Six text tabs in the top bar (Today, Plan, Skills, Materials, Mentor, Method), 14.5px 500, 36px tall, 9px corners. Mute at rest, Ink on hover. The current tab gets Ink text on a Panel fill. No underline. The plan name sits at the right in Mute.

### Banner and note strip
- **Banner:** a full-width Banner Tint band for the example project, 14.5px 500, with an underlined Link Indigo text button.
- **Note strip:** short status and error messages ("Saving on this device only", "Could not save just now") show as one inline Panel box, 10px corners, 14px Ink 2 text. It hides when empty. Errors use this strip or a plain source-line under the control. There is no red error style.

### Inputs / Fields
- **Style:** Raise fill, 1px Line border, 10px corners, 44px tall (chat composer 54px, 14px corners).
- **Hover:** border #CDD0DC.
- **Focus:** border turns Focus with a 3px soft Focus halo (#4F59CF at 15%). No outline.

### Chat
Mentor messages have a 30px Night dot with a small white center, then 17px text with no bubble. Your messages are right-aligned in a Panel bubble with one tight corner (16 16 5 16). While the mentor thinks, a Mute "Thinking..." line shows with animated dots. The composer sticks to the bottom over a fade into the page.

### Session map and timer track (signature)
The map reads top to bottom: wordmark, when line, session title, goal, the optional timer with Start and Pause, then the track, then a quiet foot line with sessions done and the deadline.

The track has three columns: a ruler of minute marks (11.5px Dusk, tabular), an 8px rail, and labels. Each part's height matches its minutes. Ahead parts are Night 3. Passed parts fill Periwinkle. The part you are on fills Apricot from the top as the timer runs (0.6s ease). The label of the part you are on turns Moon 600 and its minutes turn Apricot. Passed labels dim to Dusk. Each label is a button; clicking scrolls to that part. The track follows the part you are reading.

On phone (860px and below) the track becomes four horizontal 6px bars sized by minutes, with the same fills.

### Keys and knobs (secondary device)
Device control names in lesson text (B1, SEQ, ENCODER, K1) show as tiny physical controls inline. A **key** is something you press: Raise fill, a 1px border with a 2px bottom edge, a square shoulder (0.42em), 600 weight. A **knob** is something you turn: the same, fully round, with a small outlined circle and pointer drawn in CSS before the name. Common capitals that are not controls (BPM, MIDI, NOTE) stay plain text.

### Cards / Containers
- **Worked example:** Raise, Line border, 14px corners, 20 to 22px padding.
- **Watch for:** Panel fill, 12px corners, no border.
- **Material items:** Raise, Line border, 12px corners.
- **Plan preview:** Raise, Line border, 16px corners, 28 to 30px padding.

### Lists and rows
- **Numbered points:** Mute tabular numbers hang in a 32px left column, no dots or bullets.
- **Plan sessions:** a hairline list. Number, date, title and goal, minutes. The current session gets an 8px Apricot dot beside its number. Done numbers turn Periwinkle. "Preview lesson" opens a drawn chevron (two CSS borders, rotating).
- **Material slots:** 15em label column (title and what it is for), items on the right.
- **Skill columns:** three columns, each titled over a 1px Ink rule with a count; skills are hairline rows.
- **Principle rows (Method):** principle name on the left, the rule on the right, the researchers in Mute under it.

### Stuck?
A quiet text button with a 18px outlined question mark drawn in SVG, Mute at rest, Ink on a Panel fill on hover. It opens the help box: Raise, Line border, 14px corners, the help lift shadow. Inside, help steps up from Nudge to Where to look to The fix, with a main button "Got it now" and a default button to ask for more.

### Empty states
Plain text, no picture. A 30px heading and a 17.5px Ink 2 paragraph at 36em, with a main button when there is an action ("Write my next lesson").

### Motion
One ease for everything (`cubic-bezier(.22,1,.36,1)`). State changes take 0.15s. Track fills take 0.6s. With reduced motion on, all animation and transitions turn off, including the spinner and the dots.

## Do's and Don'ts

### Do:
- **Do** keep the split: indigo map on the left (432px), cool white pane on the right, aligned to the `--gut` gutter.
- **Do** use Apricot (#F0905F) only for the part, session or question the learner is on right now.
- **Do** use Periwinkle (#7D86C9) only for things done, and keep "done" separate from "learned".
- **Do** size anything about session time by its minutes, like the track.
- **Do** set every number in tabular figures.
- **Do** show device controls as keys (press) and knobs (turn).
- **Do** draw icons as inline SVG or CSS shapes.
- **Do** give every control a hover, a visible focus ring, and a disabled look, and turn off motion for reduced motion.
- **Do** keep reading text at 17.5px and 40em wide.

### Don't:
- **Don't** use apricot for warnings, notices, highlights, links or decoration.
- **Don't** put eyebrows or kickers (small tracked uppercase labels) above headings.
- **Don't** put a colored bar down one side of any box.
- **Don't** use Unicode glyphs (arrows, checkmarks, stars) as icons.
- **Don't** add a second typeface, a serif, or weights other than 400, 500 and 600.
- **Don't** bring back the V1.1 look: cream paper, book serif, cobalt measuring marks, tracked uppercase labels.
- **Don't** add streaks, points, badges or scores.
- **Don't** split a session into one part at a time.
