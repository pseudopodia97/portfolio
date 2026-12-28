---
name: Sarthak Chitade
description: A portfolio drawn as one arcade track that a chomper eats along.
colors:
  chomp: "#FFC531"
  chomp-shade: "#B98A12"
  chomp-ink: "#4A3800"
  spot-cyan: "#3FC1C9"
  spot-pink: "#FF6FA8"
  spot-green: "#4CC38A"
  night: "#0B0D12"
  night-raised: "#161A24"
  night-line: "#566078"
  paper: "#F2EFE6"
  paper-dim: "#A9AFBC"
typography:
  display:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(2.75rem, 16.5vw, 6rem)"
    fontWeight: 900
    lineHeight: 0.94
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "clamp(1.75rem, 4.4vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Unbounded, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.2
  body:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  lead:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 400
    lineHeight: 1.375
  meta:
    fontFamily: "Atkinson Hyperlegible, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.43
  label:
    fontFamily: "Martian Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "-0.01em"
    fontFeature: "tnum"
rounded:
  full: "9999px"
spacing:
  gutter: "1.25rem"
  gutter-sm: "2rem"
  rail: "3.25rem"
  rail-lg: "4.5rem"
  row: "3.75rem"
  row-lg: "5rem"
  section: "5rem"
  section-sm: "7rem"
  section-major: "6rem"
  section-major-sm: "9rem"
components:
  button-primary:
    backgroundColor: "{colors.chomp}"
    textColor: "{colors.night}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  button-primary-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.night}"
  button-ghost:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "12px 24px"
  tag:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    typography: "{typography.meta}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  stop-pill:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.full}"
    padding: "4px 12px"
  stop-pill-selected:
    backgroundColor: "{colors.spot-cyan}"
    textColor: "{colors.night}"
  ordinal:
    backgroundColor: "{colors.night}"
    textColor: "{colors.chomp}"
    rounded: "{rounded.full}"
    size: "36px"
  status-line:
    backgroundColor: "{colors.night-raised}"
    textColor: "{colors.paper-dim}"
    typography: "{typography.label}"
    rounded: "{rounded.full}"
    padding: "12px 20px"
  nav-link:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    padding: "12px 0"
---

# Design System: Sarthak Chitade

## Overview

**Creative North Star: "The Cabinet Side-Art"**

This is arcade cabinet art, printed flat. A night-ink ground, screen-print white type, and one yellow that belongs to a character: the chomper, two half-discs and one eye, the owner's own mark taken from the context meter in his Claude Code status line. It is not Pac-Man, and the system carries no ghosts, no maze and no borrowed artwork. The chomper is the brand mark everywhere it appears: the header home link, the favicon, the C of the name lockup, the thing that walks the career track, and the thing that follows the reader down each story rail.

The page is one track. It starts as a pencil line (the sketchbook years), turns into pellets at the first job, and the chomper eats along it, leaving a solid trail. Colour works like spot inks on a poster: flat fields, never gradients; one yellow that owns a whole region (the iluminr field, where every surface flips to night ink on yellow), and one spot ink per career stop. The form language is discs, pills, pellet rows and wide arcs. There are no boxes, no cards and no shadows; sections that change colour meet on an arc, never on a straight edge.

Density is calm. One bold moment (the name, the chomper, the walk) and then long, readable rows hung from a rail, with body copy held to 66 characters.

**Key Characteristics:**
- Dark by commitment: night ground, warm paper type, `color-scheme: dark`.
- One yellow, used as a field, a trail, the primary action and the focus signal; never as decoration.
- Spot inks carry meaning (one per career stop); they are not a general accent set.
- Round-only geometry: discs, pills, pellets, arcs. Nothing has a corner.
- Flat: zero shadows, zero gradients as surface, zero blur.
- Motion is the chomper eating; everything else only changes colour.

## Colors

Screen-print logic: a dark ground, one warm white, one owning yellow, three spot inks.

### Primary
- **Chomper Yellow** (`chomp`): the character's body, the eaten trail on every track and rail, the primary action pill, the focus ring, the text selection, the scrollbar thumb, the `@` in the email lockup, and the whole iluminr field as a background.
- **Yellow Shade** (`chomp-shade`): pellets when they sit on the yellow field. Nothing else.
- **Yellow Ink** (`chomp-ink`): dim text on the yellow field (meta lines, measure labels).

### Secondary
- **IBM Cyan** (`spot-cyan`): the IBM stop: its track dot, selected pill, row title and rail dot.
- **Gojoko Pink** (`spot-pink`): the Gojoko stop, same four places.
- **iluminr Green** (`spot-green`): the iluminr stop on the hero track. Inside the iluminr section itself the yellow field takes over and green does not appear.

The three inks also colour the readouts in the status-line drawing (context, git, cost), which is a picture of a terminal, not UI.

### Neutral
- **Night Ink** (`night`): the page ground; text and markers on the yellow field; the chomper's eye on a yellow body; the ring that separates a dot from the rail under it.
- **Night Raised** (`night-raised`): one use: the pill behind the status-line drawing.
- **Pellet Grey** (`night-line`): uneaten pellets on the night ground (track, rails, pellet rules, the footer run).
- **Paper** (`paper`): all body and display text on night; the pencil line; the sketchbook stop's dot; the hover state of the primary pill. Borders are paper at 30% opacity, going to full paper on hover.
- **Paper Dim** (`paper-dim`): secondary text on night (meta lines, the second hero paragraph, footer small print).

### Named Rules
**The Field Flip Rule.** Dim text, pellets and the chomper's eye are not fixed colours; they are three slots (`--dim`, `--pellet`, `--eye`) that a field sets. On night they resolve to Paper Dim, Pellet Grey and Night Ink. On the yellow field (`.on-chomp`) they resolve to Yellow Ink, Yellow Shade and Chomper Yellow, and the focus ring and selection invert to night. A new coloured field defines those three slots; components never hard-code them.

**The One Yellow Rule.** Yellow belongs to the chomper. It appears as the chomper and what it has eaten, the single primary action in a group, a field that owns a whole region, and the small signals of attention (focus ring, selection, the header link's hover underline, the email lockup's `@` and hover). It is never a heading colour, a body text colour or a decorative border.

**The One Stop, One Ink Rule.** A spot ink names a career stop and appears only where that stop appears. Do not borrow cyan, pink or green for emphasis, status or categories.

## Typography

**Display Font:** Unbounded (with system-ui, sans-serif)
**Body Font:** Atkinson Hyperlegible (with system-ui, sans-serif), weights 400 and 700
**Label/Mono Font:** Martian Mono (with ui-monospace, monospace)

**Character:** A round, heavy display face that sits beside the chomper as if cut from the same discs, paired with a reading face designed for legibility. The contrast is weight and roundness against plainness; the body never tries to be cute.

### Hierarchy
- **Display** (900, `clamp(2.75rem, 16.5vw, 6rem)`, 0.94, -0.03em, lowercase): the name lockup only, stacked in two lines, with the chomper standing in for the C at 0.74em. One per page; it is the `h1`.
- **Headline** (700, `clamp(1.75rem, 4.4vw, 3.25rem)`, 1.06, -0.02em, balanced): section headings, sentence case, written as full sentences where the section has a claim. Width held to roughly 16 to 19ch. The email lockup in the footer uses the same face and tracking at `clamp(0.95rem, 4.9vw, 3.5rem)`.
- **Title** (700, 1.25rem rising to 1.5rem at 640px, 1.2): row titles on a rail, article titles, the toolkit group names (at body size). A row title may take its stop's spot ink.
- **Lead** (400, 1.25rem rising to 1.5rem, snug): the hero thesis, held to 32ch. A section intro on the yellow field uses 1.125rem with relaxed leading.
- **Body** (400, 1.0625rem, 1.6): all running copy, held to 66ch (`max-w-measure`). Bold (700) is for actions and measured values.
- **Meta** (400, 0.875rem, dim slot): role, place and date lines under a title; measure labels; tags; footer small print.
- **Label** (Martian Mono 400, 0.75rem to 0.875rem, -0.01em, tabular figures): the year readouts on the career track and the status-line drawing.

### Named Rules
**The Readout Rule.** Mono is an instrument readout, not a voice. It appears on the track's year ranges and inside the status-line drawing, and nowhere else. Measures in prose are bold body type with tabular figures.

**The One Lowercase Rule.** Only the name lockup is set lowercase, because the chomper is its first letter. Everything else is sentence case. Nothing is uppercase and nothing is letter-spaced wide.

## Layout

One centred column, 72rem wide (`max-w-6xl`), with a 1.25rem gutter that widens to 2rem at 640px. Inside it, a 12-column grid appears at 1024px and is used in one repeated split: a 5-column title side and a 7-column reading side (3 and 9 for the toolkit), with a 2.5rem column gap. Below 1024px the same content stacks, title over text.

The page's spine is the rail. A run is an ordered list whose rows each reserve a left channel (3.25rem, 4.5rem from 1024px) holding an 8px-wide column of pellets on a 20px pitch; the row's marker sits centred on that column and the row's text starts to the right of the channel. Rows are separated by space (3.75rem, 5rem from 1024px), not by lines.

Vertical rhythm has two section steps: major sections open with 6rem of space (9rem from 640px), minor ones with 5rem (7rem). Headings sit 3rem to 4rem above their content. Where a horizontal divider is needed it is a pellet rule (the same 5px dots on a 20px pitch, drawn along the top edge), never a hairline.

The hero is the only asymmetric composition: name, thesis and actions on 7 columns, the portrait on 5, and the curved career track running the full width underneath and overlapping the portrait's lower fade by 3rem. Under 768px the track switches from a wide S-curve (1200 by 250) to a tall zigzag (340 by 470), and under 1024px the portrait becomes a 3.5rem disc beside the thesis. Nothing scrolls sideways at 390px.

## Elevation & Depth

Flat. There are no shadows, no blurs, no glass and no gradient surfaces anywhere in the build. Depth is carried by ink: the ground is night, the one raised surface is a slightly lighter night pill (the status-line drawing), and a coloured field is a full change of ground, not a layer on top.

Overlap is handled by a knockout ring instead of a shadow: a dot that sits on the rail or track carries a 4px ring in the ground colour so the line appears to pass behind it. The portrait has no frame at all; it is black and white on black, blended with `lighten` and masked out at the bottom and sides so it melts into the ground.

### Named Rules
**The Knockout Rule.** When one mark crosses another, separate them with a ring of the ground colour (4px), never with a shadow or an outline in a third colour.

## Shapes

Everything is round. Controls and chips are full pills; markers, ordinals, bullets, pellets and the small portrait are discs; the only radius value in the system is full. There is no card, panel or box, and no element has a visible corner.

Fields meet on arcs. The yellow region arrives and leaves on one wide quadratic curve spanning the viewport (7vw tall, 2.5rem minimum), convex at the top and at the bottom, so the field reads as a lens laid across the page. A straight horizontal edge between two grounds is off-system.

Lines come in three kinds, each with a meaning: a pellet row (the path still ahead), a solid 4px to 7px round-capped stroke in yellow or night (the path already eaten), and a doubled, slightly unsteady pencil stroke in paper (the time before code: one pass at about 2.4px and 90% opacity, a second at 1.4px and 40%). Borders exist only on pills, 1px, at 28 to 30% of the text colour.

Icons are one family: 2px round-capped strokes on a 24px grid, drawn at 1.05em and coloured by the text around them (arrows, download, copy, check).

## Components

### The Chomper (brand mark)
Two half-discs of radius 50 sharing a centre, the upper one carrying a single eye (radius 6.5, set forward and high). At rest the jaws sit open at 26 degrees each way. Body colour is the current text colour; the eye takes the field's `--eye` slot, so it is night on a yellow body and yellow on a night body. The eye is dropped when the mark is used as a letter or a logo (the lockup C, the header link, the favicon).

- **Chomping:** both jaws swing between 30 and 3 degrees on a 0.3s ease-in-out loop. It chomps only while something is being eaten: while it travels a track, while the page is scrolling a rail (it stops 180ms after scroll stops), while its parent link is hovered or focused, and for two seconds after the email is copied.
- **Orientation:** it faces the direction of travel. On the curved track it mirrors instead of rotating past vertical, so the eye is never underneath; on a vertical rail it is turned 90 degrees to face down.
- **Reduced motion:** the jaws hold their open rest pose.

### Buttons
- **Shape:** full pill, 12px by 24px padding, bold body type, icon after the label with an 8px gap.
- **Primary:** Chomper Yellow ground, Night Ink text. One per group (Download resume in the hero, Hire me / Book a call in the footer, Back to the start on the 404 page).
- **Ghost:** transparent, paper text, 1px paper border at 30%.
- **Hover / Focus:** primary turns to Paper; ghost border goes to full Paper; both over 200ms, colour only. The trailing icon nudges 2px in its own direction (down for download and scroll, up and right for external). Focus is a 3px Chomper Yellow outline offset 4px, on every focusable element; on the yellow field the outline is Night Ink.

### Tags
- **Style:** full pill, no fill, 1px border at 28% of the current text colour, 4px by 12px padding, meta size. Because the border is mixed from the text colour, the same tag works on night and on yellow without a variant.
- **State:** static. Tags are labels for tools and skills, not filters.

### Career Track (signature)
A curved path with one stop per career stage. The first stretch is the pencil line, which draws itself once over 0.9s; from the first job on it is a row of 8px round pellets on a 24px pitch in Pellet Grey, with five fading pellets carrying on past the last stop. A 7px yellow trail covers the pellets the chomper has passed.

- **Stops:** a dot in the stop's ink with a 4px night knockout, under an invisible 4rem round hit area. Each stop has a label pill (display type name, mono year range) placed above, below or beside the dot so labels never collide.
- **Selected:** the pill fills with the stop's ink, text goes to night, border disappears. Unselected pills are ghost pills that brighten their border on hover. Selection is exposed with `aria-pressed`.
- **Behaviour:** on load the chomper walks the track once, stop to stop (1.15s per leg, a 0.42s rest at each, easing `0.5, 0, 0.2, 1`), and the detail text under the track follows it. Choosing a stop sends the chomper there, forwards or backwards. The dot under a parked chomper hides so it does not show through the mouth.
- **Detail:** stop name in its ink (display, 1.125rem), year range in mono, one paragraph at the 66ch measure, one text link. The block reserves its height so the page does not jump.
- **Reduced motion or hidden variant:** the chomper is placed at the last stop with the full trail drawn, and choosing a stop moves it without travel.

### Run and Row (signature)
The vertical form of the track: a pellet rail with rows hung from it.

- **Rail:** pellets in the field's `--pellet` slot. As the list scrolls through a line 55% down the viewport, a solid 4px round-ended line grows from the top and a 2.25rem chomper rides its tip (spring: stiffness 160, damping 30, mass 0.5). On night the line and chomper are yellow; on the yellow field they are night.
- **Row:** marker on the rail, title (and optional meta line) on the 5-column side, body on the 7-column side at the 66ch measure with 1rem between paragraphs.
- **Markers:** a 1rem stop dot in the stop's ink with a 4px knockout ring, or a 2.25rem ordinal disc (night ground, yellow display numeral) when the rows are a numbered chain.
- **Sketched row:** the row for the time before code replaces its stretch of pellets with the doubled pencil line.
- **Measures:** a wrapping row of label and value pairs under the body: label in meta type and the dim slot, value in bold tabular body type. A change is shown as before, arrow icon, after; a single value stands alone.
- **Reduced motion:** the line and chomper track scroll position directly with no spring, and the jaws stay still.

### The Yellow Field
A full-bleed region of Chomper Yellow with Night Ink type, entered and left on the wide arcs, carrying the `.on-chomp` slot flip. Content inside keeps the same column, grid, rail and type scale as the night ground. It is used once, for the current role, and is the page's one region of colour.

### Navigation
A 4rem bar inside the page column, not sticky: the eyeless chomper on the left as the home link (chomps on hover and focus), four anchor links on the right at 0.95rem in paper. Links are not underlined at rest; hover reveals a 2px Chomper Yellow underline offset 8px. There is no mobile menu; the gap between links tightens from 2rem to 1.25rem. A skip link appears on focus as a yellow pill.

### Text Links
Underlined, with the underline at 45% of the text colour rising to full on hover (200ms), offset 0.22em, 0.08em thick. Standalone links are bold and end in an arrow icon.

### Availability Line
A short stretch of track under the hero actions: a 1.25rem chomper, three 5px pellets in the `--pellet` slot, then one underlined line of meta-size text. It links to the contact section and the chomper chomps on hover and focus. It carries no pill, no dot and no spot ink; availability is "what the chomper goes after next", not a status light.

### Services, Case Studies and Side Work
All three are runs: the same pellet rail and rows as the story, with a paper stop dot as the marker. A service row is compact (title, one sentence). A case study row carries three paragraphs whose first words are bold run-ins (Problem, What I did, Result) and ends on its measure. Convrt, Powerups and the status line share one run, Convrt first. No numerals, icons, columns or containers.

### Pellet Rule and Footer Run
The divider is a pellet rule along the top edge of a block (toolkit groups, the footer's last line). The footer opens with the last stretch of track at a larger size: a 3rem to 3.5rem chomper facing a row of 7px pellets on a 28px pitch.

### Status-Line Drawing
A night-raised pill in mono at 0.75rem: a small chomper, a row of 5px yellow pellets, then four one-word readouts in green, cyan, dim paper and pink. It is an illustration with a text alternative, never a screenshot, and it is the only place a raised surface appears.

## Do's and Don'ts

### Do:
- **Do** treat the chomper as the brand mark: two half-discs, one eye, the owner's original character. Use the eyeless form when it stands in for a letter or a logo.
- **Do** give dim text, pellets and the eye through the field slots (`--dim`, `--pellet`, `--eye`) so any component survives the flip from night to yellow.
- **Do** keep every shape round: full pills for anything pressable or chip-like, discs for markers, arcs where two grounds meet.
- **Do** divide with space first and a pellet rule second.
- **Do** hold running copy to 66ch and section headings to under 20ch.
- **Do** show a measure as before and after when both are known, in bold tabular body type.
- **Do** give every moving thing a still equivalent under `prefers-reduced-motion`: the chomper parked at the end of the track, the trail fully drawn, the rail following scroll without a spring.
- **Do** keep hover and focus changes to colour over 200ms, plus the 2px icon nudge. The chomper is the only thing that travels.
- **Do** keep the 3px focus outline at a 4px offset on every focusable element, yellow on night and night on yellow.

### Don't:
- **Don't** draw Pac-Man. No ghosts, no maze walls, no cherries, no borrowed artwork, no arcade typefaces or pixel fonts.
- **Don't** add boxes, cards or panels. Content hangs from a rail or sits in the column; it is never wrapped in a bordered or filled rectangle. (The services, case studies and Convrt shipped as cards for two days in December 2026 and were rebuilt as rail rows.)
- **Don't** add shadows, glows, blurs or gradient-filled surfaces. Separation is a knockout ring or a change of ground.
- **Don't** let two grounds meet on a straight edge.
- **Don't** use yellow as a heading, body text or decorative border colour (see the One Yellow Rule), and don't use a spot ink for anything but its career stop.
- **Don't** use mono outside the track's year readouts and the status-line drawing.
- **Don't** set type in uppercase or wide tracking, and don't set anything lowercase except the name lockup.
- **Don't** use hairline rules; a line is pellets, a solid eaten trail, or the pencil stroke, and each of those means something.
- **Don't** loop the chomper's jaws when nothing is being eaten.
